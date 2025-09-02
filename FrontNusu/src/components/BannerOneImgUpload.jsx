


import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import ImageUploading from 'react-images-uploading';
import 'bootstrap/dist/css/bootstrap.min.css';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { blueToast,errorToast } from './Toastify';
import './HeaderOne.css';
import './dashboard.css';
import './Faq.css';

const BannerOneImgUpload = () => {
    const [banner1Images, setBanner1Images] = useState(Array(4).fill([]));
    const initialImagesRef = useRef(Array(4).fill(null));
    const [modifiedPositions, setModifiedPositions] = useState(new Set());
    const maxNumber = 1;

    // Fetch existing images on component mount
    useEffect(() => {
        const fetchExistingImages = async () => {
            try {
                const response = await axios.get(`${process.env.REACT_APP_API_BASE_URL}/api/banner1`);
                if (response.data.success) {
                    const serverImages = response.data.images || [];

                    // Initialize with server images
                    const initialImages = Array(4).fill([]);
                    serverImages.forEach(img => {
                        initialImages[img.position] = [{
                            data_url: `${process.env.REACT_APP_API_BASE_URL}${img.imageUrl}`,
                            serverPath: img.imageUrl,
                            fromServer: true
                        }];
                    });

                    setBanner1Images(initialImages);
                    initialImagesRef.current = initialImages;
                }
            } catch (error) {
                console.error('Error fetching banner1 images:', error);
            }
        };

        fetchExistingImages();
    }, []);

    const handleBanner1ImageChange = (index) => (imageList) => {
        const updated = [...banner1Images];
        updated[index] = imageList;
        setBanner1Images(updated);

        // Track modified positions
        setModifiedPositions(prev => new Set(prev).add(index));
    };

    const saveBanner1Images = async () => {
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
                const imageList = banner1Images[index];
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
                `${process.env.REACT_APP_API_BASE_URL}/api/banner1/update`,
                formData,
                { headers: { 'Content-Type': 'multipart/form-data' } }
            );

            console.log('Banner 2 images updated successfully:', response.data);
           blueToast('Changes saved successfully!');

            // Reset modified positions
            setModifiedPositions(new Set());

            // Update initial references
            const newInitials = [...initialImagesRef.current];
            banner1Images.forEach((imgList, idx) => {
                if (modifiedPositions.has(idx)) {
                    newInitials[idx] = imgList.length > 0
                        ? [{ ...imgList[0], fromServer: true }]
                        : [];
                }
            });
            initialImagesRef.current = newInitials;
        } catch (error) {
            console.error('Error updating banner1 images:', error);
            errorToast('Failed to save changes');
        }
    };

    return (
        <div className="container">
            <div className="container-fluid">
                <div className="row bg-white rounded-8 mt-18 mx-auto py-13">
                    <p className='Inter-700 fs-20 color-11 pb-5'>Banner 2</p>

                    {/* First row with two uploaders */}
                    <div className="row ">
                        <div className="col-6 ">
                            <div className="w-100" style={{ height: '588px' }}>
                                <ImageUploading
                                    value={banner1Images[0]}
                                    onChange={handleBanner1ImageChange(0)}
                                    maxNumber={maxNumber}
                                    dataURLKey="data_url"
                                    acceptType={['jpg', 'png', 'jpeg']}
                                >
                                    {({ imageList, onImageUpload, onImageUpdate, onImageRemove, isDragging, dragProps }) => (
                                        <div className=" h-100">
                                            {imageList.length === 0 ? (
                                                <button
                                                    className="h-100 w-100 d-flex align-items-center justify-content-center border rounded"

                                                    onClick={onImageUpload}
                                                    {...dragProps}
                                                >
                                                    <div className="text-center">
                                                        <div style={{ fontSize: '32px', marginBottom: '8px' }}>+</div>
                                                    </div>
                                                </button>
                                            ) : (
                                                <div className="image-item  h-100">
                                                    <img
                                                        src={imageList[0]['data_url']}
                                                        alt="Uploaded"
                                                        className=" w-100"
                                                        style={{
                                                            objectFit: 'cover',
                                                            borderRadius: '8px'
                                                        }}
                                                    />
                                                    <div className="image-item__btn-wrapper ">
                                                        <button
                                                            onClick={() => onImageUpdate(0)}
                                                            className='update'
                                                        >
                                                            Update
                                                        </button>
                                                        <button
                                                            onClick={() => onImageRemove(0)}
                                                            className='remove'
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
                        </div>

                        <div className="col-6 ">
                            <div className='w-100' style={{ height: '288px' }}>
                                <ImageUploading
                                    value={banner1Images[1]}
                                    onChange={handleBanner1ImageChange(1)}
                                    maxNumber={maxNumber}
                                    dataURLKey="data_url"
                                    acceptType={['jpg', 'png', 'jpeg']}
                                >
                                    {({ imageList, onImageUpload, onImageUpdate, onImageRemove, isDragging, dragProps }) => (
                                        <div className="border rounded h-100">
                                            {imageList.length === 0 ? (
                                                <button
                                                    className="h-100 w-100 "

                                                    onClick={onImageUpload}
                                                    {...dragProps}
                                                >
                                                    <div className="text-center">
                                                        <div style={{ fontSize: '32px', marginBottom: '8px' }}>+</div>

                                                    </div>
                                                </button>
                                            ) : (
                                                <div className="image-item  h-100">
                                                    <img
                                                        src={imageList[0]['data_url']}
                                                        alt="Uploaded"
                                                        className="h-100 w-100"
                                                        style={{
                                                            objectFit: 'cover',
                                                            borderRadius: '8px'
                                                        }}
                                                    />
                                                    <div className="image-item__btn-wrapper ">
                                                        <button
                                                            onClick={() => onImageUpdate(0)}
                                                            className='update'
                                                        >
                                                            Update
                                                        </button>
                                                        <button
                                                            onClick={() => onImageRemove(0)}
                                                            className='remove'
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

                            <div className="row">
                                <div className="col-6 mt-32 ">
                                    <div style={{ height: '288px' }}>
                                        <ImageUploading
                                            value={banner1Images[2]}
                                            onChange={handleBanner1ImageChange(2)}
                                            maxNumber={maxNumber}
                                            dataURLKey="data_url"
                                            acceptType={['jpg', 'png', 'jpeg']}
                                        >
                                            {({ imageList, onImageUpload, onImageUpdate, onImageRemove, isDragging, dragProps }) => (
                                                <div className="border rounded h-100 ">
                                                    {imageList.length === 0 ? (
                                                        <button
                                                            className="h-100 w-100 d-flex align-items-center justify-content-center"

                                                            onClick={onImageUpload}
                                                            {...dragProps}
                                                        >
                                                            <div className="text-center">
                                                                <div style={{ fontSize: '32px' }}>+</div>

                                                            </div>
                                                        </button>
                                                    ) : (
                                                        <div >
                                                            <img
                                                                src={imageList[0]['data_url']}
                                                                alt="Uploaded"
                                                                className="h-100 w-100"
                                                                style={{
                                                                    objectFit: 'cover',
                                                                    borderRadius: '8px'
                                                                }}
                                                            />
                                                            <div >
                                                                <button
                                                                    onClick={() => onImageUpdate(0)}
                                                                    className='update'
                                                                >
                                                                    Update
                                                                </button>
                                                                <button
                                                                    onClick={() => onImageRemove(0)}
                                                                    className='remove'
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
                                </div>

                                <div className="col-6 mt-32">
                                    <div style={{ height: '288px' }}>
                                        <ImageUploading
                                            value={banner1Images[3]}
                                            onChange={handleBanner1ImageChange(3)}
                                            maxNumber={maxNumber}
                                            dataURLKey="data_url"
                                            acceptType={['jpg', 'png', 'jpeg']}
                                        >
                                            {({ imageList, onImageUpload, onImageUpdate, onImageRemove, isDragging, dragProps }) => (
                                                <div className="border rounded h-100">
                                                    {imageList.length === 0 ? (
                                                        <button
                                                            className="h-100 w-100 d-flex align-items-center justify-content-center"
                                                            onClick={onImageUpload}
                                                            {...dragProps}
                                                        >
                                                            <div className="text-center">
                                                                <div style={{ fontSize: '32px', marginBottom: '8px' }}>+</div>

                                                            </div>
                                                        </button>
                                                    ) : (
                                                        <div>
                                                            <img
                                                                src={imageList[0]['data_url']}
                                                                alt="Uploaded"
                                                                className='h-100 w-100'

                                                                style={{
                                                                    objectFit: 'cover',
                                                                    borderRadius: '8px'
                                                                }}
                                                            />
                                                            <div >
                                                                <button
                                                                    onClick={() => onImageUpdate(0)}
                                                                    className='update'
                                                                >
                                                                    Update
                                                                </button>
                                                                <button
                                                                    onClick={() => onImageRemove(0)}
                                                                    className='remove'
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
                                </div>
                            </div>

                        </div>


                    </div>

                    {/* Second row with two uploaders */}


                    <div className="col-12 text-end mt-18">
                        <button
                            type="button"
                            className="btn bg-color-blue Inter-700 fs-14 w-25 rounded-0 py-9"
                            onClick={saveBanner1Images}
                        >
                            Save Changes
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default BannerOneImgUpload;