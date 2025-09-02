
// AddHome.jsx
import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import './HeaderOne.css';
import './dashboard.css';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { blueToast,errorToast } from './Toastify';
import './Faq.css'
import ImageUploading from 'react-images-uploading';
import BannerOneImgUpload from './BannerOneImgUpload';

import BannTwoUpload from './BannTwoUpload';

import BannThreeUpload from './BannThreeUpload';

import Bann4Upload from './Bann4Upload';
import Bann5Upload from './Bann5Upload';
import Bann6Upload from './Bann6Upload';



const AddHome = () => {
  const [categoryImages, setCategoryImages] = useState(Array(9).fill([]));
  const initialImagesRef = useRef(Array(9).fill(null));
  const [modifiedPositions, setModifiedPositions] = useState(new Set());
  const maxNumber = 1;

  // Fetch existing images on component mount
  useEffect(() => {
    const fetchCategoryImages = async () => {
      try {
        const response = await axios.get(`${process.env.REACT_APP_API_BASE_URL}/api/category-images`);
        const serverImages = response.data.images || [];

        // Initialize with server images
        const initialImages = Array(9).fill([]);
        serverImages.forEach(img => {
          initialImages[img.position] = [{
            data_url: `${process.env.REACT_APP_API_BASE_URL}${img.imageUrl}`,
            serverPath: img.imageUrl,
            fromServer: true
          }];
        });

        setCategoryImages(initialImages);
        initialImagesRef.current = initialImages;
      } catch (error) {
        console.error('Error fetching category images:', error);
      }
    };

    fetchCategoryImages();
  }, []);

  // Handle image changes
  const handleCategoryImageChange = (index) => (imageList) => {
    const updated = [...categoryImages];
    updated[index] = imageList;
    setCategoryImages(updated);

    // Track modified positions
    setModifiedPositions(prev => new Set(prev).add(index));
  };

  // Save only modified images
  const saveCategoryImages = async () => {
    if (modifiedPositions.size === 0) {
     errorToast('No changes to save');
      return;
    }

    try {
      const formData = new FormData();
      const removals = [];
      const positionsForFiles = [];

      // Process only modified positions
      modifiedPositions.forEach(index => {
        const imageList = categoryImages[index];
        const initialImage = initialImagesRef.current[index];

        if (imageList.length === 0) {
          // Image removed
          if (initialImage.length > 0) {
            removals.push(index);
          }
        } else if (imageList[0].file) {
          // New image uploaded
          formData.append('images', imageList[0].file);
          positionsForFiles.push(index);
        }
      });

      // Add metadata to formData
      formData.append('removals', JSON.stringify(removals));
      formData.append('positions', JSON.stringify(positionsForFiles));

      const response = await axios.post(
        `${process.env.REACT_APP_API_BASE_URL}/api/category-images/update`,
        formData,
        { headers: { 'Content-Type': 'multipart/form-data' } }
      );

      console.log('Images updated successfully:', response.data);
     blueToast('Changes saved successfully!');

      // Reset modified positions
      setModifiedPositions(new Set());

      // Update initial references
      const newInitials = [...initialImagesRef.current];
      categoryImages.forEach((imgList, idx) => {
        if (modifiedPositions.has(idx)) {
          newInitials[idx] = imgList.length > 0
            ? [{ ...imgList[0], fromServer: true }]
            : [];
        }
      });
      initialImagesRef.current = newInitials;
    } catch (error) {
      console.error('Error updating images:', error);
      errorToast('Failed to save changes');
    }
  };


  return (
    <div className="container-fluid">
      {/* Category Section starts */}
      {/* Category Section starts */}
      <ToastContainer/>
      <div className="row bg-white rounded-8 mt-18 mx-auto py-13">
        <p className='Inter-700 fs-20 color-11 pb-5'>Category</p>
        <div className='category-img-div'>
          {/* Create 9 image uploaders */}
          {Array.from({ length: 9 }).map((_, index) => (
            <div className="" key={`category-${index}`}>
              <ImageUploading
                value={categoryImages[index]}
                onChange={handleCategoryImageChange(index)}
                maxNumber={maxNumber}
                dataURLKey="data_url"
                acceptType={['jpg', 'png', 'jpeg']}
              >
                {({ imageList, onImageUpload, onImageUpdate, onImageRemove, isDragging, dragProps }) => (
                  <div className="upload__image-wrapper banner2-wrapper">
                    {imageList.length === 0 ? (
                      <button
                        className="banner2-img"
                        style={isDragging ? { color: 'red' } : undefined}
                        onClick={onImageUpload}
                        {...dragProps}
                      >
                        +
                      </button>
                    ) : (
                      <div className="image-item banner2-item" style={{ width: '100%', height: '100%' }}>
                        <img
                          src={imageList[0]['data_url']}
                          alt=""
                          style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                            aspectRatio: '1/1' // Maintain square aspect ratio
                          }}
                        />
                        <div className="image-item__btn-wrapper mt-8 ">
                          <button onClick={() => onImageUpdate(0)} className='update'>Update</button>
                          <button onClick={() => onImageRemove(0)} className='remove'>Remove</button>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </ImageUploading>
            </div>
          ))}
        </div>

        <div className="col-11 text-end">
          <button
            type="button"
            className="btn bg-color-blue Inter-700 fs-14 w-25 rounded py-9"
            onClick={saveCategoryImages}
          >
            Save Changes
          </button>
        </div>
      </div>

      {/* Category Section ends */}
      <BannerOneImgUpload />
      {/* Banner 2 Section */}
      <BannTwoUpload />
      {/* Banner 3 Section */}
      <BannThreeUpload />
      {/* Banner 4 Section */}
      <Bann4Upload />

      {/* Banner 5 Section */}
      <Bann5Upload />

      {/* Banner 6 Section */}
      <Bann6Upload />

    </div>
  );
}

export default AddHome;















































