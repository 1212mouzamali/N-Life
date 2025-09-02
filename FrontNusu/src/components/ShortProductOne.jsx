import React, { useState, useEffect, useRef, useContext } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import Slider from 'react-slick';
import { CurrencyContext } from '../context/CurrencyContext';
import { formatPrice, convertPrice } from '../utils/currency';

// Define currency rates (should ideally come from an API or config)
const CURRENCY_RATES = {
  AED: 1,
  USD: 0.27 // Example rate (1 AED = 0.27 USD)
};

const ShortProductOne = () => {
    const [daily, setDaily] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const sliderRef = useRef(null);
    const { currency } = useContext(CurrencyContext);

    // Helper function to convert and format prices
    const getConvertedPrice = (price) => {
        return formatPrice(
            convertPrice(price, 'USD', currency, CURRENCY_RATES), // Assuming prices are in USD
            currency
        );
    };

    useEffect(() => {
        const fetchDaily = async () => {
            try {
                const response = await axios.get(`${process.env.REACT_APP_API_BASE_URL}/api/daily-products`);
                setDaily(response.data);
                setLoading(false);
            } catch (err) {
                console.error('Error fetching daily:', err);
                setError('Failed to load daily');
                setLoading(false);
            }
        };

        fetchDaily();
    }, []);

    const groupProductsByTitle = () => {
        const grouped = {};
        
        daily.forEach(product => {
            if (!grouped[product.dailyName]) {
                grouped[product.dailyName] = [];
            }
            grouped[product.dailyName].push(product);
        });
        
        return grouped;
    };

    const groupedProducts = groupProductsByTitle();

    // Define the categories we want to show
    const categories = [
        { title: "Body Care", key: "Body Care" },
        { title: "Health & Wellness", key: "Health & Wellness" },
        { title: "Healthy Snacks", key: "Healthy Snacks" },
        { title: "Top Rated Products", key: "Top Rated Products" }
    ];

    // Render products for a specific category
    const renderProducts = (categoryKey) => {
        const products = groupedProducts[categoryKey] || [];
        
        // Limit to 6 products per category as requested
        const displayedProducts = products.slice(0, 6);
        
        if (displayedProducts.length === 0) {
            return (
                <div className="text-center py-16">
                    <p>No products available in this category</p>
                </div>
            );
        }

        return displayedProducts.map((product, index) => (
            <div key={index} className="flex-align gap-16 mb-40">
                <div className="w-90 h-90 rounded-12 flex-shrink-0">
                    <Link to="/product-details" className="link">
                        <img
                            src={`${process.env.REACT_APP_API_BASE_URL}${product.images[0]}`}
                            alt={product.totalQuantity}
                            className="w-100 h-100 object-fit-cover rounded-12"
                        />
                    </Link>
                </div>
                <div className="product-card__content mt-12">
                    <div className="flex-align gap-6">
                        <span className="text-xs fw-bold text-gray-500">{product.dailyId?.toFixed(1) || '4.8'}</span>
                        <span className="text-15 fw-bold text-warning-600 d-flex">
                            <i className="ph-fill ph-star" />
                        </span>
                        <span className="text-xs fw-bold text-gray-500">({product.totalProducts || '17'}k)</span>
                    </div>
                    <h6 className="title text-lg fw-semibold mt-8 mb-8">
                        <Link to="/product-details" className="link text-line-1">
                            {product.totalQuantity || "Taylor Farms Broccoli Florets Vegetables"}
                        </Link>
                    </h6>
                    <div className="product-card__price flex-align gap-8">
                        <span className="text-heading text-md fw-semibold d-block">
                            {getConvertedPrice(product.unitsSold || 1500.00)}
                        </span>
                        {product.originalPrice && (
                            <span className="text-gray-400 text-md fw-semibold d-block text-decoration-line-through">
                                {getConvertedPrice(product.originalPrice)}
                            </span>
                        )}
                    </div>
                </div>
            </div>
        ));
    };

    const SampleNextArrow = () => {
        return (
            <button
                type="button" 
                onClick={() => sliderRef.current.slickNext()}
                className="flex-center rounded-circle border border-gray-100 hover-border-main-600 text-xl hover-bg-main-600 hover-text-white transition-1 ml-10 w-40 h-40"
            >
                <i className="ph ph-caret-right" />
            </button>
        );
    };

    const SamplePrevArrow = () => {
        return (
            <button
                type="button"
                onClick={() => sliderRef.current.slickPrev()}
                className="flex-center rounded-circle mx-4 border border-gray-100 hover-border-main-600 text-xl hover-bg-main-600 hover-text-white transition-1 w-40 h-40"
            >
                <i className="ph ph-caret-left" />
            </button>
        );
    };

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
                breakpoint: 624,
                settings: {
                    slidesToShow: 1,
                },
            },
         
        ],
    };

    if (loading) return <div>Loading...</div>;
    if (error) return <div>{error}</div>;

    return (
        <div className="short-product">
            <div className="container-fluid w-fluid">
                <div className="d-flex justify-content-between align-items-center mb-10">
                    <p className='lt-news-h Popins-600 color-bl my-8'>Daily best deal</p>
                    <div className="d-flex">
                        <SamplePrevArrow />
                        <SampleNextArrow />
                    </div>
                </div>
                <div className="row gy-4">
                    <Slider ref={sliderRef} {...settings}>
                        {categories.map((category, index) => (
                            <div key={index} className="col-xxl-3 col-lg-4 ">
                                <div className="p-16 border border-gray-100 hover-border-main-600 rounded-16 position-relative transition-2">
                                    <div className="p-8 bg-color-blue text-center rounded-16 mb-32">
                                        <p className="position-relative mb-0 d-inline-block text-white fs-24 popins-500">
                                            {category.title}
                                        </p>
                                    </div>
                                    <div className="short-product-list arrow-style-two">
                                        <div>
                                            {renderProducts(category.key)}
                                        </div>
                                    </div>
                                    <div className="mt-18 py-4 bg-yellow text-center rounded">
                                        <Link to='healthfood' className="position-relative mb-0 d-inline-block text-dark fs-20">
                                            View More
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </Slider>
                </div>
            </div>
        </div>
    )
}

export default ShortProductOne;