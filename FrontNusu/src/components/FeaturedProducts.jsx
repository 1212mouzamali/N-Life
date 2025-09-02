import React, { useState, useEffect, useRef } from 'react';
import { useCart, add } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Link } from 'react-router-dom';
import Slider from 'react-slick';
import "./HeaderOne.css";
import { useContext } from 'react';
import { CurrencyContext } from '../context/CurrencyContext';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { blueToast } from '../components/Toastify';

const FeaturedProducts = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [title, setTitle] = useState('');
    const [exchangeRate, setExchangeRate] = useState(0.2723); // Default fallback rate
    const [activeTab, setActiveTab] = useState('pills-all');
    const sliderRefs = useRef({});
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
        const value = currency === 'USD' ? price * exchangeRate : price;
        return currency === 'USD'
            ? `$${value.toFixed(2)}`
            : `${value.toFixed(2)} AED`;
    };

    // Fetch product title
    useEffect(() => {
        const fetchTitle = async () => {
            try {
                const response = await axios.get(`${process.env.REACT_APP_API_BASE_URL}/api/titles`);
                setTitle(response.data.featureProductsTitle);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };
        fetchTitle();
    }, []);

    // Fetch products
    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await axios.get(`${process.env.REACT_APP_API_BASE_URL}/api/single-products`);
                setProducts(response.data);
                setLoading(false);
            } catch (err) {
                setError(err.message);
                setLoading(false);
                console.error('Error fetching products:', err);
            }
        };
        fetchProducts();
    }, []);

    // Slider arrows component
    const SampleNextArrow = () => (
        <button
            onClick={() => sliderRefs.current[activeTab]?.slickNext()}
            className="flex-center rounded-circle border border-gray-100 hover-border-main-600 text-xl hover-bg-main-600 hover-text-white transition-1 ml-10 w-40 h-40"
        >
            <i className="ph ph-caret-right" />
        </button>
    );

    const SamplePrevArrow = () => (
        <button
            onClick={() => sliderRefs.current[activeTab]?.slickPrev()}
            className="flex-center rounded-circle mx-4 border border-gray-100 hover-border-main-600 text-xl hover-bg-main-600 hover-text-white transition-1 w-40 h-40"
        >
            <i className="ph ph-caret-left" />
        </button>
    );

    // Slider settings
    const settings = {
        dots: false,
        arrows: false,
        infinite: true,
        speed: 1000,
        slidesToShow: 6,
        slidesToScroll: 1,
        initialSlide: 0,
        autoplay: true,
        responsive: [
            {
                breakpoint: 1599,
                settings: {
                    slidesToShow: 5,
                },
            },
            {
                breakpoint: 1399,
                settings: {
                    slidesToShow: 4,
                },
            },
            {
                breakpoint: 992,
                settings: {
                    slidesToShow: 3,
                },
            },
            {
                breakpoint: 780,
                settings: {
                    slidesToShow: 2,
                },
            },
            {
                breakpoint: 560,
                settings: {
                    slidesToShow: 1,
                },
            },
        ],
    };

    // Filter products by category
    const filteredProducts = {
        all: products.filter(p => p.titleName?.toLowerCase() === title?.toLowerCase()),
        creatine: products.filter(p => p.productBehave?.toLowerCase().includes('creatine')),
        whey: products.filter(p => p.productBehave?.toLowerCase().includes('whey')),
        mass: products.filter(p => p.productBehave?.toLowerCase().includes('mass')),
        iso: products.filter(p => p.productBehave?.toLowerCase().includes('iso')),
        preWorkout: products.filter(p =>
            p.productBehave?.toLowerCase().includes('pre-workout') ||
            p.productBehave?.toLowerCase().includes('pre workout')
        ),
        aminos: products.filter(p =>
            p.productBehave?.toLowerCase().includes('aminos') ||
            p.productBehave?.toLowerCase().includes('eaas')
        ),
        bcaa: products.filter(p => p.productBehave?.toLowerCase().includes('bcaa'))
    };

    // Handle add to cart
    const handleAddToCart = (e, product, variant) => {
        e.preventDefault();
        addToCart({
            ...product,
            image: `${process.env.REACT_APP_API_BASE_URL}${variant.images[0]}`
        }, variant);
        navigate('/cart');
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

    // Render product cards
    const renderProductCards = (products) => {
        return products.map((product, index) => {
            const variant = product.variants[0];
            const hasDiscount = variant.discountPrice > 0;
            const discountPercentage = hasDiscount
                ? Math.round(((variant.originalPrice - variant.discountPrice) / variant.originalPrice) * 100)
                : 0;

            return (
                <div className="col-xxl-3 col-lg-3 col-sm-4 col-6" key={index}>
                    <div className="product-card h-100 p-9 border border-gray-100 hover-border-main-600 rounded-16 position-relative transition-2">
                        <Link to={`/uniprod/${product._id}`} className="product-card__thumb flex-center rounded-8 position-relative">
                            {hasDiscount && (
                                <span className="product-card__badge bg-danger-600 px-8 py-4 text-sm text-white position-absolute inset-inline-start-0 inset-block-start-0">
                                    -{discountPercentage}%
                                </span>
                            )}
                            <img
                                src={`${process.env.REACT_APP_API_BASE_URL}${variant.images[0]}`}
                                alt={product.productName}
                                className="w-100"
                            />
                        </Link>
                        <div className="product-card__content mt-12">
                            <div className="flex-align mb-5 mt-16 gap-6">
                                <span className="text-xs fw-medium text-gray-500">{product.rating?.toFixed(1) || '4.8'}</span>
                                <span className="text-15 fw-medium text-warning-600 d-flex">
                                    <i className="ph-fill ph-star" />
                                </span>
                                <span className="text-xs fw-medium text-gray-500">({product.reviews || '12k'})</span>
                            </div>
                            <div className="flex-align gap-4">
                                <span className="text-main-600 text-md d-flex">
                                    <i className="ph-fill ph-storefront color-blue" />
                                </span>
                                <span className="text-gray-500 text-xs">
                                    By NutritionLife.com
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
                                <Link to={`/product-details/${product._id}`} className="link text-line-2" tabIndex={0}>
                                    {product.productName}
                                </Link>
                            </h6>

                            <div className='d-flex'>
                                <div className='bg-color-blue rounded w-100 aed'>
                                    <i className="ph ph-star text-white fs-18" />
                                    <span className='text-white popins-500 fs-18 ms-3'>
                                        {formatPrice(variant.memberPrice, currency)}
                                    </span>
                                    <p className='text-white popins-500 fs-13 ps-22'>Member Price</p>
                                </div>
                            </div>

                            <div className='d-flex mt-13'>
                                <Link
                                    to="#"
                                    onClick={(e) => handleAddToCart(e, product, variant)}
                                    className="product-card__cart bg-yellow text-heading hover-text-white py-5 px-24 w-75 rounded-8 flex-center gap-8 fw-medium"
                                    tabIndex={0}
                                >
                                    <i className="ph ph-shopping-cart " /> Add To Cart
                                </Link>

                                <Link
                                    to="#"
                                    onClick={(e) => handleAddToWishlist(e, product, variant)}
                                    className="product-card__cart px-11 bg-yellow text-heading hover-text-white py-9 ms-8 w-25 rounded-8 flex-center gap-8 fw-medium"
                                    tabIndex={0}
                                >
                                    <i className="ph ph-heart " />
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            );
        });
    };

    if (loading) return <div className="text-center py-5">Loading products...</div>;
    if (error) return <div className="text-center py-5 text-danger">Error: {error}</div>;

    if (products.filter(p => p.titleName?.toLowerCase() === title?.toLowerCase()).length === 0) {
        return <div className="text-center py-5">No matching products found</div>;
    }

    return (
        <section className="recommended">
            <div className="container-fluid w-fluid">
                <div className="section-heading flex-between flex-wrap gap-16">
                    <h5 className="mb-0">{title}</h5>
                    <div className="d-flex align-items-center">
                        <ul className="nav common-tab nav-pills" id="pills-tab" role="tablist">
                            {['all', 'creatine', 'whey', 'mass', 'iso', 'preWorkout', 'aminos', 'bcaa'].map((tab) => (
                                <li key={tab} role="presentation">
                                    <button
                                        className={`nav-link ${activeTab === `pills-${tab}` ? 'active' : ''} border rounded-pill`}
                                        id={`pills-${tab}-tab`}
                                        data-bs-toggle="pill"
                                        data-bs-target={`#pills-${tab}`}
                                        type="button"
                                        role="tab"
                                        aria-controls={`pills-${tab}`}
                                        aria-selected={activeTab === `pills-${tab}`}
                                        onClick={() => setActiveTab(`pills-${tab}`)}
                                    >
                                        {tab === 'preWorkout' ? 'Pre-Workout' :
                                            tab === 'all' ? 'All' :
                                                tab.charAt(0).toUpperCase() + tab.slice(1)}
                                    </button>
                                </li>
                            ))}
                        </ul>
                        <div className="d-flex ms-3">
                            <SamplePrevArrow />
                            <SampleNextArrow />
                        </div>
                    </div>
                </div>
                <div className="tab-content" id="pills-tabContent">
                    {Object.entries(filteredProducts).map(([key, products]) => (
                        <div
                            key={key}
                            className={`tab-pane fade ${activeTab === `pills-${key}` ? 'show active' : ''}`}
                            id={`pills-${key}`}
                            role="tabpanel"
                            aria-labelledby={`pills-${key}-tab`}
                            tabIndex={0}
                        >
                            <div className="row g-12">
                                <Slider
                                    ref={slider => sliderRefs.current[`pills-${key}`] = slider}
                                    {...settings}
                                >
                                    {products.length > 0 ? (
                                        renderProductCards(products)
                                    ) : (
                                        <div className="col-12 text-center py-5">
                                            No {key === 'preWorkout' ? 'Pre-Workout' : key} products found
                                        </div>
                                    )}
                                </Slider>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

        </section>
    );
};

export default FeaturedProducts;