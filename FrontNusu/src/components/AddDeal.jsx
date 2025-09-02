

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ImageUploading from 'react-images-uploading';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { blueToast,errorToast } from './Toastify';
import './HeaderOne.css';
import './dashboard.css';
import './Faq.css';

const AddDeal = () => {
  const [dealImages, setDealImages] = useState(Array(10).fill([]));
  const [existingImages, setExistingImages] = useState([]);

  // Fetch existing images on component mount
  useEffect(() => {
    const fetchImages = async () => {
      try {
        const response = await axios.get(`${process.env.REACT_APP_API_BASE_URL}/api/deal`);
        const sortedImages = response.data.images.sort((a, b) => a.position - b.position);
        setExistingImages(sortedImages);
        
        // Pre-fill uploaders with existing images
        const initialImages = Array(10).fill([]).map((_, index) => {
          const existing = sortedImages.find(img => img.position === index);
          return existing ? [{
            data_url: `${process.env.REACT_APP_API_BASE_URL}${existing.imageUrl}`,
            isExisting: true
          }] : [];
        });
        
        setDealImages(initialImages);
      } catch (error) {
        console.error('Error fetching images:', error);
      }
    };
    
    fetchImages();
  }, []);

  const handleDealImageChange = (index) => (imageList) => {
    const updated = [...dealImages];
    updated[index] = imageList;
    setDealImages(updated);
  };

  const saveDealImages = async () => {
    try {
      const formData = new FormData();
      let hasUpdates = false;

      dealImages.forEach((imageList, index) => {
        // Only send if new image was uploaded
        if (imageList.length > 0 && !imageList[0].isExisting) {
          formData.append('dealImages', imageList[0].file);
          formData.append('dealPositions', index);
          hasUpdates = true;
        }
      });

      if (!hasUpdates) {
        errorToast('No changes to save!');
        return;
      }

      const response = await axios.post(
        `${process.env.REACT_APP_API_BASE_URL}/api/deal`, 
        formData, 
        { headers: { 'Content-Type': 'multipart/form-data' } }
      );

      // Update existing images state with new data
      const newImages = [...existingImages];
      response.data.images.forEach(img => {
        const index = newImages.findIndex(i => i.position === img.position);
        if (index !== -1) {
          newImages[index] = img;
        } else {
          newImages.push(img);
        }
      });
      
      setExistingImages(newImages);
      
      // Update UI with new images
      const updatedDealImages = [...dealImages].map((imageList, index) => {
        const newImg = newImages.find(img => img.position === index);
        if (newImg && imageList.length > 0 && !imageList[0].isExisting) {
          return [{ 
            data_url: `${process.env.REACT_APP_API_BASE_URL}${newImg.imageUrl}`,
            isExisting: true
          }];
        }
        return imageList;
      });
      
      setDealImages(updatedDealImages);
      
     blueToast('Deal images updated successfully!');
    } catch (error) {
      console.error('Error uploading images:', error);
     errorToast('Failed to save deal images');
    }
  };

  // Helper component to render image uploaders
  const ImageUploader = ({ index, width, height }) => (
    <div key={`deal-${index}`} style={{ width: `${width}px`, height: `${height}px` }}>
      <ImageUploading
        value={dealImages[index]}
        onChange={handleDealImageChange(index)}
        maxNumber={1}
        dataURLKey="data_url"
        acceptType={['jpg', 'png', 'jpeg']}
      >
        {({ imageList, onImageUpload, onImageUpdate, onImageRemove, isDragging, dragProps }) => (
          <div 
            className="upload__image-wrapper" 
            style={{ 
              width: '100%', 
              height: '100%',
              border: '1px dashed #ddd',
              borderRadius: '4px',
              overflow: 'hidden'
            }}
          >
            {imageList.length === 0 ? (
              <button
                style={isDragging ? { color: 'red' } : undefined}
                onClick={onImageUpload}
                {...dragProps}
                className="d-flex align-items-center justify-content-center w-100 h-100 bg-light"
              >
                <span className="fs-1">+</span>
              </button>
            ) : (
              <div className="position-relative w-100 h-100">
                <img
                  src={imageList[0].data_url}
                  alt=""
                  className="w-100 h-100"
                  style={{ objectFit: 'cover' }}
                />
                <div className="position-absolute bottom-0 start-0 p-2 w-100 d-flex justify-content-center gap-2">
                  <button 
                    onClick={() => onImageUpdate(0)} 
                    className='fs-14 border-0 rounded p-2 bg-primary text-white'
                  >
                    Update
                  </button>
                  <button 
                    onClick={() => onImageRemove(0)} 
                    className='fs-14 border-0 rounded p-2 bg-dark text-white'
                  >
                    Remove
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </ImageUploading>
    </div>
  );

  return (
    <div className="container-fluid">
      <ToastContainer/>
      <div className="row bg-white rounded-8 mt-18 mx-auto py-13">
        <p className='Inter-700 fs-20 color-11 pb-5'>Deal of the Week</p>
        
        {/* First Row - 4 images (368x576) */}
        <div className="d-flex justify-content-between mb-13">
          {[0, 1, 2, 3].map(index => (
            <ImageUploader 
              key={`first-${index}`}
              index={index}
              width={350}
              height={576}
            />
          ))}
        </div>
        
        {/* Second Row - 2 images (755x250) */}
        <div className="d-flex justify-content-between mb-4">
          {[4, 5].map(index => (
            <ImageUploader 
              key={`second-${index}`}
              index={index}
              width={755}
              height={250}
            />
          ))}
        </div>
        
        {/* Third Row - 3 images (496x250) */}
        <div className="d-flex justify-content-between mb-4">
          {[6, 7, 8].map(index => (
            <ImageUploader 
              key={`third-${index}`}
              index={index}
              width={496}
              height={250}
            />
          ))}
        </div>
        
        {/* Fourth Row - 1 image (1530x250) */}
        <div className="d-flex justify-content-center mb-4">
          <ImageUploader 
            key="fourth-9"
            index={9}
            width={1530}
            height={250}
          />
        </div>

        <div className="col-12 text-end mt-32">
          <button
            className="btn bg-primary Inter-700 fs-14 w-25 rounded-0 py-9"
            onClick={saveDealImages}
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  )
}

export default AddDeal;