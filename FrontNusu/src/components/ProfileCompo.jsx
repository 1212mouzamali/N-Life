
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import './dashboard.css';
import './HeaderOne.css';
import '../components/ProfileComps/profile.css'
import ProfileDashboard from './ProfileComps/ProfileDashboard';
import ProfileOrders from './ProfileComps/ProfileOrders';
import ProfileWhishlist from './ProfileComps/ProfileWhishlist';
import ProfileProfile from './ProfileComps/ProfileProfile';
import ProfileLogout from './ProfileComps/ProfileLogout';
import Membership from './ProfileComps/Membership';
import Location from './ProfileComps/Location';




const ProfileCompo = () => {
 const [user, setUser] = useState(null);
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
                // Sort images by their position (0, 1, 2)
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
      useEffect(() => {
    
        const userData = localStorage.getItem('user');
        if (userData) {
          try {
            setUser(JSON.parse(userData));
          } catch (e) {
            console.error('Error parsing user data', e);
          }
        }
    
      }, []);

    if (loading) {
        return <div>Loading banner images...</div>;
    }

    if (error) {
        return <div>{error}</div>;
    }

    const contentComponents = {
        a: <ProfileProfile />,
        b: <ProfileWhishlist />,
        c: <ProfileDashboard/>,
        d: <Membership />,
        e: <ProfileOrders />,
        f: <Location />,
        g: <ProfileLogout />,
    };

    const menuItems = [
        { key: 'a', icon: 'ph ph-user', label: 'Profile' },
        { key: 'b', icon: 'ph ph-heart', label: 'Wishlist' },
        { key: 'c', icon: 'ph ph-cardholder', label: 'Nutrition Points' },
        { key: 'd', icon: 'ph ph-seal-check', label: ' My Membership' },
        { key: 'e', icon: 'ph ph-shopping-cart', label: ' Order History' },
        { key: 'f', icon: 'ph ph-map-pin', label: ' Location' },   
        { key: 'g', icon: 'ph ph-sign-out', label: ' Logout' },

    ];

    return (
        <div className='my-32'>
            <div className="container">
                <div className="row my-32 ">                   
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
                <div className="row ">
                    <div className="col-3 border rounded  py-26 d-none d-lg-block align-self-start profile-bg">
                        <p className='Popins-600 fs-20 color-bl '>Hello  {user ? `${user.firstName} ${user.lastName}` : 'Guest'}</p >
                        <ul className="sidebar-menu pt-13">
                            {menuItems.slice(0, 1).map(item => (
                                <li key={item.key}>
                                    <button
                                        className={`profile-menu-item ${activeContent === item.key ? 'active' : ''}`}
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
                                        className={`profile-menu-item ${activeContent === item.key ? 'active' : ''}`}
                                        onClick={() => setActiveContent(item.key)}
                                    >
                                        <i className={`well-icon ${item.icon}`}></i>
                                        {item.label}
                                    </button>
                                </li>
                            ))}
                        </ul>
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
                                                        className={`profile-menu-item ${activeContent === item.key ? 'active' : ''}`}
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

export default ProfileCompo;