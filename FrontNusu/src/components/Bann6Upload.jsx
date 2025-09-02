
import React, { useState } from 'react';
import axios from 'axios';
import './HeaderOne.css';
import './dashboard.css';
import './Faq.css'
import ImageUploading from 'react-images-uploading';

const Bann6Upload = () => {
     const [banner6Images, setBanner6Images] = useState(Array(6).fill([]));
      const maxNumber = 1;
    
    return (
        <div>
            <div className="container">
                <div className="row bg-white rounded-8 mt-18 mx-auto py-13">
                    <p className='Inter-700 fs-20 color-11 pb-5'>Banner 6</p>
                    {banner6Images.map((_, index) => (
                        <div className="col-2" key={`banner6-${index}`}>
                            <ImageUploading
                                value={banner6Images[index]}
                                onChange={(imageList) => {
                                    const updated = [...banner6Images];
                                    updated[index] = imageList;
                                    setBanner6Images(updated);
                                }}
                                maxNumber={maxNumber}
                                dataURLKey="data_url"
                            >
                                {({ imageList, onImageUpload, onImageUpdate, onImageRemove, isDragging, dragProps }) => (
                                    <div className="upload__image-wrapper banner2-wrapper">
                                        {imageList.length === 0 ? (
                                            <button
                                                className="banner2-img"
                                                style={isDragging ? { color: 'red' } : undefined}
                                                onClick={onImageUpload}
                                                {...dragProps}
                                            />
                                        ) : (
                                            <div className="image-item banner2-item" style={{ width: '100%', height: '100%' }}>
                                                <img
                                                    src={imageList[0]['data_url']}
                                                    alt=""
                                                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                                />
                                                <div className="image-item__btn-wrapper">
                                                    <button onClick={() => onImageUpdate(0)}>Update</button>
                                                    <button onClick={() => onImageRemove(0)}>Remove</button>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                )}
                            </ImageUploading>
                        </div>
                    ))}
                    <div className="col-11 text-end">
                        <button type="submit" className="btn bg-color-blue Inter-700 fs-14 w-25 rounded-0 py-9">Save Changes</button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Bann6Upload;