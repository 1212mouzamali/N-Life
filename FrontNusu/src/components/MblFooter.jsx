import React from 'react';
import './MblFooter.css';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
const MblFooter = () => {
    const { cartCount, wishlistCount } = useCart();
    return (
        <div className='mb'>

            <ul className='d-flex justify-content-between align-items-center'>
                <li>
                    <Link to="/" >
                        <i class="bi bi-house fs-32 color-bl"></i>
                        <p className='color-bl fs-20'>Home</p>
                    </Link>

                </li>
                <li>
                    <Link to="/category" >
                        <i class="bi bi-grid fs-32 color-bl"></i>
                        <p className='color-bl'>Categories</p>
                    </Link>

                </li>
                <li>
                    <Link to="/dealweak" >
                        <i class="bi bi-star fs-32 color-bl"></i>
                        <p className='color-bl'>Deals</p>
                    </Link>

                </li>
                <li>
                    <Link to="/cart" className='position-relative'>
                        <i class="bi bi-cart3 fs-32 color-bl"></i>
                        <p className='color-bl'>Cart</p>
                        <span className='w-16 h-16 flex-center rounded-circle bg-danger text-white text-xs position-absolute  mbl-cart '>
                            {cartCount}
                        </span>
                    </Link>

                </li>
                <li>
                    <Link to="/login">
                        <i class="bi bi-person-circle fs-32 color-bl"></i>
                        <p className='color-bl' >Account</p>
                    </Link>

                </li>
            </ul>
        </div>
    )
}

export default MblFooter;