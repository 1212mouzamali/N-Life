import React, { useState, useEffect } from 'react';
import '../components/Faq.css';
import PhoneInput from 'react-phone-number-input';
import 'react-phone-number-input/style.css';
import { Link } from "react-router-dom";
import { Icon } from 'react-icons-kit';
import { eyeOff } from 'react-icons-kit/feather/eyeOff';
import { eye } from 'react-icons-kit/feather/eye';
import LoginImg from '../newassets/LoginImg.jpg';
import axios from 'axios';
import { useNavigate } from "react-router-dom";
import MblFooter from '../components/MblFooter';

const SignUp = () => {
    const [loginbannImages, setloginBannImages] = useState([]);
    const [phone, setPhone] = useState();
    const [password, setPassword] = useState("");
    const [type, setType] = useState('password');
    const [icon, setIcon] = useState(eyeOff);
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        agreedToPrivacyPolicy: false
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const navigate = useNavigate();
    const handleToggle = () => {
        if (type === 'password') {
            setIcon(eye);
            setType('text')
        } else {
            setIcon(eyeOff)
            setType('password')
        }
    }

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const userData = {
                ...formData,
                phone,
                password
            };

            const response = await axios.post(`${process.env.REACT_APP_API_BASE_URL}/api/signup`, userData);
          console.log('Registered successfully!');
            if (response.data) {
                navigate('/login')
            }

        } catch (err) {
            setError(err.response?.data?.message || 'Signup failed. Please try again.');
            console.error('Signup error:', err);
        } finally {
            setLoading(false);
        }
    }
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


    return (
        <div>
            <div className="container-fluid">
                <div className="row justify-content-center align-items-center " style={{ height: "100vh" }}>
                    <div className="col-lg-6">
                        <div className="row d-flex justify-content-center align-items-center">
                            <div className="col-lg-7">
                                <p className='mb-3 register-h mb-13'>Register</p>
                                {error && <div className="alert alert-danger">{error}</div>}
                                <form onSubmit={handleSubmit} >
                                    <div className="row">
                                        <div className="col-6 mt-3 reg-input">
                                            <input
                                                type="text"
                                                className="form-control rounded-10"
                                                name="firstName"
                                                value={formData.firstName}
                                                onChange={handleChange}
                                                placeholder='Your first name'
                                                required
                                            />
                                        </div>
                                        <div className="col-6 mt-3 reg-input">
                                            <input
                                                type="text"
                                                className="form-control rounded-10"
                                                name="lastName"
                                                value={formData.lastName}
                                                onChange={handleChange}
                                                placeholder='Your last name'
                                                required
                                            />
                                        </div>

                                        <div className="col-lg-12 my-20 reg-input">
                                            <input
                                                type="email"
                                                className="form-control rounded-10"
                                                name="email"
                                                value={formData.email}
                                                onChange={handleChange}
                                                placeholder='Email Address'
                                                required
                                            />
                                        </div>
                                        <div className="reg-phinput">
                                            <label className='color-bl'>Phone Number</label>
                                            <PhoneInput
                                                placeholder="Enter phone number"
                                                international
                                                defaultCountry="US"
                                                value={phone}
                                                onChange={setPhone}
                                                id="phone"
                                                className="form-control rounded-10 "
                                                required
                                            />
                                        </div>
                                        <div className="mb-3 position-relative reg-input mt-20">
                                            <input
                                                type={type}
                                                name="password"
                                                placeholder="Password"
                                                value={password}
                                                onChange={(e) => setPassword(e.target.value)}
                                                autoComplete="current-password"
                                                className="form-control rounded-10 my-10"
                                                id="exampleInputPassword1"
                                                required
                                                minLength="6"
                                            />
                                            <span className="eye-icon" onClick={handleToggle} >
                                                <Icon icon={icon} size={19} />
                                            </span>
                                        </div>
                                        <div className="col-lg-12 my-10">
                                            <button type="submit" className="btn bg-color-blue w-100 py-20" disabled={loading}>
                                                {loading ? 'Creating Account...' : 'Create Account'}
                                            </button>
                                        </div>

                                        <div className="col-lg-12 d-flex justify-content-center my-13  form-check">
                                            <input
                                                type="checkbox"
                                                className="form-check-input "
                                                name="agreedToPrivacyPolicy"
                                                checked={formData.agreedToPrivacyPolicy}
                                                onChange={handleChange}
                                                id="exampleCheck1"
                                                required
                                            />
                                            <label className="form-check-label agree ms-2" htmlFor="exampleCheck1" >
                                                I agree to <Link>NutritionSouq.com</Link> <Link to="/privacy">Privacy Policy</Link>
                                            </label>
                                        </div>
                                    </div>
                                    <hr />
                                    <p className="text-center mt-3 color-bl">Already have an account? <Link to="/login" className=' Popins-600 color-blue'>Login</Link></p>
                                </form>
                                <div className="footer-item__logo w-75 mx-auto bg-color-blue rounded text-center mt-13 py-5 px-5">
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
                                style={{ width: '100%', height: '100vh' }}
                            />
                        )}
                    </div>
                    <div className="col-12 bg-color-blue text-center py-4 text-white">
                        <p>NutritionSouq.com © 2025. All Rights Reserved</p>
                    </div>
                </div>
            </div>
         <MblFooter/>   
        </div>
    )
}

export default SignUp;
