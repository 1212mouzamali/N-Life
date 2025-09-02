import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Faq.css';
import Card from 'react-bootstrap/Card';
import { Link } from 'react-router-dom';

const CategoryCompo = () => {
    const [categories, setCategories] = useState([]);
    const [catbannImages, setcatBannImages] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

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
        const fetchCategory = async () => {
            try {
                const response = await axios.get(`${process.env.REACT_APP_API_BASE_URL}/api/category-products`);
                setCategories(response.data);
                setLoading(false);
            } catch (err) {
                console.error('Error fetching Category:', err);
                setError('Failed to load Category');
                setLoading(false);
            }
        };

        fetchCategory();
    }, []);

    if (loading) {
        return <div>Loading...</div>;
    }

    if (error) {
        return <div>{error}</div>;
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
                               className='category-main-image rounded'
                            />
                        )}
                    </div>
                </div>

                <div className="row py-32">
                    {categories.map((category, index) => (
                        <div className="col-lg-3 mb-4" key={category._id || index}>
                            <Card className='p-5'>
                                {category.images && category.images.length > 0 && (
                                    <Card.Img
                                        variant="top"
                                        className='category-gray w-100'
                                        src={`${process.env.REACT_APP_API_BASE_URL}${category.images[0]}`}
                                        alt={category.categoryName}
                                       
                                    />
                                )}
                                <Card.Body className='p-0'>
                                    <Card.Title >
                                        <p className=' Popins-600 color-bl mt-13 fs-24'>
                                            {category.categoryName}
                                        </p>
                                       
                                    </Card.Title>
                                    <Card.Text className='ps-13 mt-13'>
                                        <div className="row gap-4">
                                            <div className="col-3 border p-0 rounded text-center">
                                                {category.categoryId || 'Products'}
                                            </div>
                                            <div className="col-3 border p-0 rounded text-center">
                                                {category.totalProducts || 'Quantity'}
                                            </div>
                                            <div className="col-5 border p-0 rounded text-center">
                                                {category.totalQuantity || 'Units Sold'}
                                            </div>
                                        </div>
                                        <div className="row gap-5 mt-4">
                                            <div className="col-4 border p-0 rounded text-center">
                                                {category.unitsSold || 'Sales'}
                                            </div>
                                            <div className="col-4 border p-0 rounded text-center">
                                                {category.totalSales || 'Sales'}
                                            </div>
                                        </div>
                                    </Card.Text>
                                    <Link
                                        to={`/${category.categoryName.trim().toLowerCase().replace(/\s+/g, '-')}`}
                                        className='w-100 bg-color-blue py-8 mt-13 text-center text-white rounded  Popins-500 d-block'
                                    >
                                        Shop All
                                    </Link>
                                </Card.Body>
                            </Card>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default CategoryCompo;