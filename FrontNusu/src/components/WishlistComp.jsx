import React from 'react';
import './ProfileComps/profile.css';
import { useCart } from '../context/CartContext';

const WhishlistComp = () => {
    const { wishlist, addToCart, removeFromWishlist } = useCart();

    return (
        <div>
            <div className="container-fluid w-fluid">
                <div className="row">
                    <div className="col-lg-12">
                        <style>{`
                            .custom-table thead th,
                            .custom-table tbody td,
                            .custom-table tbody th {
                                border-bottom: 1px solid #dee2e6;
                            }
                        `}</style>
                        <table className="table custom-table">
                            <thead>
                                <tr>
                                    <th scope="col">Product Details</th>
                                    <th scope="col">Price</th>
                                    <th scope="col">Availability</th>
                                    <th scope="col">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {wishlist.length > 0 ? (
                                    wishlist.map((item) => {
                                        // Create a consistent ID field for cart operations
                                        const cartItem = {
                                            ...item,
                                            id: item.id || item._id
                                        };
                                        
                                        return (
                                            <tr key={cartItem.id}>
                                                <th scope="row">
                                                    <div className="table-product d-flex align-items-center gap-24">
                                                        <div className="table-product__thumb border border-gray-100 rounded-8 flex-center">
                                                            <img
                                                                src={item.image || 'assets/images/logo/logo.png'}
                                                                alt={item.productName || item.name}
                                                                style={{ width: '80px', height: '80px', objectFit: 'cover' }}
                                                            />
                                                        </div>
                                                        <div className="table-product__content text-start">
                                                            <div className="link text-line-2" tabIndex={0}>
                                                                {item.productName || item.name}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </th>
                                                <td>AED {item.price || item.originalPrice}</td>
                                                <td>
                                                    <span className='color-blue border-blue px-32 py-5 rounded'>
                                                        In Stock
                                                    </span>
                                                </td>
                                                <td>
                                                    <button
                                                        className='btn bg-color-blue py-9'
                                                        onClick={() => addToCart(cartItem)}
                                                    >
                                                        Add to Cart
                                                    </button>
                                                    <button
                                                        className='border ms-8 rounded pt-5 pb-2 ps-8 pe-8'
                                                        onClick={() => removeFromWishlist(cartItem.id)}
                                                    >
                                                        <i className="ph ph-trash fs-20 text-dark"></i>
                                                    </button>
                                                </td>
                                            </tr>
                                        );
                                    })
                                ) : (
                                    <tr>
                                        <td colSpan="4" className="text-center py-4">
                                            Your wishlist is empty
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default WhishlistComp;