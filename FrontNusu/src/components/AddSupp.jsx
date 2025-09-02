

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './HeaderOne.css';
import './dashboard.css';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { blueToast,errorToast } from './Toastify';
import './Faq.css';
import ImageUploading from 'react-images-uploading';

const AddSupp = () => {
  const [suppImages, setSuppImages] = useState(Array(1).fill([]));
  const [existingImage, setExistingImage] = useState(null);
  const maxNumber = 1;

  // Fetch existing image on component mount
  useEffect(() => {
    const fetchExistingImage = async () => {
      try {
        const response = await axios.get(`${process.env.REACT_APP_API_BASE_URL}/api/supp`);
        if (response.data.images && response.data.images.length > 0) {
          setExistingImage(response.data.images[0]);
        }
      } catch (error) {
        console.error('Error fetching existing image:', error);
      }
    };
    fetchExistingImage();
  }, []);

  const handleSuppImageChange = (index) => (imageList) => {
    const updated = [...suppImages];
    updated[index] = imageList;
    setSuppImages(updated);
  };

  const saveSuppImages = async () => {
    try {
      const formData = new FormData();
      
      suppImages.forEach((imageList, index) => {
        if (imageList.length > 0) {
          formData.append('suppImages', imageList[0].file);
          formData.append('suppPositions', index);
        }
      });

      if (formData.getAll('suppImages').length === 0) {
       errorToast('Please upload at least one image');
        return;
      }

      const response = await axios.post(`${process.env.REACT_APP_API_BASE_URL}/api/supp`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });

      console.log('Images uploaded successfully:', response.data);
      // Update existing image state with the new one
      if (response.data.images && response.data.images.length > 0) {
        setExistingImage(response.data.images[0]);
      }
      setSuppImages(Array(1).fill([])); // Reset uploaded images state
      blueToast('Nutrition & Supplement image saved successfully!');
    } catch (error) {
      console.error('Error uploading images:', error);
     errorToast('Failed to save supp image');
    }
  };

  return (
    <div className="container">
      <div className="container-fluid">
        <ToastContainer/>
        <div className="row bg-white rounded-8 mt-18 mx-auto py-13">
          <p className='Inter-700 fs-20 color-11 pb-5'>Nutrition & supplement</p>
          <div className='mega-img-div'>
            {Array.from({ length: 1 }).map((_, index) => (
              <div key={`supp-${index}`}>
                <ImageUploading
                  value={suppImages[index]}
                  onChange={handleSuppImageChange(index)}
                  maxNumber={maxNumber}
                  dataURLKey="data_url"
                  acceptType={['jpg', 'png', 'jpeg']}
                >
                  {({ imageList, onImageUpload, onImageUpdate, onImageRemove, isDragging, dragProps }) => (
                    <div className="upload__image-wrapper mega-wrapper">
                      {imageList.length === 0 ? (
                        existingImage ? (
                          <div className="image-item mega-item" style={{ width: '100%', height: '100%' }}>
                            <img
                              src={`${process.env.REACT_APP_API_BASE_URL}${existingImage.imageUrl}`}
                              alt="Existing Mega"
                              style={{
                                width: '100%',
                                height: '100%',
                                objectFit: 'cover',
                                aspectRatio: '1/1'
                              }}
                            />
                            <div className="image-item__btn-wrapper mt-8">
                              <button onClick={onImageUpload} className='fs-14 border rounded p-2 bg-color-blue text-white py-5 px-5'>Change</button>
                            </div>
                          </div>
                        ) : (
                          <button
                            className="mega-img"
                            style={isDragging ? { color: 'red' } : undefined}
                            onClick={onImageUpload}
                            {...dragProps}
                          >
                            +
                          </button>
                        )
                      ) : (
                        <div className="image-item mega-item" style={{ width: '100%', height: '100%' }}>
                          <img
                            src={imageList[0]['data_url']}
                            alt="New Mega"
                            style={{
                              width: '100%',
                              height: '100%',
                              objectFit: 'cover',
                              aspectRatio: '1/1'
                            }}
                          />
                          <div className="image-item__btn-wrapper mt-8">
                            <button onClick={() => onImageUpdate(0)} className='fs-14 border rounded p-2 bg-color-blue text-white'>Update</button>
                            <button onClick={() => onImageRemove(0)} className='fs-14 border rounded p-2 bg-dark text-white'>Remove</button>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </ImageUploading>
              </div>
            ))}
          </div>

          <div className="col-12 text-end mt-18">
            <button
              type="button"
              className="btn bg-color-blue Inter-700 fs-14 w-25 rounded-0 py-9"
              onClick={saveSuppImages}
              disabled={suppImages[0].length === 0}
            >
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddSupp;