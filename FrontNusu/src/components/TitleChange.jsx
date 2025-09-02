import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { blueToast, errorToast } from './Toastify';

const TitleChange = () => {
  const [title, setTitle] = useState('');
  const [loading, setLoading] = useState(false);

  // Fetch the current title when component mounts
  useEffect(() => {
    const fetchTitle = async () => {
      try {
        const response = await axios.get(`${process.env.REACT_APP_API_BASE_URL}/api/titles`);
        setTitle(response.data.featureProductsTitle);
      } catch (error) {
        console.error('Error fetching title:', error);
      }
    };
    fetchTitle();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.put(`${process.env.REACT_APP_API_BASE_URL}/api/titles`, { title });
      blueToast('Title updated successfully!');
    } catch (error) {
      console.error('Error updating title:', error);
     errorToast('Failed to update title');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="container">
        <div className="row">
          <div className="col-12">
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label htmlFor="titleInput" className="form-label fw-bold">Feature Products Title </label>
                <input 
                  type="text" 
                  className="form-control" 
                  id="titleInput"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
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

export default TitleChange;