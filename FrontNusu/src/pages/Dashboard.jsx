
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../components/dashboard.css';
import DashOrder from '../components/DashOrder';
import DashboardProducts from '../components/DashboardProducts';
import DashboardBrands from '../components/DashboardBrands';
import DashboardPages from '../components/DashboardPages';
import DashboardBlog from '../components/DashboardBlog';
import DashboardAttributes from '../components/DashboardAttributes';
import DashboardUser from '../components/DashboardUser';
import DashboardMedia from '../components/DashboardMedia';
import DashboardMain from '../components/DashboardMain';
import DashboardCategories from '../components/DashboardCategories';
import DashboardDaily from '../components/DashboardDaily';
import DashboardQuestions from '../components/DashboardQuestions';
import DashboardMessages from '../components/DashboardMessages';

const Dashboard = () => {
    const [activeContent, setActiveContent] = useState('a');

    const contentComponents = {
        a: <DashboardMain />,
        b: <DashOrder />,
        c: <DashboardProducts />,
        d: <DashboardBrands />,
        e: <DashboardCategories />,
        f: <DashboardDaily />,
        g: <DashboardPages />,
        h: <DashboardBlog />,
        i: <DashboardAttributes />,
        j: <DashboardUser />,
        k: <DashboardMedia />,
        l: <DashboardQuestions />,
        m: <DashboardMessages />
    };

    const menuItems = [
        { key: 'a', icon: 'bi bi-grid', label: 'Dashboard' },
        { key: 'b', icon: 'bi bi-file-earmark-plus', label: 'Order' },
        { key: 'c', icon: 'bi bi-cart2', label: 'Products' },
        { key: 'd', icon: 'bi bi-tags', label: 'Brands' },
        { key: 'e', icon: 'bi bi-tags', label: 'Categories' },
        { key: 'f', icon: 'bi bi-tags', label: 'DailyBestDeals' },
        { key: 'g', icon: 'ph ph-stack', label: 'Pages' },
        { key: 'h', icon: 'ph ph-newspaper', label: 'Blog' },
        { key: 'i', icon: 'bi bi-box', label: 'Subscribers' },
        { key: 'j', icon: 'bi bi-person', label: 'User' },
        { key: 'k', icon: 'ph ph-image-square', label: 'Media file' },
        { key: 'l', icon: 'ph ph-image-square', label: 'Questions' },
        { key: 'm', icon: 'ph ph-chat-circle-text', label: 'Messages' }
    ];

    return (
        <div className='bg-each-compo'>
            <div className="container-fluid">
                <div className="row">
                    <div className="col-2 border dash-bg">
                        <div className="sidebar-header">
                            <Link to="/">
                                <img src="assets/images/logo/logo.png" alt="Logo" />
                            </Link>
                        </div>

                        <ul className="sidebar-menu">
                            <li className="iso">Main Home</li>

                            {menuItems.slice(0, 1).map(item => (
                                <li key={item.key}>
                                    <button
                                        className={`menu-item ${activeContent === item.key ? 'active' : ''}`}
                                        onClick={() => setActiveContent(item.key)}
                                    >
                                        <i className={item.icon}></i>
                                        {item.label}
                                    </button>
                                </li>
                            ))}

                            <li className="iso">E-commerce</li>

                            {menuItems.slice(1).map(item => (
                                <li key={item.key}>
                                    <button
                                        className={`menu-item ${activeContent === item.key ? 'active' : ''}`}
                                        onClick={() => setActiveContent(item.key)}
                                    >
                                        <i className={item.icon}></i>
                                        {item.label}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="col-10 border px-0">
                        <div className="content-box">
                            {contentComponents[activeContent]}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;