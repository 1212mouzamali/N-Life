


import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './ShopBrandCompo.css';
import axios from 'axios';

const ShopBrandCompo = () => {
    const [brands, setBrands] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [catbannImages, setcatBannImages] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchcatBannImages = async () => {
            try {
                const response = await axios.get(`${process.env.REACT_APP_API_BASE_URL}/api/catbann`);
                const sortedImages = response.data.images.sort((a, b) => a.position - b.position);
                setcatBannImages(sortedImages);
            } catch (err) {
                console.error('Error fetching catbann images:', err);
                setError('Failed to load banner images');
            }
        };

        fetchcatBannImages();
    }, []);

    useEffect(() => {
        const fetchBrands = async () => {
            try {
                const response = await axios.get(`${process.env.REACT_APP_API_BASE_URL}/api/brand-products`);
                setBrands(response.data);
                setLoading(false);
            } catch (err) {
                console.error('Error fetching brands:', err);
                setError('Failed to load brands');
                setLoading(false);
            }
        };

        fetchBrands();
    }, []);

    const handleBrandClick = (brandName) => {
        const normalizedBrand = brandName.toLowerCase().replace(/\s+/g, '-');
        navigate(`/brand-products?brand=${encodeURIComponent(normalizedBrand)}`);
    };

    if (loading) {
        return (
            <div className="container">
                <div className="row pt-32">
                    <div className="col-12 text-center">
                        <p>Loading brands...</p>
                    </div>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="container">
                <div className="row pt-32">
                    <div className="col-12 text-center text-danger">
                        <p>{error}</p>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div>
            <div className="container">
                <div className="row pt-32">
                    <div className="col-12 ">
                        {catbannImages.length > 0 && (
                            <img
                                src={`${process.env.REACT_APP_API_BASE_URL}${catbannImages[0].imageUrl}`}
                                alt="Category banner"
                                className='brand-main-image rounded'
                            />
                        )}
                    </div>
                </div>

                <div className="row my-13">
                    {brands.map((brand, index) => (
                        <div
                            key={brand._id || index}
                            className="brand-item text-center ms-lg-8 mt-lg-13 py-13 rounded-10 col-lg-3 col-6 mx-auto mt-8"
                            onClick={() => handleBrandClick(brand.brandName)}
                            style={{ cursor: 'pointer' }}
                        >
                            {brand.images && brand.images.length > 0 ? (
                                <img
                                    src={`${process.env.REACT_APP_API_BASE_URL}${brand.images[0]}`}
                                    alt={brand.brandName}
                                    className="brand-image"
                                />
                            ) : (
                                <div className="brand-gray"></div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ShopBrandCompo;