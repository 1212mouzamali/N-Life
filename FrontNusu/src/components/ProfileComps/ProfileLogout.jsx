import React from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const ProfileLogout = () => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      // Optional: Send logout request to backend (if you have token invalidation)
      await axios.post(`${process.env.REACT_APP_API_BASE_URL}/api/auth/logout`, {}, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('authToken')}`
        }
      });
    } catch (error) {
      console.error('Logout error:', error);
      // Proceed with client-side cleanup even if server logout fails
    }
    
    // Clear client-side authentication data
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
    
    // Redirect to login page
    navigate('/login');
  };

  return (
    <div>
      <div className="container border rounded-10">
        <div className="row">
          <div className="col-4 mx-auto">
            <button 
              className='btn btn-primary'
              onClick={handleLogout}
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProfileLogout;