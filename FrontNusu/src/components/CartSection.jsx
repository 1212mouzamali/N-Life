


// src/components/CartSection.js (updated)
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import QuantityControl from '../helper/QuantityControl';
import { useCart } from '../context/CartContext';
import './cart.css';
const CartSection = () => {
  const { cart, updateQuantity, removeFromCart } = useCart();
  const [tax] = useState(10.00);

  // Calculate subtotal and total
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const total = subtotal + tax;

  return (
    <section className="py-80">
      <div className="container-fluid w-fluid ">
        <div className="row ">
          <div className="col-xl-9  border rounded">
            {cart.map(item => (
              <div key={item.id} className='row border-bottom ps-10 py-16'>
                <div className="col-lg-7">
                  <div className="row">
                    <p className='fs-18 Popins-600 color-bl mb-16 d-none d-lg-block'>Product Details</p>
                    <div className="col-6 border border-gray-100 rounded-8 flex-center">
                      <img src={item.image} alt={item.name} className='w-100' />
                    </div>
                    <div className="col-6">
                      <div className="row">
                        <div className="col-12">
                          <span className='fs-20 color-bl Popins-600'>{item.name}</span>
                        </div>
                      </div>
                      <div className="row">
                        <div className="col-12 d-flex justify-content-between flex-wrap">
                         
                          <span className='color-blue fs-14 '> <span className='fs-14 color-bl me-5'>Brand: </span>{item.brand} </span>                 
                           <span>|</span>
                          <span ><img src="assets/images/logo/Vector.png" alt="" className='d-block'/></span>
                          <span className='fs-14 color-bl '>{item.rating}</span>
                          <span className=' fs-14 color-gray text-secondary' > ({item.reviews})</span>
                        </div>
                      </div>
                      <div className="row">
                        <div className="col-lg-6 text-center">
                          <div className=" border rounded-1 mt-8 px-10  fs-14 bg-gray color-bl ">{item.size} <i class="bi bi-chevron-down fs-14"></i></div>
                        </div>
                        <div className="col-lg-6 text-center mt-8">
                          <div className=" border rounded-1  px-10 fs-14 bg-gray color-bl">{item.flavor} <i class="bi bi-chevron-down fs-14"></i></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-lg-2 d-flex  d-lg-block">
                  <p className='fs-18 Popins-600 color-bl  mb-16'>Price:</p>
                  <div className='fs-18 Popins-600 color-lightbl  d-flex  '>AED {item.price.toFixed(2)}</div>
                </div>
                <div className="col-lg-3 d-flex justify-content-between d-lg-block">
                  <p className='fs-18 Popins-600 color-bl mb-16 '>Quantity:</p>
                  <div className="row">
                    <div className="col-2 ">
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className=" border px-11 rounded-start py-2"
                      >
                        <i className="ph ph-trash fs-20 text-dark "></i>
                      </button>
                    </div>
                    <div className="col-9">
                      <QuantityControl
                        initialQuantity={item.quantity}    
                        onQuantityChange={(newQty) => updateQuantity(item.id, newQty)}
                      />

                    </div>
                  </div>


                </div>
                {/* <div className="col-lg-2 d-flex d-lg-block ">
                  <p className='fs-18 Popins-600 color-bl mb-16 '>Subtotal</p>
                  <div className='fs-18 Popins-600 color-lightbl'>AED {(item.price * item.quantity).toFixed(2)}</div>


                </div> */}
              </div>
            ))}
          </div>
          <div className="col-xl-3 col-lg-4">
            <div className="cart-sidebar border border-gray-100 rounded-8 px-16 py-20">
              <p className="Popins-600 fs-20 color-bl">Order Summary</p>
              <div className="bg-color-three rounded-8 p-24">
                <div className="mb-32 flex-between gap-8">
                  <span className="text-gray-900 font-heading-two">Subtotal</span>
                  <span className="text-gray-900 fw-semibold">AED {subtotal.toFixed(2)}</span>
                </div>
                <div className="mb-32 flex-between gap-8">
                  <span className="text-gray-900 font-heading-two">
                    Delivery
                  </span>
                  <span className="text-gray-900 fw-semibold">AED {tax.toFixed(2)}</span>
                </div>
                <div className="mb-12 flex-between gap-8">
                  <span className="text-gray-900 font-heading-two">
                    VAT
                  </span>
                  <span className="text-gray-900 fw-semibold">AED {tax.toFixed(2)}</span>
                </div>
              </div>
              <div className="bg-color-three rounded-8 p-24 mt-24">
                <div className="flex-between gap-8">
                  <span className="text-gray-900 text-xl fw-semibold">Total</span>
                  <span className="color-bl fw-semibold">AED {total.toFixed(2)}</span>
                </div>
              </div>
              <Link
                to="/checkout"
                className="btn bg-color-blue mt-40 py-18 w-100 rounded-8"
              >
                <i class="bi bi-cart3 me-5 fs-18"></i>
                Proceed to checkout
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CartSection;