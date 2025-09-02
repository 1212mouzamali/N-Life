import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { blueToast } from '../Toastify';
import "./profile.css";

const ProfileProfile = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    newPassword: '',
    confirmPassword: ''
  });

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user'));
    if (user) {
      setFormData({
        firstName: user.firstName || '',
        lastName: user.lastName || '',
        email: user.email || '',
        phone: user.phone || '',
        newPassword: '',
        confirmPassword: ''
      });
    }
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Check password match
    if (formData.newPassword !== formData.confirmPassword) {
      blueToast("Passwords don't match");
      return;
    }

    try {
      const token = localStorage.getItem('authToken');

      // Check if token exists
      if (!token) {
        throw new Error("No authentication token found. Please log in again.");
      }

      const updateObj = {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        phone: formData.phone,
        ...(formData.newPassword && { password: formData.newPassword }),
      };

      const response = await fetch(
        `${process.env.REACT_APP_API_URL || 'http://localhost:3001'}/api/updateProfile`,
        {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`, // Ensure "Bearer " prefix
          },
          body: JSON.stringify(updateObj),
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Update failed');
      }

      // Success: Clear storage and redirect to login
      localStorage.removeItem('user');
      localStorage.removeItem('token');
      navigate('/login');
    } catch (error) {
      console.error('Update error:', error);
      blueToast(`Update failed: ${error.message}`);
    }
  };

  return (
    <div>
      <div className="container border rounded py-32 pe-16">
        <div className="row">
          <p className='fs-24 Popins-600 color-bl'>My Account</p>
          <div className="col-11 mt-5">
            <form className='account-form' onSubmit={handleSubmit}>
              <div className="row">
                <div className="col-lg-6">
                  <div className="mb-8">
                    <label className="form-label label-star">First Name</label>
                    <input
                      type="text"
                      className="form-control"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      placeholder='First Name'
                    />
                  </div>
                  <div className="mb-8">
                    <label className="form-label label-star">Phone Number</label>
                    <input
                      type="text"
                      className="form-control"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder='Phone Number'
                    />
                  </div>
                </div>
                <div className="col-lg-6">
                  <div className="mb-8">
                    <label className="form-label label-star">Last Name</label>
                    <input
                      type="text"
                      className="form-control"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      placeholder='Last Name'
                    />
                  </div>
                  <div className="mb-8">
                    <label className="form-label label-star">Email ID</label>
                    <input
                      type="email"
                      className="form-control"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder='Email Address'
                    />
                  </div>
                </div>
                <div className="col-lg-6">
                  <div className="mb-8">
                    <label className="form-label">New Password</label>
                    <input
                      type="password"
                      className="form-control"
                      name="newPassword"
                      value={formData.newPassword}
                      onChange={handleChange}
                      placeholder='Type new password'
                    />
                  </div>
                </div>
                <div className="col-lg-6">
                  <div className="mb-8">
                    <label className="form-label">Confirm Password</label>
                    <input
                      type="password"
                      className="form-control"
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      placeholder='Retype new password'
                    />
                  </div>
                </div>
              </div>
              <button type="submit" className="btn bg-color-blue mt-8 fs-18">
                Save Changes
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProfileProfile;