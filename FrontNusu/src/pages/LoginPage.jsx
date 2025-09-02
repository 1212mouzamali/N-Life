


import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth0 } from "@auth0/auth0-react";
import { Link, useNavigate } from "react-router-dom";
import { Icon } from 'react-icons-kit';
import { eyeOff } from 'react-icons-kit/feather/eyeOff';
import { eye } from 'react-icons-kit/feather/eye';
import MblFooter from '../components/MblFooter';


const LoginPage = () => {
  const { loginWithRedirect } = useAuth0();
  const [loginbannImages, setloginBannImages] = useState([]);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [type, setType] = useState('password');
  const [icon, setIcon] = useState(eyeOff);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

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

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await axios.post(
        `${process.env.REACT_APP_API_BASE_URL}/api/login`,
        { email, password }
      );

      localStorage.setItem('authToken', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.data.user));
      navigate('/profile');
    } catch (err) {
      if (err.response?.status === 401) {
        setError('Invalid email or password');
      } else if (err.response?.data?.message) {
        setError(err.response.data.message);
      } else {
        setError('Login failed. Please try again.');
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
                <p className='fs-24 color-bl Popins-600'>Login</p>
                <form onSubmit={handleLogin}>
                  <div className="mb-3">
                    <input
                      placeholder='Email address'
                      type="email"
                      className="form-control my-20"
                      id="exampleInputEmail1"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                  <div className="mb-3 position-relative">

                    <input
                      placeholder='Password'
                      type={type}
                      name="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      autoComplete="current-password"
                      className="form-control "
                      id="exampleInputPassword1"
                      required
                    />
                    <span className="eye-icon" onClick={handleToggle} >
                      <Icon icon={icon} size={19} />
                    </span>
                  </div>
                  {error && <div className="alert alert-danger">{error}</div>}
                  <button
                    type="submit"
                    className="btn bg-color-blue w-100 my-20"
                    disabled={loading}
                  >
                    {loading ? 'Logging in...' : 'Login'}
                  </button>
                  <Link to={"/forgotpassword"} className="text-decoration-none color-bl fs-14">
                    Forgot Password
                  </Link>
                  <div className="d-flex align-items-center my-3">
                    <div className="flex-grow-1 border-top"></div>
                    <span className="px-3 my-20">or</span>
                    <div className="flex-grow-1 border-top"></div>
                  </div>
                  <div className="d-flex justify-content-center gap-3">
                    <button
                      type="button"
                      className="btn bg-white border d-flex align-items-center justify-content-center"
                      onClick={() => loginWithRedirect({
                        authorizationParams: {
                          connection: 'google-oauth2', // Use your actual connection name
                          prompt: 'login' // Force fresh login
                        }
                      })}
                    >
                      <img src="assets/images/logo/glogo.png" alt="" /> 
                      <span className='color-bl Popins-600 ms-5'>Google</span>
                    </button>
                    <button
                      type="button"
                      className="btn btn-primary d-flex align-items-center"

                    >
                    </button>
                  </div>
                  <p className="text-center my-20 fs-14 color-bl">Don't have an account? <Link to="/signup">Sign Up</Link></p>
                  <p className="fs-12">
                    Protected by reCAPTCHA and subject to the Rhombus <Link to="/privacy">Privacy Policy</Link> and <Link to="/terms" >Terms of Service</Link>
                  </p>
                </form>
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
                style={{ width: '100%', height: '100vh' }}
              />
            )}
          </div>
          <div className="col-12 bg-color-blue text-center py-3 text-white">
            <p>NutritionSouq.com © 2025. All Rights Reserved</p>
          </div>
        </div>
        <MblFooter/>
      </div>
    </div>
  )
}

export default LoginPage;