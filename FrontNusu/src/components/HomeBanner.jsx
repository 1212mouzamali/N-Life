import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Faq.css';

const HomeBanner = () => {
  const [banner2Images, setBanner2Images] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBanner2Images = async () => {
      try {
        const response = await axios.get(`${process.env.REACT_APP_API_BASE_URL}/api/banner1`);
        // Sort images by their position (0, 1, 2, 3)
        const sortedImages = response.data.images.sort((a, b) => a.position - b.position);
        setBanner2Images(sortedImages);
        setLoading(false);
      } catch (err) {
        console.error('Error fetching banner2 images:', err);
        setError('Failed to load banner images');
        setLoading(false);
      }
    };

    fetchBanner2Images();
  }, []);

  if (loading) {
    return <div>Loading banner images...</div>;
  }

  if (error) {
    return <div>{error}</div>;
  }

  return (
    <div>
      <div className="container-fluid w-fluid my-32">
        <div className="row">
          <div className="col-lg-6 rounded-10" style={{  height: '576px' }} >
            {/* Position 0 - Large image */}
            {banner2Images.find(img => img.position === 0) ? (
              <img 
                src={`${process.env.REACT_APP_API_BASE_URL}${banner2Images.find(img => img.position === 0).imageUrl}`} 
                alt="Banner 2 - Position 0"               
                className="rounded-10 w-100"
                style={{height:'100%', objectFit:'cover' }}
              />
            ) : (
              <div style={{  height: '576px', backgroundColor: '#ccc' }} className="rounded-10"></div>
            )}
          </div>
          
          <div className="col-lg-6 " style={{  height: '278px' }}>
            {/* Position 1 - Top right image */}
            {banner2Images.find(img => img.position === 1) ? (
              <img 
                src={`${process.env.REACT_APP_API_BASE_URL}${banner2Images.find(img => img.position === 1).imageUrl}`} 
                alt="Banner 2 - Position 1"                
                className="rounded-10 w-100 "
                style={{height:'100%',  objectFit:'cover'}}
              />
            ) : (
              <div style={{  height: '278px', backgroundColor: '#ccc', marginBottom: '10px' }} className="rounded-10"></div>
            )}
            
            <div className="row" >
              {/* Position 2 - Bottom right first image */}
              <div className="col-6 mt-18" style={{  height: '278px' }}>
                {banner2Images.find(img => img.position === 2) ? (
                  <img 
                    src={`${process.env.REACT_APP_API_BASE_URL}${banner2Images.find(img => img.position === 2).imageUrl}`} 
                    alt="Banner 2 - Position 2"                  
                    className="rounded-10"
                    style={{height:'100%', objectFit:'cover' }}
                  />
                ) : (
                  <div style={{  height: '278px', backgroundColor: '#ccc' }} className="rounded-10"></div>
                )}
              </div>
              
              {/* Position 3 - Bottom right second image */}
              <div className="col-6 mt-18" style={{  height: '278px' }}>
                {banner2Images.find(img => img.position === 3) ? (
                  <img 
                    src={`${process.env.REACT_APP_API_BASE_URL}${banner2Images.find(img => img.position === 3).imageUrl}`} 
                    alt="Banner 2 - Position 3"
                    style={{height:'100%',  objectFit:'cover' }}
                    className="rounded-10 w-100"
                  />
                ) : (
                  <div style={{  height: '278px', backgroundColor: '#ccc' }} className="rounded-10"></div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomeBanner;