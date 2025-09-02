



import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Slider from 'react-slick';
import axios from 'axios';



const OrganicOne = () => {
    const [banner4Images, setBanner4Images] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchBanner4Images = async () => {
            try {
                const response = await axios.get(`${process.env.REACT_APP_API_BASE_URL}/api/banner4`);
                // Sort images by position if needed
                const sortedImages = response.data.images.sort((a, b) => a.position - b.position);
                setBanner4Images(sortedImages);
                setLoading(false);
            } catch (error) {
                console.error('Error fetching banner4 images:', error);
                setLoading(false);
            }
        };

        fetchBanner4Images();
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
                    slidesToShow: 6,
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
                breakpoint: 788,
                settings: {
                    slidesToShow: 2,
                },
            },
            {
                breakpoint: 574,
                settings: {
                    slidesToShow: 1,
                },
            },
        ],
    };

    if (loading) {
        return <div className="text-center py-80">Loading images...</div>;
    }

    if (banner4Images.length === 0) {
        return <div className="text-center py-80">No images found</div>;
    }

    return (
        <section className="organic-food pt-20">
            <div className="container-fluid w-fluid">
                <div className="section-heading">
                    <div className="flex-between flex-wrap gap-8">
                        <h5 className="mb-0 ms-1">Shop by Brand</h5>
                        <div className="flex-align mr-point gap-16"></div>
                    </div>
                </div>
                <div className="organic-food__slider arrow-style-two">
                    <Slider {...settings}>
                        {banner4Images.map((image, index) => (
                            <div key={index}>
                                <div className="product-card px-1 py-1 border border-gray-100 hover-border-main-600 rounded-16 position-relative">
                                    <Link
                                        to="/brand"
                                        className="product-gray flex-center"
                                    >
                                        <img 
                                            src={`${process.env.REACT_APP_API_BASE_URL}${image.imageUrl}`} 
                                            alt={`Banner 4 - ${image.position}`}
                                            style={{
                                                width: '100%',
                                                height: 'auto',
                                                maxHeight: '150px',
                                                objectFit: 'contain'
                                            }}
                                        />
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </Slider>
                </div>
            </div>
        </section>
    );
}

export default OrganicOne;