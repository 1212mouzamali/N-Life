import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link, useSearchParams, useNavigate } from 'react-router-dom';
import MblFooter from '../components/MblFooter';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { blueToast } from '../components/Toastify';
import { Icon } from 'react-icons-kit';
import { eyeOff } from 'react-icons-kit/feather/eyeOff';
import { eye } from 'react-icons-kit/feather/eye';

const ForgotPassRecover = () => {
    const [loginbannImages, setloginBannImages] = useState([]);
    const [type, setType] = useState('password');
    const [icon, setIcon] = useState(eyeOff);
    const [password, setPassword] = useState("");    
    const [loading, setLoading] = useState(false);
    
    const [searchParams] = useSearchParams();
    const token = searchParams.get('token');
    const navigate = useNavigate();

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

    const handleToggle = () => {
        if (type === 'password') {
            setIcon(eye);
            setType('text')
        } else {
            setIcon(eyeOff)
            setType('password')
        }
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);     

        try {
            const response = await axios.patch(
                `${process.env.REACT_APP_API_BASE_URL}/api/resetPassword/${token}`,
                { password }
            );

            blueToast('Password updated successfully!');
            
            // Redirect to login after 2 seconds
            setTimeout(() => {
                navigate('/login');
            }, 2000);
            
        } catch (err) {
            if (err.response?.status === 400) {
                blueToast('Token is invalid or has expired.');
            } else {
               blueToast('Failed to reset password. Please try again.');
            }
        } finally {
            setLoading(false);
        }
    }

    return (
        <div>
            <div className="container-fluid ">
                <div className="row justify-content-center align-items-center" style={{ height: "100vh" }}>
                    <div className="col-lg-6">
                        <div className="row d-flex justify-content-center align-items-center">
                            <div className="col-lg-7">
                                <p className='fs-24 color-bl Popins-600'>Reset Password</p>
                                <p className='fs-14 mt-16' style={{ color: "#5A5A5A" }}>Enter your new password</p>
                                
                             
                                
                                <form onSubmit={handleSubmit}>
                                    <div className="mb-3 position-relative">
                                        <input
                                            placeholder='Type new password'
                                            type={type}
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            className="form-control my-20"
                                            id="password"
                                            required
                                            minLength="6"
                                        />
                                        <span className="position-absolute pasrecover-eyeicon" onClick={handleToggle} >
                                            <Icon icon={icon} size={19} />
                                        </span>
                                    </div>

                                    <button
                                        type="submit"
                                        className="btn bg-color-blue w-100 my-20"
                                        disabled={loading}
                                    >
                                        {loading ? 'Updating...' : 'Reset Password'}
                                    </button>
                                </form>
                                
                                <p className="text-center my-20 fs-14 color-bl">Remember your password? <Link to="/login">Login</Link></p>
                                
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
            <MblFooter />
        </div>
    )
}

export default ForgotPassRecover;