


import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import './Faq.css';

const DealWeakCompo = () => {
    const [dealImages, setDealImages] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDealImages = async () => {
            try {
                const response = await axios.get(`${process.env.REACT_APP_API_BASE_URL}/api/deal`);
                const sortedImages = response.data.images.sort((a, b) => a.position - b.position);
                setDealImages(sortedImages);
                setLoading(false);
            } catch (error) {
                console.error('Error fetching deal images:', error);
                setLoading(false);
            }
        };

        fetchDealImages();
    }, []);

    // Extract image URLs in order
    const imageUrls = dealImages.map(image => image.imageUrl);

    return (
        <>
            <div className="container">
                {/* First Row - 4 images */}
                <div className="row mt-16">
                    <div className="col-6 col-lg-3 mt-lg-0 mt-16">
                        <div className='weak-gray-1'>
                            <img src={`${process.env.REACT_APP_API_BASE_URL}${imageUrls[0] || ""}`} alt="Deal 1" />
                        </div>
                    </div>
                    <div className="col-6 col-lg-3 mt-lg-0 mt-16">
                        <div className='weak-gray-1'>
                            <img src={`${process.env.REACT_APP_API_BASE_URL}${imageUrls[1] || ""}`} alt="Deal 2" />
                        </div>
                    </div>
                    <div className="col-6 col-lg-3 mt-lg-0 mt-16">
                        <div className='weak-gray-1'>
                            <img src={`${process.env.REACT_APP_API_BASE_URL}${imageUrls[2] || ""}`}alt="Deal 3" />
                        </div>
                    </div>
                    <div className="col-6 col-lg-3 mt-lg-0 mt-16">
                        <div className='weak-gray-1'>
                            <img src={`${process.env.REACT_APP_API_BASE_URL}${imageUrls[3] || ""}`} alt="Deal 4" />
                        </div>
                    </div>
                </div>
                
                {/* Second Row - 2 images */}
                <div className="row mt-16">
                    <div className="col-lg-6 mt-lg-0 mt-16">
                        <div className='weak-gray-2'>
                            <img src={`${process.env.REACT_APP_API_BASE_URL}${imageUrls[4] || ""}`} alt="Deal 5" />
                        </div>
                    </div>
                    <div className="col-lg-6 mt-lg-0 mt-16">
                        <div className='weak-gray-2'>
                            <img src={`${process.env.REACT_APP_API_BASE_URL}${imageUrls[5] || ""}`} alt="Deal 6" />
                        </div>
                    </div>
                </div>
                
                {/* Third Row - 3 images */}
                <div className="row mt-16">
                    <div className="col-lg-4">
                        <div className='weak-gray-2'>
                            <img src={`${process.env.REACT_APP_API_BASE_URL}${imageUrls[6] || ""}`} alt="Deal 7" />
                        </div>
                    </div>
                    <div className="col-lg-4 mt-lg-0 mt-16">
                        <div className='weak-gray-2'>
                            <img src={`${process.env.REACT_APP_API_BASE_URL}${imageUrls[7] || ""}`} alt="Deal 8" />
                        </div>
                    </div>
                    <div className="col-lg-4 mt-lg-0 mt-16">
                        <div className='weak-gray-2'>
                            <img src={`${process.env.REACT_APP_API_BASE_URL}${imageUrls[8] || ""}`} alt="Deal 9" />
                        </div>
                    </div>
                </div>
                
                {/* Fourth Row - 1 full width image */}
                <div className="row my-16">
                    <div className="col-12 mt-lg-16 mt-0">
                        <div className='weak-gray-2'>
                            <img src={`${process.env.REACT_APP_API_BASE_URL}${imageUrls[9] || ""}`} alt="Deal 10" />
                        </div>
                    </div>                
                </div>
            </div>
        </>
    )
}

export default DealWeakCompo;