
import React, { useState, useRef } from 'react';
import "./Faq.css";
import { Link } from 'react-router-dom';
import PhoneInput from 'react-phone-number-input';
import 'react-phone-number-input/style.css';
import { useCart } from '../context/CartContext';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import axios from 'axios';

// Initialize Stripe with your publishable key
const stripePromise = loadStripe(process.env.STRIPE_SECRET_KEY);

const StripePaymentForm = ({ onPaymentSuccess, formRef, phoneValue, cart }) => {
  const stripe = useStripe();
  const elements = useElements();
  const [processing, setProcessing] = useState(false);
  const [paymentError, setPaymentError] = useState(null);
  const { updateMembershipStatus } = useCart(); // Get the function from context

  const handleSubmit = async (event) => {
    event.preventDefault();
    setProcessing(true);
    setPaymentError(null);

    if (!stripe || !elements) {
      return;
    }

    try {
      // Create payment intent on your backend
      const response = await fetch(`${process.env.REACT_APP_API_BASE_URL}/create-payment-intent`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount: 10000 }) // $100.00 for testing (in cents)
      });

      const { clientSecret } = await response.json();

      // Confirm card payment
      const { error, paymentIntent } = await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card: elements.getElement(CardElement),
        }
      });

      if (error) {
        setPaymentError(error.message);
      } else if (paymentIntent.status === 'succeeded') {
        // Check if this order includes membership
        const hasMembership = cart.some(item => item.isMembership);

        if (hasMembership) {
          // Update membership status in context and localStorage
          updateMembershipStatus(true);
        }

        // Collect form data
        const formValues = {
          email: formRef.current['email'].value,
          sendNews: formRef.current['sendNews'].checked,
          firstName: formRef.current['firstName'].value,
          lastName: formRef.current['lastName'].value,
          address: formRef.current['address'].value,
          apartment: formRef.current['apartment'].value,
          country: formRef.current['country'].value,
          city: formRef.current['city'].value,
          streetAddress: formRef.current['streetAddress'].value,
          phone: phoneValue,
          cart: cart,
          subtotal: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
          tax: 10.00,
          total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0) + 10.00,
          paymentId: paymentIntent.id
        };

        try {
          // Save to MongoDB
          await axios.post(`${process.env.REACT_APP_API_BASE_URL}/api/checkout`, formValues);
          onPaymentSuccess();
        } catch (error) {
          console.error('Failed to save checkout data:', error);
          onPaymentSuccess(true);
        }
      }
    } catch (err) {
      setPaymentError('Payment failed. Please try again.');
    } finally {
      setProcessing(false);
    }
  };

  // ADD THIS RETURN STATEMENT - This was missing!
  return (
    <div className="stripe-payment-form">
      <CardElement 
        options={{
          style: {
            base: {
              fontSize: '16px',
              color: '#424770',
              '::placeholder': {
                color: '#aab7c4',
              },
            },
            invalid: {
              color: '#9e2146',
            },
          },
        }}
      />
      {paymentError && <div className="payment-error">{paymentError}</div>}
      <button 
        type="button" 
        onClick={handleSubmit}
        disabled={!stripe || processing}
        className="stripe-pay-button"
      >
        {processing ? 'Processing...' : 'Pay now'}
      </button>
    </div>
  );
};

const Checkout = () => {
  const [phoneValue, setPhoneValue] = useState();
  const { cart } = useCart();
  const [paymentCompleted, setPaymentCompleted] = useState(false);
  const [saveError, setSaveError] = useState(false);
  const formRef = useRef();

  // Calculate cart totals
  const tax = 10.00;
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const total = subtotal + tax;

  const handlePaymentSuccess = (error = false) => {
    setPaymentCompleted(true);
    setSaveError(error);
  };

  return (
    <section className="checkout py-80">
      <div className="container">
        <div className="row justify-content-center">
          <div className="footer-item__logo bg-color-blue rounded text-center py-5 w-25 ">
            <Link to="/">
              <img src="assets/images/logo/logo.png" alt="" />
            </Link>
          </div>
        </div>
        <div className="row border-top">
          <div className="col-xl-6 col-lg-6 border-end ">
            <p className='checkout-h1 py-13'>Checkout</p>
            <p className='checkout-h2'>Shipping Information</p>
            <p className='py-13'>Already have an account? <Link to="/signup" className='color-blue'>Sign in</Link></p>

            {paymentCompleted ? (
              <div className="payment-success">
                <h3>Payment Successful!</h3>
                <p>Thank you for your order. Your payment has been processed successfully.</p>
                {saveError && (
                  <div className="alert alert-warning mt-3">
                    Note: Your order details could not be saved. Please contact support.
                  </div>
                )}
                <Link to="/" className="btn btn-primary">Continue Shopping</Link>
              </div>
            ) : (
              <form ref={formRef} action="#" className="pe-xl-5" onSubmit={(e) => e.preventDefault()}>
                <div className="row gy-3">
                  <div className="col-sm-12 col-xs-12">
                    <input
                      type="email"
                      className="form-control checkout-input"
                      id="email"
                      name="email"
                      placeholder='Email address' />
                  </div>
                  <div className="col-sm-12 col-xs-12">
                    <div className="mb-3 form-check">
                      <input
                        type="checkbox"
                        className="form-check-input"
                        id="sendNews"
                        name="sendNews" />
                      <label className="form-check-label checkout-sent-news" htmlFor="sendNews">Sent news and offers</label>
                    </div>
                  </div>
                  <p className='checkout-ship-address'>Shipping address</p>
                  <div className="col-sm-6 col-xs-6">
                    <input
                      type="text"
                      className="form-control checkout-input"
                      id="firstName"
                      name="firstName"
                      placeholder='First Name (optional)' />
                  </div>
                  <div className="col-sm-6 col-xs-6">
                    <input
                      type="text"
                      className="form-control checkout-input"
                      id="lastName"
                      name="lastName"
                      placeholder='Last Name' />
                  </div>
                  <div className="col-12">
                    <input
                      type="text"
                      className="form-control checkout-input"
                      id="address"
                      name="address"
                      placeholder='Address' />
                  </div>
                  <div className="col-12">
                    <input
                      type="text"
                      className="form-control checkout-input"
                      id="apartment"
                      name="apartment"
                      placeholder="House, Apartment etc. (Optional)"
                    />
                  </div>
                  <div className="col-12">
                    <input
                      type="text"
                      className="form-control checkout-input"
                      id="country"
                      name="country"
                      placeholder="Country"
                    />
                  </div>
                  <div className="col-sm-6 col-xs-6">
                    <input
                      type="text"
                      className="form-control checkout-input"
                      id="city"
                      name="city"
                      placeholder="City"
                    />
                  </div>
                  <div className="col-sm-6 col-xs-6">
                    <input
                      type="text"
                      className="form-control checkout-input"
                      id="streetAddress"
                      name="streetAddress"
                      placeholder="Street Address"
                    />
                  </div>
                  <div className="col-12">
                    <PhoneInput
                      international
                      defaultCountry="US"
                      value={phoneValue}
                      onChange={setPhoneValue}
                      id="phone"
                      className="form-control phone-input"
                      placeholder="Phone Number"
                    />
                  </div>

                  {/* Stripe Payment Section */}
                  <div className="col-12">
                    <p className='checkout-h2 mt-4 mb-3'>Payment Information</p>
                    <Elements stripe={stripePromise}>
                      <StripePaymentForm
                        onPaymentSuccess={handlePaymentSuccess}
                        formRef={formRef}
                        phoneValue={phoneValue}
                        cart={cart}
                      />
                    </Elements>
                  </div>

                  <div className="col-12 mt-32">
                    <p><i className="bi bi-lock color-blue fs-4"></i> <span className='checkout-h2 ps-5'>Secure Checkout - SSL Encrypted</span> </p>
                    <p className='checkout-last-line mt-5'>Ensuring your financial and personal details are secure during every transaction.</p>
                  </div>
                </div>
              </form>
            )}
          </div>
          <div className="col-xl-6 col-lg-6">
            <div className="cart-sidebar border border-gray-100 rounded-8 px-24 py-40">
              <h6 className="text-xl mb-32">Review Your Cart</h6>

              {/* Cart Items List */}
              <div className="bg-color-three rounded-8 p-24">
                {cart.length === 0 ? (
                  <p className="text-center">Your cart is empty</p>
                ) : (
                  cart.map(item => (
                    <div key={item.id} className="mb-24">
                      <div className="d-flex align-items-center gap-16">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="border border-gray-100 rounded-8"
                          style={{ width: '60px', height: '60px', objectFit: 'contain' }}
                        />
                        <div>
                          <h6 className="text-md fw-semibold mb-0">{item.name}</h6>
                          <div className="d-flex align-items-center gap-8">
                            <span className="text-sm">
                              AED {item.price.toFixed(2)} × {item.quantity}
                            </span>
                            <span className="text-sm fw-semibold">
                              AED {(item.price * item.quantity).toFixed(2)}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Cart Totals */}
              <div className="bg-color-three rounded-8 p-24 mt-24">
                <div className="mb-16 flex-between gap-8">
                  <span className="text-gray-900">Subtotal</span>
                  <span className="text-gray-900 fw-semibold">AED {subtotal.toFixed(2)}</span>
                </div>
                <div className="mb-16 flex-between gap-8">
                  <span className="text-gray-900">Estimated Tax</span>
                  <span className="text-gray-900 fw-semibold">AED {tax.toFixed(2)}</span>
                </div>
                <div className="flex-between gap-8 pt-16 border-top border-gray-100">
                  <span className="text-gray-900 text-md fw-semibold">Total</span>
                  <span className="text-gray-900 text-md fw-semibold">AED {total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Checkout;