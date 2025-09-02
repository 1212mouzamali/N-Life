import React, { useEffect, useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import Slider from 'react-slick';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { blueToast,errorToast } from '../components/Toastify';
import axios from 'axios';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import "./HeaderOne.css";
import { CurrencyContext } from '../context/CurrencyContext';



const ComboOffer = () => {
    const [ComboProducts, setComboProducts] = useState([]);
    const [exchangeRate, setExchangeRate] = useState(0.2723);
    const { currency } = useContext(CurrencyContext);
    const { addToCart, addToWishlist } = useCart();
    const navigate = useNavigate();

    // Fetch exchange rate from backend
    useEffect(() => {
        const fetchExchangeRate = async () => {
            try {
                const response = await axios.get(`${process.env.REACT_APP_API_BASE_URL}/api/exchange-rate`);
                if (response.data.rate) {
                    setExchangeRate(response.data.rate);
                }
            } catch (error) {
                console.error('Using fallback exchange rate', error);
            }
        };

        fetchExchangeRate();
        const interval = setInterval(fetchExchangeRate, 3600000); // Refresh hourly
        return () => clearInterval(interval);
    }, []);

    // Format price based on selected currency
    const formatPrice = (price, currency) => {
        if (price === undefined || price === null) return currency === 'USD' ? '$0.00' : '0.00 AED';
        const value = currency === 'USD' ? price * exchangeRate : price;
        return currency === 'USD'
            ? `$${value.toFixed(2)}`
            : `${value.toFixed(2)} AED`;
    };

    const fetchComboProducts = async () => {
        try {
            const response = await axios.get(`${process.env.REACT_APP_API_BASE_URL}/api/combo-products`);
            setComboProducts(response.data);
        } catch (err) {
           errorToast('Failed to load products');
        }
    };

    useEffect(() => {
        fetchComboProducts();
    }, []);

    const handleAddToCart = (e, product, variant) => {
        e.preventDefault();
        if (variant && variant.images && variant.images.length > 0) {
            addToCart({
                ...product,
                image: `${process.env.REACT_APP_API_BASE_URL}${variant.images[0]}`
            }, variant);
            navigate('/cart');
        } else {
            console.error("Variant or image missing for product:", product);
        }
    };

    const handleAddToWishlist = (e, product, variant) => {
        e.preventDefault();
        const wishlistItem = {
            ...product,
            id: product._id,
            price: variant.discountPrice > 0 ? variant.discountPrice : variant.originalPrice,
            originalPrice: variant.originalPrice,
            image: `${process.env.REACT_APP_API_BASE_URL}${variant.images[0]}`,
            productName: product.productName
        };

        addToWishlist(wishlistItem);
        blueToast('Product added to wishlist!');
    };

    function SampleNextArrow(props) {
        const { className, onClick } = props;
        return (
            <button
                type="button" onClick={onClick}
                className={` ${className} slick-next slick-arrow flex-center rounded-circle border border-gray-100 hover-border-main-600 text-xl hover-bg-main-600 hover-text-white transition-1`}
            >
                <i className="ph ph-caret-right" />
            </button>
        );
    }

    function SamplePrevArrow(props) {
        const { className, onClick } = props;
        return (
            <button
                type="button"
                onClick={onClick}
                className={`${className} slick-prev slick-arrow flex-center rounded-circle border border-gray-100 hover-border-main-600 text-xl hover-bg-main-600 hover-text-white transition-1`}
            >
                <i className="ph ph-caret-left" />
            </button>
        );
    }

    const settings = {
        dots: false,
        arrows: true,
        infinite: true,
        speed: 1000,
        slidesToShow: 6,
        slidesToScroll: 1,
        initialSlide: 0,
        autoplay: true,
        nextArrow: <SampleNextArrow />,
        prevArrow: <SamplePrevArrow />,
        responsive: [
            {
                breakpoint: 1599,
                settings: {
                    slidesToShow: 4,
                },
            },
            {
                breakpoint: 1399,
                settings: {
                    slidesToShow: 3,
                },
            },
            {
                breakpoint: 992,
                settings: {
                    slidesToShow: 2,
                },
            },
            {
                breakpoint: 700,
                settings: {
                    slidesToShow: 1,
                },
            },

        ],
    };

    return (
        <section className="organic-food pt-20">
            <div className="container-fluid w-fluid">
                <div className="section-heading">
                    <div className="flex-between flex-wrap gap-8">
                        <h5 className="mb-0 ms-1">Combo Offer</h5>
                        <div className="flex-align mr-point gap-16"></div>
                    </div>
                </div>
                <div className="organic-food__slider arrow-style-two">
                    <Slider {...settings}>
                        {ComboProducts.map((product) => {
                            const variant = product.variants?.[0] || {};
                            const hasDiscount = variant.discountPrice > 0;
                            const discountPercentage = variant.originalPrice && variant.discountPrice
                                ? Math.round(((variant.originalPrice - variant.discountPrice) / variant.originalPrice) * 100)
                                : 0;

                            return (
                                <div className="col-lg-4 col-6 px-1 mb-4" key={product._id}>
                                    <div className="product-card h-100 p-9 border border-gray-100 hover-border-main-600 rounded-10 position-relative ">
                                        <Link
                                            to={`/combouni/${product._id}`}
                                            className="product-card__thumb flex-center rounded-8 position-relative"
                                        >
                                            {discountPercentage > 0 && (
                                                <span className="product-card__badge bg-danger-600 px-8 py-4 text-sm text-white position-absolute inset-inline-start-0 inset-block-start-0">
                                                    -{discountPercentage}%
                                                </span>
                                            )}
                                            <img
                                                src={`${process.env.REACT_APP_API_BASE_URL}${variant.images?.[0] || ''}`}
                                                alt={product.productName}
                                                className="img-fluid"
                                                style={{
                                                    maxHeight: '200px',
                                                    objectFit: 'contain',
                                                    width: 'auto',
                                                    maxWidth: '100%'
                                                }}
                                                onError={(e) => {
                                                    e.target.src = '/path/to/placeholder-image.png';
                                                }}
                                            />
                                        </Link>
                                        <div className="product-card__content mt-12">
                                            <div className="flex-align mb-5 mt-16 gap-6">
                                                <span className="text-xs fw-medium text-gray-500">{product.rating || '0'}</span>
                                                <span className="text-15 fw-medium text-warning-600 d-flex">
                                                    <i className="ph-fill ph-star" />
                                                </span>
                                                <span className="text-xs fw-medium text-gray-500">({product.reviews || '0'})</span>
                                            </div>
                                            <div className="flex-align gap-4">
                                                <span className="text-main-600 text-md d-flex">
                                                    <i className="ph-fill ph-storefront color-blue" />
                                                </span>
                                                <span className="text-gray-500 text-xs">
                                                    {'NutritionSouq.com'}
                                                </span>
                                            </div>
                                            <div className="product-card__price mt-5">
                                                <span className="text-heading text-md fw-semibold me-8">
                                                    {formatPrice(hasDiscount ? variant.discountPrice : variant.originalPrice, currency)}
                                                </span>
                                                {hasDiscount && (
                                                    <span className="text-gray-400 text-md fw-semibold text-decoration-line-through">
                                                        {formatPrice(variant.originalPrice, currency)}
                                                    </span>
                                                )}
                                            </div>
                                            <h6 className="title popins-500 fs-16 color-bl mt-5 mb-8">
                                                <Link
                                                    to={`/product-details/${product._id}`}
                                                    className="link text-line-2"
                                                    tabIndex={0}
                                                >
                                                    {product.productName}
                                                </Link>
                                            </h6>
                                            <div className='d-flex'>
                                                <div className='bg-color-blue rounded w-63  aed-mbl'>
                                                    <i className="ph ph-star text-white fs-18" />
                                                    <span className='text-white popins-500 fs-18 ms-3'>
                                                        {formatPrice(variant.memberPrice, currency)}
                                                    </span>
                                                    <p className='text-white popins-500 fs-13 ps-22'>Member Price</p>
                                                </div>

                                                <div className='bg-color-blue rounded ms-8 w-34 ps-5 pt-13 aed-mbl'>
                                                    <p className='text-white popins-500 px-1 fs-18'>{product.comboCount} Combo</p>
                                                </div>

                                            </div>
                                            <div className='d-flex mt-13'>
                                                <button
                                                    onClick={(e) => handleAddToCart(e, product, variant)}
                                                    className="product-card__cart bg-yellow text-heading hover-text-white py-5 w-75 rounded-8 flex-center gap-8"
                                                    tabIndex={0}
                                                >
                                                    <i className="bi bi-cart3 fs-16" /> <span>Add To Cart</span>
                                                </button>
                                                <button
                                                    onClick={(e) => handleAddToWishlist(e, product, variant)}
                                                    className="product-card__cart px-11 bg-yellow text-heading hover-text-white py-9 ms-8 w-25 rounded-8 flex-center gap-8 fw-medium"
                                                    tabIndex={0}
                                                >
                                                    <i className="bi bi-heart fs-16" />
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </Slider>
                </div>
            </div>
            <ToastContainer/>
        </section>
    );
};

export default ComboOffer;