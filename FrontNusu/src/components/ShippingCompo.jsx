import React from 'react'
import './Faq.css';
const ShippingCompo = () => {
    return (
        <div>
            <div className="container border rounded my-32 privacy-padding">
                <div className="row ">
                    <p className='privacy-h'>Shipping Policy – NutritionLife.com</p>
                    <p className='privacy-p pt-14'>How can I contact NutritionLife?</p>
                    <p className='privacy-p'>You can reach us anytime through our live chat or WhatsApp number. Our support
                        team is available 24/7. You can also send us a message through the Contact page on our website.</p>

                </div>
                <div className="row ">
                    <label className='privacy-p pt-14'>How do I place an order on NutritionLife?</label>
                    <label className='privacy-p'>We’ve made the ordering process simple and quick. You can place an order in two ways:</label>
                    <ul className='privacylists '>
                        <li>Directly through our website</li>
                        <li>Or by messaging us on WhatsApp</li>

                    </ul>
                    <label className='privacy-lable'>To order through the website:</label>
                    <ol className='privacylists '>
                        <li type="1">Add your selected items to the cart</li>
                        <li type="1">Proceed to checkout as a guest or create an account</li>
                        <li type="1">Enter your shipping information correctly</li>
                        <li type="1">Choose your preferred shipping method</li>
                        <li type="1">Select your payment method and confirm your order</li>

                    </ol>
                    <label className='privacy-lable pt-14'>How long does delivery take?</label>
                    <ul className='privacylists '>
                        <li>Dubai & Sharjah: Same-day delivery is available for orders placed before the cut-off time.</li>
                        <li>All other Emirates: Next-day delivery applies</li>
                        <li>Outside UAE: International delivery is available and may require additional charges, which will be confirmed after your purchase.</li>
                    </ul>
                    <label className='privacy-lable'>Orders are confirmed and processed within 12 working hours.</label>
                    <label className='privacy-lable pt-14'>I placed an order—how do I know it was successful?</label>
                    <label className='privacy-lable'>Once your order is placed, you’ll receive a confirmation email or message. If you have an account, you can also log in and check the "My Orders"
                        section under your account. Your order status will appear as “Received” once confirmed.</label>


                </div>
            </div>
        </div>
    )
}

export default ShippingCompo;