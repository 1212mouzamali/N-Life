import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import './HeaderOne.css';
import './dashboard.css';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { blueToast,errorToast } from './Toastify';
import './Faq.css';
import ImageUploading from 'react-images-uploading';

const BannThreeUpload = () => {
    const [banner3Images, setBanner3Images] = useState(Array(3).fill([]));
    const initialImagesRef = useRef(Array(3).fill(null));
    const [modifiedPositions, setModifiedPositions] = useState(new Set());
    const maxNumber = 1;

    // Fetch existing images on component mount
    useEffect(() => {
        const fetchExistingImages = async () => {
            try {
                const response = await axios.get(`${process.env.REACT_APP_API_BASE_URL}/api/banner3`);
                if (response.data.success) {
                    const serverImages = response.data.images || [];
                    
                    // Initialize with server images
                    const initialImages = Array(3).fill([]);
                    serverImages.forEach(img => {
                        initialImages[img.position] = [{
                            data_url: `${process.env.REACT_APP_API_BASE_URL}${img.imageUrl}`,
                            serverPath: img.imageUrl,
                            fromServer: true
                        }];
                    });

                    setBanner3Images(initialImages);
                    initialImagesRef.current = initialImages;
                }
            } catch (error) {
                console.error('Error fetching banner3 images:', error);
            }
        };

        fetchExistingImages();
    }, []);

    const handleBanner3ImageChange = (index) => (imageList) => {
        const updated = [...banner3Images];
        updated[index] = imageList;
        setBanner3Images(updated);

        // Track modified positions
        setModifiedPositions(prev => new Set(prev).add(index));
    };

    const saveBanner3Images = async () => {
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
                const imageList = banner3Images[index];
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
                `${process.env.REACT_APP_API_BASE_URL}/api/banner3/update`,
                formData,
                { headers: { 'Content-Type': 'multipart/form-data' } }
            );

            console.log('Banner 2 images updated successfully:', response.data);
           blueToast('Changes saved successfully!');

            // Reset modified positions
            setModifiedPositions(new Set());

            // Update initial references
            const newInitials = [...initialImagesRef.current];
            banner3Images.forEach((imgList, idx) => {
                if (modifiedPositions.has(idx)) {
                    newInitials[idx] = imgList.length > 0
                        ? [{ ...imgList[0], fromServer: true }]
                        : [];
                }
            });
            initialImagesRef.current = newInitials;
        } catch (error) {
            console.error('Error updating banner3 images:', error);
            errorToast ('Failed to save changes');
        }
    };

    return (
        <div>
            <div className="container ">
                <div className="container-fluid">
                    <div className="row bg-white rounded-8 mt-18 mx-auto py-13">
                        <p className='Inter-700 fs-20 color-11 pb-5'>Banner 3</p>
                        <div className='banner2-img-div'>
                            {Array.from({ length: 3 }).map((_, index) => (
                                <div key={`banner2-${index}`}>
                                    <ImageUploading
                                        value={banner3Images[index]}
                                        onChange={handleBanner3ImageChange(index)}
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
                                                                aspectRatio: '1/1'
                                                            }}
                                                        />
                                                        <div className="image-item__btn-wrapper mt-8 ">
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
                                onClick={saveBanner3Images}
                            >
                                Save Changes
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default BannThreeUpload;