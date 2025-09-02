




import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Faq.css';
const BelowCombo = () => {
  const [banner2Images, setBanner2Images] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBanner2Images = async () => {
      try {
        const response = await axios.get(`${process.env.REACT_APP_API_BASE_URL}/api/banner2`);
        // Sort images by their position (0, 1, 2)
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
      <div className="container-fluid w-fluid my-32 px-24">
        <div className="row">
          {[0, 1, 2].map((position) => {
            const image = banner2Images.find(img => img.position === position);
            return (
              <div className="col-lg-4 mt-16 above-deal-main" key={position}>
                {image ? (
                  <img 
                    src={`${process.env.REACT_APP_API_BASE_URL}${image.imageUrl}`} 
                    alt={`Banner 2 - Position ${position}`}
                    className='w-100  rounded-10 above-deal-main'
                    style={{objectFit:'cover'}}
                    
                  />
                ) : (
                  <div className='abovedeal-gray'></div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default BelowCombo;