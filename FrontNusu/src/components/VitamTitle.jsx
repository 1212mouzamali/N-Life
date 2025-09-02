import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { blueToast, errorToast } from './Toastify';
const VitamTitle = () => {
  const [vitam, setVitam] = useState('');
  const [loading, setLoading] = useState(false);

  // Fetch the current vitam when component mounts
  useEffect(() => {
    const fetchVitam = async () => {
      try {
        const response = await axios.get(`${process.env.REACT_APP_API_BASE_URL}/api/vitam`);
        setVitam(response.data.featureProductsVitam);
      } catch (error) {
        console.error('Error fetching vitam:', error);
      }
    };
    fetchVitam();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.put(`${process.env.REACT_APP_API_BASE_URL}/api/vitam`, {vitam });
     blueToast('Vitam updated successfully!');
    } catch (error) {
      console.error('Error updating vitam:', error);
      errorToast('Failed to update vitam');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="container">
        <div className="row">
          <div className="col-12 ">
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label htmlFor="vitamInput" className="form-label fw-bold"> Vitamins & Minerals Title</label>
                <input 
                  type="text" 
                  className="form-control" 
                  id="vitamInput"
                  value={vitam}
                  onChange={(e) => setVitam(e.target.value)}
                  required
                />                                  
              </div>                     
              <button type="submit" className="btn btn-primary py-8 mt-5 " disabled={loading}>
                {loading ? 'Saving...' : 'Save Changes'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VitamTitle;