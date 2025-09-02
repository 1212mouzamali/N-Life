import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Slider from 'react-slick';
import axios from 'axios';
import DOMPurify from 'dompurify'; // For sanitizing HTML

const RecommendedOne = () => {
    const [CatProducts, setCatProducts] = useState([]);

    const fetchCatProducts = async () => {
        try {
            const response = await axios.get(`${process.env.REACT_APP_API_BASE_URL}/api/blogs`);
            setCatProducts(response.data);
        } catch (err) {
            alert('Failed to load products');
        }
    };

    // Function to safely truncate HTML content to 24 words
    const truncateHTML = (html, wordsLimit = 24) => {
        if (!html) return '';

        // Create a temporary element to parse HTML
        const temp = document.createElement('div');
        temp.innerHTML = html;

        // Extract text content (removes HTML tags)
        const text = temp.textContent || temp.innerText || '';
        const words = text.trim().split(/\s+/);

        // Truncate to word limit
        if (words.length > wordsLimit) {
            const truncatedText = words.slice(0, wordsLimit).join(' ') + '...';
            return DOMPurify.sanitize(truncatedText); // Sanitize before rendering
        }

        return DOMPurify.sanitize(html); // Return original if within limit
    };

    useEffect(() => {
        fetchCatProducts();
    }, []);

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

    return (
        <section className="organic-food py-20">
            <div className="container-fluid w-fluid">
                <div className="section-heading">
                    <div className="flex-between flex-wrap gap-8">
                        <h5 className="mb-0 Popins-600 lt-news-h color-bl">Latest news & receipe</h5>
                        <div className="flex-align mr-point gap-16"></div>
                    </div>
                </div>
                <div className="organic-food__slider arrow-style-two">
                    <Slider {...settings}>
                        {CatProducts.map((product) => (
                            <div key={product._id}>
                                <div className="product-card h-100 border border-gray-100 hover-border-main-600 rounded-16 position-relative transition-2">
                                    <Link
                                        to="/product-details"
                                        className="p-5 flex-center"
                                    >
                                        <img
                                            className='rounded-16'
                                            src={`${process.env.REACT_APP_API_BASE_URL}${product.mainImage}`}
                                            alt={product.title}
                                        />
                                    </Link>
                                    <div className="product-card__content p-sm-2">
                                        <span className='color-blue fs-12 popins-500 fffff rounded-pill py-2 px-12'>
                                            {product.blogType}
                                        </span>
                                        <h6 className="title text-lg fw-semibold mt-12 mb-8">
                                            <Link to="/product-details" className="color-bl fs-18 Popins-600">
                                                {product.title}
                                            </Link>
                                        </h6>
                                        <span
                                            className='Popins-400 fs-14 color-bl my-8'
                                            dangerouslySetInnerHTML={{ __html: truncateHTML(product.content) }}
                                        />
                                        <div className="flex-align gap-4 mt-8">
                                            <span className="text-main-600 text-md d-flex">
                                                <i className="ph-fill ph-storefront color-blue" />
                                            </span>
                                            <span className="popins-500 fs-12">
                                                By NutritionLife
                                            </span>
                                            <span className="text-gray-500 text-xs ms-32">
                                                {new Date(product.createdAt).toLocaleDateString('en-US', {
                                                    year: 'numeric',
                                                    month: 'long',
                                                    day: 'numeric'
                                                })}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </Slider>
                </div>
            </div>
        </section>
    );
};

export default RecommendedOne;