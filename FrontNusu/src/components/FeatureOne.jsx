


import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import "./featureone.css"

const FeatureOne = () => {
    const [categoryImages, setCategoryImages] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchCategoryImages = async () => {
            try {
                const response = await axios.get(`${process.env.REACT_APP_API_BASE_URL}/api/category-images`);
                setCategoryImages(response.data.images || []);
            } catch (error) {
                console.error('Error fetching category images:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchCategoryImages();
    }, []);

    // Function to convert category title to URL path
    const getCategoryPath = (title) => {
        // Convert to lowercase and replace spaces with hyphens
        const path = title.toLowerCase().replace(/\s+/g, '');
        
        // Special cases if any
        switch(path) {
            case 'catalog-offer':
                return '/shop'; // Default shop page
            default:
                return `/${path}`;
        }
    };

    if (loading) return <div>Loading...</div>;

    return (
        <div className="feature" id="featureSection">
            <div className="container-fluid w-fluid">
                <div className="position-relative">
                    <div className="feature-item-wrapper">
                        {Array.from({ length: 9 }).map((_, index) => {
                            const image = categoryImages.find(img => img.position === index);
                            const categoryTitle = getCategoryTitle(index);
                            const categoryPath = getCategoryPath(categoryTitle);
                            
                            return (
                                <div className="feature-item  text-center" key={`category-${index}`}>
                                    <div className=" rounded feature-bg flex-center mx-3" style={{ width: '140px', height: '140px' }}>
                                        <Link to={categoryPath} className=" flex-center ">
                                            <img                                               
                                                src={image ? `${process.env.REACT_APP_API_BASE_URL}${image.imageUrl}` : "assets/images/thumbs/feature-img.png"}
                                                alt={`Category ${index + 1}`}
                                                style={{ width: '66px', height: '100px', objectFit: 'cover' }}
                                            />
                                        </Link>
                                    </div>
                                    <div className="mt-8 text-truncate " >
                                      
                                            <Link to={categoryPath} className="fs-14 Popins-smbd color-bl">
                                                {categoryTitle}
                                            </Link>
                                    
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </div>
    );
};


const getCategoryTitle = (index) => {
    const titles = [
        "Catalog Offer",
        "Sport Nutrition",
        "Vitamins & Mineral",
        "Organic",
        "Healthy Foods",
        "Arabic Sweet",
        "Body Care",
        "Beauty Care",
        "Activewear"
    ];
    return titles[index] || "Catalog Offer";
};

export default FeatureOne;