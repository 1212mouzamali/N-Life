

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import MblFooter from '../components/MblFooter';

const AdminLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    try {
      const response = await axios.post(`${process.env.REACT_APP_API_BASE_URL}/api/admin/login`, {
        email,
        password,
        rememberMe
      });

      // Store authentication based on remember me
      if (rememberMe) {
        localStorage.setItem('adminToken', response.data.token);
        localStorage.setItem('adminEmail', email);
      } else {
        sessionStorage.setItem('adminToken', response.data.token);
        sessionStorage.setItem('adminEmail', email);
      }
      
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div style={{ background: "#F2F7FB" }}>
      <div className="container-fluid w-fluid" >
        <div className="row justify-content-center align-items-center" style={{ height: "100vh" }} >
          <div className="col-5 rounded-16" >
            <div className='text-center mb-32'>
              <Link to='/' className='link'>
                <img src='assets/images/logo/logo.png' alt='Logo' className='bg-color-blue rounded-8 p-8 w-50'/>
              </Link>
            </div>
            <div className='bg-white rounded-16 pt-32 pb-18 px-32'>
              <p className='fs-24 Popins-600 color-bl'> Login to account </p>
              <p className='fs-14 mb-18'>Enter your email & password to login</p>
              
              {error && <div className="alert alert-danger">{error}</div>}
              
              <form onSubmit={handleSubmit}>
                <div className="mb-10">
                  <label htmlFor="email" className="form-label label-star">Email address</label>
                  <input 
                    type="email" 
                    className="form-control" 
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
                <div className="mb-10">
                  <label htmlFor="password" className="form-label label-star">Password</label>
                  <input 
                    type="password" 
                    className="form-control" 
                    id="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
                <div className="mb-10 form-check">
                  <input 
                    type="checkbox" 
                    className="form-check-input" 
                    id="rememberMe"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                  />
                  <label className="form-check-label" htmlFor="rememberMe">Keep me signed in</label>
                  {/* <Link to="/adreset" className='ms-90'>Forgot Password</Link> */}
                </div>
                <button type="submit" className="btn bg-color-blue w-100">Login</button>
              </form>
            </div>
          </div>
        </div>
      </div>
      <MblFooter/>
    </div>
  )
}

export default AdminLogin;