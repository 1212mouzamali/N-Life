import React, { useState } from 'react';
import './HeaderOne.css';
import './dashboard.css';
import ImageUploading from 'react-images-uploading';
import axios from 'axios';

const AddBrand = ({ onSaveBrand }) => {
    const [images, setImages] = useState([]);
    const maxNumber = 69;
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    // Form data state
    const [formData, setFormData] = useState({
        brandName: '',
        brandId: '',
        totalProducts: '',
        totalQuantity: '',
        unitsSold: '',
        totalSales: ''
    });

    const onChange = (imageList) => {        
        setImages(imageList);
    };

    // Handle input changes
    const handleInputChange = (e) => {
        const { id, value } = e.target;
        setFormData(prev => ({ ...prev, [id]: value }));
    };

    const handleSaveBrand = async () => {
    setIsLoading(true);
    setError(null);
    
    try {
        const formDataToSend = new FormData();
        
        // Append images with the correct field name ('images' instead of 'variantImages')
        images.forEach((image, index) => {
            if (image.file) {
                formDataToSend.append('images', image.file);
            }
        });
        
        // Append other form data
        Object.keys(formData).forEach(key => {
            formDataToSend.append(key, formData[key]);
        });
        
        const response = await axios.post(`${process.env.REACT_APP_API_BASE_URL}/api/brand-products`, formDataToSend, {
            headers: {
                'Content-Type': 'multipart/form-data'
            }
        });
                    // If parent component wants to handle the save
            if (onSaveBrand) {
                onSaveBrand({
                    ...formData,
                    images: images.map(img => img.data_url),
                    id: Date.now(),
                    createdAt: new Date().toISOString()
                });
            }
            
            // Reset form
            setFormData({
                brandName: '',
                totalProducts: '',
                totalQuantity: '',
                unitsSold: '',
                totalSales: ''
            });
            setImages([]);
        // ... rest of the code remains the same ...
    } catch (err) {
       console.error('Error saving brand:', err);
            setError(err.response?.data?.message || 'Failed to save brand');
        } finally {
            setIsLoading(false);
        }
    
};

    // Delete brand (resets form)
    const handleDeleteBrand = () => {
        setFormData({
            brandName: '',
            brandId: '',
            totalProducts: '',
            totalQuantity: '',
            unitsSold: '',
            totalSales: ''
        });
        setImages([]);
    };

    return (
        <div>
            <div className="container-fluid">
                <div className="row border bg-white mb-32">
                    <div className='dash-circle rounded-pill col-2'></div>
                    <div className='col'>
                        <p className='faizan'>Faizan Ahmed</p>
                        <p className='admin'>Admin</p>
                    </div>
                </div>

                <div className="row justify-content-center ">
                    <div className="col-11">
                        <p className='fs-24 Inter-700 color-bl mb-18'>Brand Name</p>
                    </div>
                    <div className="col-11 variant-col bg-white rounded-5 shadow-lg py-52 px-13">
                        <p className='fs-14 Inter-700 color-bl'>Image</p>
                        <div className='d-flex'>
                            <div className="image-upload">
                                <ImageUploading
                                    multiple
                                    value={images}
                                    onChange={onChange}
                                    maxNumber={maxNumber}
                                    dataURLKey="data_url"
                                >
                                    {({
                                        imageList,
                                        onImageUpload,
                                        onImageUpdate,
                                        onImageRemove,
                                        isDragging,
                                        dragProps,
                                    }) => (
                                        <div className="upload__image-wrapper">
                                            <button
                                                style={isDragging ? { color: 'red' } : undefined}
                                                onClick={onImageUpload}
                                                {...dragProps}
                                            >
                                                <span className='cloud-icon py-52 px-32'>
                                                    <i className='ph ph-cloud-arrow-up color-blue fs-1' />
                                                    <p className='text-center fs-12 Inter-400'>Drop your images here or <br /> select <span className='color-blue'> click to browse</span> </p>
                                                </span>
                                            </button>
                                            &nbsp;
                                            {imageList.map((image, index) => (
                                                <div key={index} className="image-item">
                                                    <img src={image['data_url']} alt="" width="100" />
                                                    <div className="image-item__btn-wrapper">
                                                        <button onClick={() => onImageUpdate(index)} className='btn btn-primary'>Update</button>
                                                        <button onClick={() => onImageRemove(index)} className='btn btn-danger'>Remove</button>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </ImageUploading>
                            </div>
                            <form>
                                <div className="Brand-one">
                                    <div className="form-group">
                                        <label htmlFor="brandName" className='fs-14 Inter-700'>Brand Name</label>
                                        <input 
                                            type="text" 
                                            className="form-control" 
                                            id="brandName"
                                            value={formData.brandName}
                                            onChange={handleInputChange}
                                            placeholder="Enter brand name" 
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label htmlFor="brandId" className='fs-14 Inter-700'>Brand ID</label>
                                        <input 
                                            type="text" 
                                            className="form-control" 
                                            id="brandId"
                                            value={formData.brandId}
                                            onChange={handleInputChange}
                                            placeholder="BrandID" 
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label htmlFor="totalProducts" className='fs-14 Inter-700'>Total Products </label>
                                        <input 
                                            type="text" 
                                            className="form-control" 
                                            id="totalProducts"
                                            value={formData.totalProducts}
                                            onChange={handleInputChange}
                                            placeholder="Enter total products" 
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label htmlFor="totalQuantity" className='fs-14 Inter-700'>Total Quantity </label>
                                        <input 
                                            type="text" 
                                            className="form-control" 
                                            id="totalQuantity"
                                            value={formData.totalQuantity}
                                            onChange={handleInputChange}
                                            placeholder="Enter total quantity" 
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label htmlFor="unitsSold" className='fs-14 Inter-700'>Units Sold </label>
                                        <input 
                                            type="text" 
                                            className="form-control" 
                                            id="unitsSold"
                                            value={formData.unitsSold}
                                            onChange={handleInputChange}
                                            placeholder="Enter units sold" 
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label htmlFor="totalSales" className='fs-14 Inter-700'>Total Sales </label>
                                        <input 
                                            type="text" 
                                            className="form-control" 
                                            id="totalSales"
                                            value={formData.totalSales}
                                            onChange={handleInputChange}
                                            placeholder="Enter total sales" 
                                        />
                                    </div>
                                </div>                                        
                            </form>
                        </div>
                    </div>
                    <div className="col-11 mt-40">
                        <button 
                            className='brand-save rounded px-32 py-10 fs-14 Inter-700'
                            onClick={handleSaveBrand}
                            disabled={isLoading}
                        >
                            {isLoading ? 'Saving...' : 'Save Brand'}
                        </button>
                        <button 
                            className='brand-delete rounded px-32 py-8 fs-14 Inter-700 ms-13'
                            onClick={handleDeleteBrand}
                            disabled={isLoading}
                        >
                            Delete Brand
                        </button>
                    </div>
                    {error && (
                        <div className="col-11 mt-3">
                            <div className="alert alert-danger">{error}</div>
                        </div>
                    )}
                </div>
                
                <div className="row mt-32 border py-13 bg-white">
                    <p className='order-footer text-center'>Copyright © 2025 NutritionLife.com. All rights reserved.</p>
                </div>
            </div>
        </div>
    )
}

export default AddBrand;