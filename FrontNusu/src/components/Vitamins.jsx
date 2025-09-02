import React, { useState, useEffect, useRef } from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Link } from 'react-router-dom';
import Slider from 'react-slick';

import "./HeaderOne.css";
import { useContext } from 'react';
import { CurrencyContext } from '../context/CurrencyContext';
import { formatPrice, convertPrice } from '../utils/currency';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { blueToast } from '../components/Toastify';
const CURRENCY_RATES = {
    AED: 1,
    USD: 0.27
};

const Vitamins = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [vitam, setVitam] = useState('');
    const [activeTab, setActiveTab] = useState('pills-all');
    const sliderRefs = useRef({});
    const { currency } = useContext(CurrencyContext);
    const { addToCart, addToWishlist } = useCart();
    const navigate = useNavigate();

    const getConvertedPrice = (price) => {
        return formatPrice(
            convertPrice(price, 'AED', currency, CURRENCY_RATES),
            currency
        );
    };

    useEffect(() => {
        const fetchVitam = async () => {
            try {
                const response = await axios.get(`${process.env.REACT_APP_API_BASE_URL}/api/vitam`);
                setVitam(response.data.featureProductsVitam);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchVitam();
    }, []);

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

    const SampleNextArrow = ({ tabId }) => {
        return (
            <button
                type="button"
                onClick={() => sliderRefs.current[tabId]?.slickNext()}
                className="flex-center rounded-circle border border-gray-100 hover-border-main-600 text-xl hover-bg-main-600 hover-text-white transition-1 ml-10 w-40 h-40"
            >
                <i className="ph ph-caret-right" />
            </button>
        );
    };

    const SamplePrevArrow = ({ tabId }) => {
        return (
            <button
                type="button"
                onClick={() => sliderRefs.current[tabId]?.slickPrev()}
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

    if (loading) return <div className="text-center py-5">Loading products...</div>;
    if (error) return <div className="text-center py-5 text-danger">Error: {error}</div>;

    const vitamMatchedProducts = products.filter(product =>
        product.titleName && vitam &&
        product.titleName.toLowerCase() === vitam.toLowerCase()
    );

    if (vitamMatchedProducts.length === 0) return <div className="text-center py-5">No matching products found</div>;

    const filteredProducts = {
        all: vitamMatchedProducts,
        arabicsweet: vitamMatchedProducts.filter(product =>
            product.productBehave && product.productBehave.toLowerCase().includes('arabic sweet')
        ),
        premiumdates: vitamMatchedProducts.filter(product =>
            product.productBehave && product.productBehave.toLowerCase().includes('premium dates')
        ),
        fatburner: vitamMatchedProducts.filter(product =>
            product.productBehave && product.productBehave.toLowerCase().includes('fat burner')
        ),
        fishoil: vitamMatchedProducts.filter(product =>
            product.productBehave && product.productBehave.toLowerCase().includes('fishoil')
        ),
        minerals: vitamMatchedProducts.filter(product =>
            product.productBehave && product.productBehave.toLowerCase().includes('minerals')
        ),
        aminos: vitamMatchedProducts.filter(product =>
            product.productBehave && (
                product.productBehave.toLowerCase().includes('aminos') ||
                product.productBehave.toLowerCase().includes('eaas')
            )
        ),
        bcaa: vitamMatchedProducts.filter(product =>
            product.productBehave && product.productBehave.toLowerCase().includes('bcaa')
        )
    };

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
                        <Link
                            to={`/uniprod/${product._id}`}
                            className="product-card__thumb flex-center rounded-8 position-relative"
                        >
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
                                    By {product.brandName || 'NutritionSouq.com'}
                                </span>
                            </div>
                            <div className="product-card__price mt-5">
                                <span className="text-heading text-md fw-semibold me-8">
                                    {getConvertedPrice(hasDiscount ? variant.discountPrice : variant.originalPrice)}
                                </span>
                                {hasDiscount && (
                                    <span className="text-gray-400 text-md fw-semibold text-decoration-line-through">
                                        {getConvertedPrice(variant.originalPrice)}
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
                                <div className='bg-color-blue rounded w-100 aed'>
                                    <i className="ph ph-star text-white fs-18" />
                                    <span className='text-white popins-500 fs-18 ms-3'>
                                        {getConvertedPrice(variant.memberPrice)}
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
                                    <i className="ph ph-shopping-cart fs-4" /> Add To Cart
                                </Link>

                                <Link
                                    to="#"
                                    onClick={(e) => handleAddToWishlist(e, product, variant)}
                                    className="product-card__cart px-11 bg-yellow text-heading hover-text-white py-9 ms-8 w-25 rounded-8 flex-center gap-8 fw-medium"
                                    tabIndex={0}
                                >
                                    <i className="ph ph-heart fs-4" />
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            );
        });
    };

    return (
        <section className="recommended">
            <div className="container-fluid w-fluid">
                <div className="section-heading flex-between flex-wrap gap-16">
                    <p className="mb-0 Popins-600 fs-24 color-bl">{vitam}</p>
                    <div className="d-flex align-items-center">
                        <ul className="nav common-tab nav-pills" id="pills-tab" role="tablist">
                            <li role="presentation">
                                <button
                                    className={`nav-link ${activeTab === 'pills-all' ? 'active' : ''} border rounded-pill`}
                                    id="pills-all-tab"
                                    data-bs-toggle="pill"
                                    data-bs-target="#pills-all"
                                    type="button"
                                    role="tab"
                                    aria-controls="pills-all"
                                    aria-selected={activeTab === 'pills-all'}
                                    onClick={() => setActiveTab('pills-all')}
                                >
                                    All
                                </button>
                            </li>
                            <li role="presentation">
                                <button
                                    className={`nav-link ${activeTab === 'pills-arabicsweet' ? 'active' : ''} border rounded-pill`}
                                    id="pills-arabicsweet-tab"
                                    data-bs-toggle="pill"
                                    data-bs-target="#pills-arabicsweet"
                                    type="button"
                                    role="tab"
                                    aria-controls="pills-arabicsweet"
                                    aria-selected={activeTab === 'pills-arabicsweet'}
                                    onClick={() => setActiveTab('pills-arabicsweet')}
                                >
                                    Arabic Sweet
                                </button>
                            </li>
                            <li role="presentation">
                                <button
                                    className={`nav-link ${activeTab === 'pills-premiumdates' ? 'active' : ''} border rounded-pill`}
                                    id="pills-premiumdates-tab"
                                    data-bs-toggle="pill"
                                    data-bs-target="#pills-premiumdates"
                                    type="button"
                                    role="tab"
                                    aria-controls="pills-premiumdates"
                                    aria-selected={activeTab === 'pills-premiumdates'}
                                    onClick={() => setActiveTab('pills-premiumdates')}
                                >
                                    Premium Dates
                                </button>
                            </li>
                            <li role="presentation">
                                <button
                                    className={`nav-link ${activeTab === 'pills-fatburner' ? 'active' : ''} border rounded-pill`}
                                    id="pills-fatburner-tab"
                                    data-bs-toggle="pill"
                                    data-bs-target="#pills-fatburner"
                                    type="button"
                                    role="tab"
                                    aria-controls="pills-fatburner"
                                    aria-selected={activeTab === 'pills-fatburner'}
                                    onClick={() => setActiveTab('pills-fatburner')}
                                >
                                    Fat Burner
                                </button>
                            </li>
                            <li role="presentation">
                                <button
                                    className={`nav-link ${activeTab === 'pills-fishoil' ? 'active' : ''} border rounded-pill`}
                                    id="pills-fishoil-tab"
                                    data-bs-toggle="pill"
                                    data-bs-target="#pills-fishoil"
                                    type="button"
                                    role="tab"
                                    aria-controls="pills-fishoil"
                                    aria-selected={activeTab === 'pills-fishoil'}
                                    onClick={() => setActiveTab('pills-fishoil')}
                                >
                                    Fish Oil
                                </button>
                            </li>
                            <li role="presentation">
                                <button
                                    className={`nav-link ${activeTab === 'pills-minerals' ? 'active' : ''} border rounded-pill`}
                                    id="pills-minerals-tab"
                                    data-bs-toggle="pill"
                                    data-bs-target="#pills-minerals"
                                    type="button"
                                    role="tab"
                                    aria-controls="pills-minerals"
                                    aria-selected={activeTab === 'pills-minerals'}
                                    onClick={() => setActiveTab('pills-minerals')}
                                >
                                    Minerals
                                </button>
                            </li>
                            <li role="presentation">
                                <button
                                    className={`nav-link ${activeTab === 'pills-aminos' ? 'active' : ''} border rounded-pill`}
                                    id="pills-aminos-tab"
                                    data-bs-toggle="pill"
                                    data-bs-target="#pills-aminos"
                                    type="button"
                                    role="tab"
                                    aria-controls="pills-aminos"
                                    aria-selected={activeTab === 'pills-aminos'}
                                    onClick={() => setActiveTab('pills-aminos')}
                                >
                                    Aminos & EAAS
                                </button>
                            </li>
                            <li role="presentation">
                                <button
                                    className={`nav-link ${activeTab === 'pills-bcaa' ? 'active' : ''} border rounded-pill`}
                                    id="pills-bcaa-tab"
                                    data-bs-toggle="pill"
                                    data-bs-target="#pills-bcaa"
                                    type="button"
                                    role="tab"
                                    aria-controls="pills-bcaa"
                                    aria-selected={activeTab === 'pills-bcaa'}
                                    onClick={() => setActiveTab('pills-bcaa')}
                                >
                                    BCAA
                                </button>
                            </li>
                        </ul>
                        <div className="d-flex ms-3">
                            <SamplePrevArrow tabId={activeTab} />
                            <SampleNextArrow tabId={activeTab} />
                        </div>
                    </div>
                </div>
                <div className="tab-content" id="pills-tabContent">
                    <div
                        className={`tab-pane fade ${activeTab === 'pills-all' ? 'show active' : ''}`}
                        id="pills-all"
                        role="tabpanel"
                        aria-labelledby="pills-all-tab"
                        tabIndex={0}
                    >
                        <div className="row g-12">
                            <Slider
                                ref={slider => sliderRefs.current['pills-all'] = slider}
                                {...settings}
                            >
                                {renderProductCards(filteredProducts.all)}
                            </Slider>
                        </div>
                    </div>
                    <div
                        className={`tab-pane fade ${activeTab === 'pills-arabicsweet' ? 'show active' : ''}`}
                        id="pills-arabicsweet"
                        role="tabpanel"
                        aria-labelledby="pills-arabicsweet-tab"
                        tabIndex={0}
                    >
                        <div className="row g-12">
                            <Slider
                                ref={slider => sliderRefs.current['pills-arabicsweet'] = slider}
                                {...settings}
                            >
                                {filteredProducts.arabicsweet.length > 0 ? (
                                    renderProductCards(filteredProducts.arabicsweet)
                                ) : (
                                    <div className="col-12 text-center py-5">No Arabic Sweet products found</div>
                                )}
                            </Slider>
                        </div>
                    </div>
                    <div
                        className={`tab-pane fade ${activeTab === 'pills-premiumdates' ? 'show active' : ''}`}
                        id="pills-premiumdates"
                        role="tabpanel"
                        aria-labelledby="pills-premiumdates-tab"
                        tabIndex={0}
                    >
                        <div className="row g-12">
                            <Slider
                                ref={slider => sliderRefs.current['pills-premiumdates'] = slider}
                                {...settings}
                            >
                                {filteredProducts.premiumdates.length > 0 ? (
                                    renderProductCards(filteredProducts.premiumdates)
                                ) : (
                                    <div className="col-12 text-center py-5">No Premium Dates products found</div>
                                )}
                            </Slider>
                        </div>
                    </div>
                    <div
                        className={`tab-pane fade ${activeTab === 'pills-fatburner' ? 'show active' : ''}`}
                        id="pills-fatburner"
                        role="tabpanel"
                        aria-labelledby="pills-fatburner-tab"
                        tabIndex={0}
                    >
                        <div className="row g-12">
                            <Slider
                                ref={slider => sliderRefs.current['pills-fatburner'] = slider}
                                {...settings}
                            >
                                {filteredProducts.fatburner.length > 0 ? (
                                    renderProductCards(filteredProducts.fatburner)
                                ) : (
                                    <div className="col-12 text-center py-5">No Fat Burner products found</div>
                                )}
                            </Slider>
                        </div>
                    </div>
                    <div
                        className={`tab-pane fade ${activeTab === 'pills-fishoil' ? 'show active' : ''}`}
                        id="pills-fishoil"
                        role="tabpanel"
                        aria-labelledby="pills-fishoil-tab"
                        tabIndex={0}
                    >
                        <div className="row g-12">
                            <Slider
                                ref={slider => sliderRefs.current['pills-fishoil'] = slider}
                                {...settings}
                            >
                                {filteredProducts.fishoil.length > 0 ? (
                                    renderProductCards(filteredProducts.fishoil)
                                ) : (
                                    <div className="col-12 text-center py-5">No Fish Oil products found</div>
                                )}
                            </Slider>
                        </div>
                    </div>
                    <div
                        className={`tab-pane fade ${activeTab === 'pills-minerals' ? 'show active' : ''}`}
                        id="pills-minerals"
                        role="tabpanel"
                        aria-labelledby="pills-minerals-tab"
                        tabIndex={0}
                    >
                        <div className="row g-12">
                            <Slider
                                ref={slider => sliderRefs.current['pills-minerals'] = slider}
                                {...settings}
                            >
                                {filteredProducts.minerals.length > 0 ? (
                                    renderProductCards(filteredProducts.minerals)
                                ) : (
                                    <div className="col-12 text-center py-5">No Minerals products found</div>
                                )}
                            </Slider>
                        </div>
                    </div>
                    <div
                        className={`tab-pane fade ${activeTab === 'pills-aminos' ? 'show active' : ''}`}
                        id="pills-aminos"
                        role="tabpanel"
                        aria-labelledby="pills-aminos-tab"
                        tabIndex={0}
                    >
                        <div className="row g-12">
                            <Slider
                                ref={slider => sliderRefs.current['pills-aminos'] = slider}
                                {...settings}
                            >
                                {filteredProducts.aminos.length > 0 ? (
                                    renderProductCards(filteredProducts.aminos)
                                ) : (
                                    <div className="col-12 text-center py-5">No Aminos & EAAS products found</div>
                                )}
                            </Slider>
                        </div>
                    </div>
                    <div
                        className={`tab-pane fade ${activeTab === 'pills-bcaa' ? 'show active' : ''}`}
                        id="pills-bcaa"
                        role="tabpanel"
                        aria-labelledby="pills-bcaa-tab"
                        tabIndex={0}
                    >
                        <div className="row g-12">
                            <Slider
                                ref={slider => sliderRefs.current['pills-bcaa'] = slider}
                                {...settings}
                            >
                                {filteredProducts.bcaa.length > 0 ? (
                                    renderProductCards(filteredProducts.bcaa)
                                ) : (
                                    <div className="col-12 text-center py-5">No BCAA products found</div>
                                )}
                            </Slider>
                        </div>
                    </div>
                </div>
            </div>
            <ToastContainer
                position="top-right"
                autoClose={2000}
                hideProgressBar={false}
                newestOnTop
                closeOnClick
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
            />
        </section>
    );
};

export default Vitamins;