import React from 'react';
import { useState } from 'react';
import './Faq.css';

// Define your components first
const Profile = () => (
    <div>
        <form>
            <div className="container">
                <div className="row">
                    <h2>My Account</h2>
                    <div className="col-6">
                        <label for="exampleInputEmail1" class="form-label label-star">First Name</label>
                        <input type="email" class="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" placeholder='Faizaan'/>
                    </div>
                    <div className="col-6">
                        <label for="exampleInputEmail1" class="form-label label-star">Last Name</label>
                        <input type="email" class="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" placeholder='Siddiqui'/>
                    </div>
                    <div className="col-6">
                        <label for="exampleInputPassword1" class="form-label label-star">Phone Number</label>
                        <input type="password" class="form-control" id="exampleInputPassword1" placeholder='+971566638811'/>
                    </div>
                    <div className="col-6">
                        <label for="exampleInputEmail1" class="form-label label-star">Email Id</label>
                        <input type="email" class="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" placeholder='hello@nexupdigital.com' />
                    </div>
                     <div className="col-6">
                        <label for="exampleInputPassword1" class="form-label">New Password</label>
                        <input type="password" class="form-control" id="exampleInputPassword1" placeholder='Type new password' />
                    </div>
                     <div className="col-6">
                        <label for="exampleInputPassword1" class="form-label">Confirm Password</label>
                        <input type="password" class="form-control" id="exampleInputPassword1" placeholder='Retype new password' />
                    </div>
                    
                </div>
            </div>

            <button type="submit" class="btn btn-primary">Save Changes</button>
        </form>
    </div>
);

const Wishlist = () => (
    <div>
        <h1>Wishlist</h1>
        <p>This is the wishlist page.</p>
    </div>
);

const NutritionPoints = () => (
    <div>
        <h1>Nutrition Points</h1>
        <p>This is the nutrition points page.</p>
    </div>
);

const MyMembership = () => (
    <div>
        <h1>My Membership</h1>
        <p>This is the my membership page.</p>
    </div>
);

const OrderHistory = () => (
    <div>
        <h1>Order History</h1>
        <p>This is your order history.</p>
    </div>
);

const Location = () => (
    <div>
        <h1>Location</h1>
        <p>This is your location page.</p>
    </div>
);

const Logout = () => (
    <div>
        <h1>Logout</h1>
        <p>Are you sure you want to logout?</p>
    </div>
);

const Account = () => {
    const [activeContent, setActiveContent] = useState('a');

    const contentComponents = {
        a: <Profile />,
        b: <Wishlist />,
        c: <NutritionPoints />,
        d: <MyMembership />,
        e: <OrderHistory />,
        f: <Location />,
        g: <Logout />
    };

    return (
        <div>
            <div className="container">
                <div className="row">
                    <div className="col-lg-4 border">
                        <ul className="list-unstyled">
                            <li>
                                <button
                                    className={`item ${activeContent === 'a' ? 'active' : ''}`}
                                    onClick={() => setActiveContent('a')}
                                >
                                    <i className='ph ph-user' />
                                    Profile
                                </button>
                            </li>
                            <li>
                                <button
                                    className={`item ${activeContent === 'b' ? 'active' : ''}`}
                                    onClick={() => setActiveContent('b')}
                                >
                                    <i className='ph ph-heart' />
                                    Wishlist
                                </button>
                            </li>
                            <li>
                                <button
                                    className={`item ${activeContent === 'c' ? 'active' : ''}`}
                                    onClick={() => setActiveContent('c')}
                                >
                                    <i className='ph ph-cardholder' />
                                    Nutrition Points
                                </button>
                            </li>
                            <li>
                                <button
                                    className={`item ${activeContent === 'd' ? 'active' : ''}`}
                                    onClick={() => setActiveContent('d')}
                                >
                                    <i className='ph ph-seal-check' />
                                    My Membership
                                </button>
                            </li>
                            <li>
                                <button
                                    className={`item ${activeContent === 'e' ? 'active' : ''}`}
                                    onClick={() => setActiveContent('e')}
                                >
                                    <i className='ph ph-shopping-cart-simple' />
                                    Order History
                                </button>
                            </li>
                            <li>
                                <button
                                    className={`item ${activeContent === 'f' ? 'active' : ''}`}
                                    onClick={() => setActiveContent('f')}
                                >
                                    <i className='ph ph-map-pin' />
                                    Location
                                </button>
                            </li>
                            <li>
                                <button
                                    className={`item ${activeContent === 'g' ? 'active' : ''}`}
                                    onClick={() => setActiveContent('g')}
                                >
                                    <i className='ph ph-sign-out' />
                                    Logout
                                </button>
                            </li>
                        </ul>
                    </div>

                    <div className="col-lg-8 border">
                        <div className="content-box">
                            {contentComponents[activeContent]}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Account;