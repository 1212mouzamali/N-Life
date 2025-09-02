import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import MblFooter from '../components/MblFooter';
import { ToastContainer } from 'react-toastify';
import { blueToast,errorToast } from '../components/Toastify';
import 'react-toastify/dist/ReactToastify.css';


const ForgotPassword = () => {
    const [loginbannImages, setloginBannImages] = useState([]);
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchloginBannImages = async () => {
            try {
                const response = await axios.get(`${process.env.REACT_APP_API_BASE_URL}/api/loginimg`);
                const sortedImages = response.data.images.sort((a, b) => a.position - b.position);
                setloginBannImages(sortedImages);
            } catch (err) {
                console.error('Error fetching loginbann images:', err);
            }
        };

        fetchloginBannImages();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");
        setMessage("");

        try {
            const response = await axios.post(
                `${process.env.REACT_APP_API_BASE_URL}/api/forgotPassword`,
                { email }
            );

            blueToast('Recovery email sent successfully!');
        } catch (err) {
            if (err.response?.status === 404) {
               errorToast('No user found with this email address.');
            } else {
               errorToast('Failed to send recovery email. Please try again.');
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <div className="container-fluid ">
                <div className="row justify-content-center align-items-center" style={{ height: "100vh" }}>
                    <div className="col-lg-6">
                        <div className="row d-flex justify-content-center align-items-center">
                            <div className="col-lg-7">
                                <p className='fs-24 color-bl Popins-600'>Forgot password?</p>
                                <p className='fs-14 mt-16' style={{color:"#5A5A5A"}}>No worries! Just enter your email and we'll send you a reset password link.</p>
                                
                             
                                
                                <form onSubmit={handleSubmit}>
                                    <div className="mb-3">
                                        <input
                                            placeholder='customer@nutritionsouq.com'
                                            type="email"
                                            className="form-control my-20"
                                            id="email"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            required
                                        />
                                    </div>

                                    <button
                                        type="submit"
                                        className="btn bg-color-blue w-100 my-20"
                                        disabled={loading}
                                    >
                                        {loading ? 'Sending...' : 'Send Recovery Email'}
                                    </button>
                                </form>
                                
                                <p className="text-center my-20 fs-14 color-bl">Just Remember? <Link to="/login">Login</Link></p>
                                
                                <div className="footer-item__logo w-75 mx-auto bg-color-blue rounded text-center py-5 px-5 my-20">
                                    <Link to="/">
                                        <img src="assets/images/logo/logo.png" alt="" />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-6 px-0 d-none d-lg-block">
                        {loginbannImages.length > 0 && (
                            <img
                                src={`${process.env.REACT_APP_API_BASE_URL}${loginbannImages[0].imageUrl}`}
                                alt="Login banner"
                                style={{ width: '100%', height: '95vh' }}
                            />
                        )}
                    </div>
                    <div className="col-12 bg-color-blue text-center py-5 text-white">
                        <p>NutritionSouq.com © 2025. All Rights Reserved</p>
                    </div>
                </div>
            </div>
            <MblFooter/>
        </div>
    )
}

export default ForgotPassword;