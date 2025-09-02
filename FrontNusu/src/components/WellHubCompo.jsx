

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import './dashboard.css';
import './HeaderOne.css';
import WellHubMain from './WellHubMain';
import WellHubPopular from './WellHubPopular';
import WellHubWellness from './WellHubWellness';
import WellHubFitness from './WellHubFitness';
import WellHubNu from './WellHubNu';
import WellHubBeauty from './WellHubBeauty';
import WellHubAq from './WellHubAq';

const WellHubCompo = () => {
    const [activeContent, setActiveContent] = useState('a');
    const [aqImages, setAqImages] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    let [grid, setGrid] = useState(false)
    let [active, setActive] = useState(false)
    let sidebarController = () => {
        setActive(!active)
    }

    useEffect(() => {
        const fetchAqImages = async () => {
            try {
                const response = await axios.get(`${process.env.REACT_APP_API_BASE_URL}/api/aq`);
                const sortedImages = response.data.images.sort((a, b) => a.position - b.position);
                setAqImages(sortedImages);
                setLoading(false);
            } catch (err) {
                console.error('Error fetching supp images:', err);
                setError('Failed to load banner images');
                setLoading(false);
            }
        };

        fetchAqImages();
    }, []);

    if (loading) {
        return <div>Loading banner images...</div>;
    }

    if (error) {
        return <div>{error}</div>;
    }

    const contentComponents = {
        a: <WellHubMain />,
        b: <WellHubPopular />,
        c: <WellHubWellness />,
        d: <WellHubFitness />,
        e: <WellHubNu />,
        f: <WellHubBeauty />,
        g: <WellHubAq />,
    };

    const menuItems = [
        { key: 'a', icon: 'ph ph-leaf', label: 'Recent' },
        { key: 'b', icon: 'ph ph-star', label: 'Most Popular' },
        { key: 'c', icon: 'ph ph-heart', label: 'Wellness' },
        { key: 'd', icon: 'ph ph-user-check', label: 'Fitness' },
        { key: 'e', icon: 'ph ph-coffee', label: 'Nutrition' },
        { key: 'f', icon: 'ph ph-eye', label: 'Beauty' },
        { key: 'g', icon: 'ph ph-users-three', label: 'Ask a Question' },
    ];

    const socialLinks = [
        { icon: 'bi bi-facebook', label: 'Facebook', url: 'https://www.facebook.com' },
        { icon: 'bi bi-instagram', label: 'Instagram', url: 'https://www.instagram.com' },
        { icon: 'bi bi-tiktok', label: 'TikTok', url: 'https://www.tiktok.com' },
        { icon: 'bi bi-snapchat', label: 'Snapchat', url: 'https://www.snapchat.com' },
        { icon: 'bi bi-linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com' },
    ];

    return (
        <div className='my-32'>
            <div className="container-fluid w-fluid ">
                <div className="row my-32">
                    {[0].map((position) => {
                        const image = aqImages.find(img => img.position === position);
                        return (
                            <div className="col-lg-12 " key={position}>
                                {image ? (
                                    <img
                                        src={`${process.env.REACT_APP_API_BASE_URL}${image.imageUrl}`}
                                        alt={`Banner 2 - Position ${position}`}
                                        className='img-fluid rounded-10'
                                        style={{ width: '100%', height: '80px' }}
                                    />
                                ) : (
                                    <div className='abovedeal-gray'></div>
                                )}
                            </div>
                        );
                    })}
                </div>
                <div className="row">
                    <div className="col-lg-3 d-none d-lg-block align-self-start">
                        <div className='well-bg rounded py-32'> 
                            <p className='Popins-600 fs-20 color-bl ps-10'>Wellness Hub</p >
                            <ul className="sidebar-menu pt-8">
                                {menuItems.slice(0, 1).map(item => (
                                    <li key={item.key}>
                                        <button
                                            className={`well-menu-item fs-16 ${activeContent === item.key ? 'active' : ''}`}
                                            onClick={() => setActiveContent(item.key)}
                                        >
                                            <i className={item.icon}></i>
                                            {item.label}
                                        </button>
                                    </li>
                                ))}

                                {menuItems.slice(1).map(item => (
                                    <li key={item.key}>
                                        <button
                                            className={`well-menu-item ${activeContent === item.key ? 'active' : ''}`}
                                            onClick={() => setActiveContent(item.key)}
                                        >
                                            <i className={`well-icon ${item.icon}`}></i>
                                            {item.label}
                                        </button>
                                    </li>
                                ))}
                            </ul></div>

                        <div className=" border rounded well-bg py-16 d-none d-lg-block mt-8">
                            <p className='Popins-600 fs-20 color-bl ps-10'>Join Our Social Channel</p >
                            <ul className="sidebar-menu pt-13">
                                {socialLinks.map((item, index) => (
                                    <li key={index}>
                                        <a
                                            href={item.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="d-block color-bl Popins-600 fs-16"
                                        >
                                            <i className={item.icon}></i>
                                            {item.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                    <div className="d-lg-none mt-44">
                        <div class="accordion footer-accordion" id="mobileMenuAccordion">
                            <div class="accordion-item">
                                <h2 class="accordion-header">
                                    <button class="footer-accordion-button bg-color-light-blue" type="button" data-bs-toggle="collapse" data-bs-target="#collapseAccount">
                                        Wellness Hub
                                        <span class="custom-toggle-icon">+</span>
                                    </button>
                                </h2>
                                <div id="collapseAccount" class="accordion-collapse collapse show">
                                    <div class="accordion-body">
                                        <ul className="sidebar-menu pt-13">
                                            {menuItems.slice(0, 1).map(item => (
                                                <li key={item.key}>
                                                    <button
                                                        className={`well-menu-item ${activeContent === item.key ? 'active' : ''}`}
                                                        onClick={() => setActiveContent(item.key)}
                                                    >
                                                        <i className={item.icon}></i>
                                                        {item.label}
                                                    </button>
                                                </li>
                                            ))}

                                            {menuItems.slice(1).map(item => (
                                                <li key={item.key}>
                                                    <button
                                                        className={`well-menu-item ${activeContent === item.key ? 'active' : ''}`}
                                                        onClick={() => setActiveContent(item.key)}
                                                    >
                                                        <i className={`well-icon ${item.icon}`}></i>
                                                        {item.label}
                                                    </button>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </div>

                            <div class="accordion-item">
                                <h2 class="accordion-header">
                                    <button class="footer-accordion-button collapsed bg-color-light-blue" type="button" data-bs-toggle="collapse" data-bs-target="#collapsePromotions">
                                        Join Our Social Channel
                                        <span class="custom-toggle-icon">+</span>
                                    </button>
                                </h2>
                                <div id="collapsePromotions" class="accordion-collapse collapse">
                                    <div class="accordion-body">
                                        <ul className="footer-menu">
                                            {socialLinks.map((item, index) => (
                                                <li key={index} className="mb-16">
                                                    <a href={item.url} target="_blank" rel="noopener noreferrer" className="text-gray-600 hover-text-main-600">
                                                        <i className={`${item.icon} me-2`}></i>
                                                        {item.label}
                                                    </a>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="col-lg-9  ">
                        <div className="content-box">
                            {contentComponents[activeContent]}
                        </div>
                    </div>


                </div>
            </div>
        </div>
    )
}

export default WellHubCompo;