import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { blueToast, errorToast } from './Toastify';
const HealthTitle = () => {
  const [health, setHealth] = useState('');
  const [loading, setLoading] = useState(false);

  // Fetch the current health when component mounts
  useEffect(() => {
    const fetchHealth = async () => {
      try {
        const response = await axios.get(`${process.env.REACT_APP_API_BASE_URL}/api/health`);
        setHealth(response.data.featureProductsHealth);
      } catch (error) {
        console.error('Error fetching health:', error);
      }
    };
    fetchHealth();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.put(`${process.env.REACT_APP_API_BASE_URL}/api/health`, {health });
     blueToast('Health updated successfully!');
    } catch (error) {
      console.error('Error updating health:', error);
      errorToast('Failed to update health');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="container">
        <ToastContainer/>
        <div className="row">
          <div className="col-12">
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label htmlFor="healthInput" className="form-label fw-bold">Healthy Snack Title</label>
                <input 
                  type="text" 
                  className="form-control" 
                  id="healthInput"
                  value={health}
                  onChange={(e) => setHealth(e.target.value)}
                  required
                />                                  
              </div>                     
              <button type="submit" className="btn btn-primary py-8 mt-5" disabled={loading}>
                {loading ? 'Saving...' : 'Save Changes'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HealthTitle;