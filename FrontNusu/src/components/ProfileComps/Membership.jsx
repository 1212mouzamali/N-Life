import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { blueToast } from '../Toastify';
const Membership = () => {
    const { addToCart } = useCart();
    
    const handleBuyNow = () => {
        const membershipProduct = {
            id: 'nutrition-membership',
            productId: 'nutrition-membership',
            name: 'Nutrition Membership',
            price: 25,
            originalPrice: 25,
            image: 'assets/images/membership/membership-card.png',
            quantity: 1,
            isMembership: true
        };
        
        addToCart(membershipProduct);
        // Redirect to checkout or show notification
        blueToast('Added to cart! Click on Cart');
    };

    return (
        <div>
            <div className="container">
                <ToastContainer/>
                <div className="row">
                    <div className="col-lg-7 rounded-10 p-16 bg-color-bl">
                        <div className="row">
                            <div className="col-6 ">
                                <p className='colory Popins-600 hello-20'>Hello</p>
                                <p className='faizaan-36 Popins-600 text-white '>Faizan</p>
                            </div>
                            <div className="col-6">
                                <Link to="/">
                                    {" "}
                                    <img src="assets/images/logo/logo.png" alt="" />
                                </Link>
                            </div>
                        </div>
                        <p className='twenty-percent text-white Popins-500 text-lg-center text-end'>Nutrition Membership - <span className='colory'>Enjoy 20% discount More!</span></p>
                        <div className='bg-color-lightbl rounded d-flex justify-content-around py-5 mt-30'>
                            <span className='Popins-600 fs-32 text-white'>AED 25 Only</span>
                            <button 
                                className='bg-colory rounded fs-20 color-bl Popins-600 px-8 w-33'
                                onClick={handleBuyNow}
                            >
                                Buy Now
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Membership;