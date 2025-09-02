import React, { useState, useEffect } from 'react';
import './HeaderOne.css';
import './dashboard.css';
import ImageUploading from 'react-images-uploading';
import axios from 'axios';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { blueToast, errorToast } from './Toastify';

const DashboardCategories = ({ onSaveCategory }) => {
    const [catbannImages, setcatBannImages] = useState(Array(1).fill([]));
    const [images, setImages] = useState([]);
    const maxNumber = 69;
    const maxNumbers = 1;
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);
    const [CatProducts, setCatProducts] = useState([]);

    // Form data state
    const [formData, setFormData] = useState({
        categoryName: '',
        categoryId: '',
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

    const handleSaveCategory = async () => {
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

            const response = await axios.post(`${process.env.REACT_APP_API_BASE_URL}/api/category-products`, formDataToSend, {
                headers: {
                    'Content-Type': 'multipart/form-data'
                }
            });
            // If parent component wants to handle the save
            if (onSaveCategory) {
                onSaveCategory({
                    ...formData,
                    images: images.map(img => img.data_url),
                    id: Date.now(),
                    createdAt: new Date().toISOString()
                });
            }

            // Reset form
            setFormData({
                categoryName: '',
                totalProducts: '',
                totalQuantity: '',
                unitsSold: '',
                totalSales: ''
            });
            setImages([]);
            // ... rest of the code remains the same ...
        } catch (err) {
            console.error('Error saving  category:', err);
            setError(err.response?.data?.message || 'Failed to save  category');
        } finally {
            setIsLoading(false);
        }

    };





    const handlecatBannImageChange = (index) => (imageList) => {
        const updated = [...catbannImages];
        updated[index] = imageList;
        setcatBannImages(updated);
    };

    const savecatBannImages = async () => {
        try {
            const formData = new FormData();

            catbannImages.forEach((imageList, index) => {
                if (imageList.length > 0) {
                    formData.append('catbannImages', imageList[0].file);
                    formData.append('catbannPositions', index);
                }
            });

            if (formData.getAll('catbannImages').length === 0) {
               errorToast('Please upload at least one image');
                return;
            }

            const response = await axios.post(`${process.env.REACT_APP_API_BASE_URL}/api/catbann`, formData, {
                headers: {
                    'Content-Type': 'multipart/form-data'
                }
            });

            console.log('Images uploaded successfully:', response.data);
           blueToast('Images saved successfully!');
        } catch (error) {
            console.error('Error uploading images:', error);
            errorToast('Failed to save catbann images');
        }
    };



    const fetchCatProducts = async () => {
        try {

            const response = await axios.get(`${process.env.REACT_APP_API_BASE_URL}/api/category-products`);
            setCatProducts(response.data);

        } catch (err) {
            setError('Failed to load products');

        }
    };

    useEffect(() => {
        fetchCatProducts();
    }, []);


    const handleDeleteProduct = async (productId) => {
        if (window.confirm('Are you sure you want to delete this category?')) {
            try {
                await axios.delete(`${process.env.REACT_APP_API_BASE_URL}/api/category-products/${productId}`);
                // Refresh the list after deletion
                fetchCatProducts();
               errorToast('Category deleted successfully');
            } catch (err) {
                console.error('Error deleting category:', err);
                setError(err.response?.data?.message || 'Failed to delete category');
            }
        }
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
                <div className="row">
                    <p className='fs-24 Inter-700 color-bl mb-18'>Shop by Categories</p>
                </div>
                <div className="row justify-content-center rounded-8  py-13 my-16">
                    <p className='Inter-700 fs-20 '>Category Main image</p>
                    <div className='col-11 variant-col bg-white rounded-5 shadow-lg py-52 px-13 '>
                        
                        {Array.from({ length: 1 }).map((_, index) => (
                            <div key={`catbann-${index}`}>
                                <ImageUploading
                                    value={catbannImages[index]}
                                    onChange={handlecatBannImageChange(index)}
                                    maxNumber={maxNumbers}
                                    dataURLKey="data_url"
                                    acceptType={['jpg', 'png', 'jpeg']}
                                >
                                    {({ imageList, onImageUpload, onImageUpdate, onImageRemove, isDragging, dragProps }) => (
                                        <div className="upload__image-wrapper catbann-wrapper">
                                            {imageList.length === 0 ? (
                                                <button
                                                    className="d-flex justify-content-center"
                                                    style={isDragging ? { color: 'red' } : undefined}
                                                    onClick={onImageUpload}
                                                    {...dragProps}
                                                >
                                                    +
                                                </button>
                                            ) : (
                                                <div className="image-item catbann-item" style={{ width: '100%', height: '100%' }}>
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

                    <div className="col-11 text-end mt-18">
                        <button
                            type="button"
                            className="btn bg-color-blue Inter-700 fs-14 w-25 rounded py-9"
                            onClick={savecatBannImages}
                        >
                            Save Changes
                        </button>
                    </div>
                </div>

                <div className="row justify-content-center ">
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
                               
                                <div className="row brand-one">
                                    <div className="form-group col-4">
                                        <label htmlFor=" categoryName" className='fs-14 Inter-700'>Category Name</label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            id="categoryName"
                                            value={formData.categoryName}
                                            onChange={handleInputChange}
                                            placeholder="Enter  category name"
                                        />
                                    </div>
                                    <div className="form-group col-4">
                                        <label htmlFor="categoryId" className='fs-14 Inter-700'>Category ID</label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            id="categoryId"
                                            value={formData.categoryId}
                                            onChange={handleInputChange}
                                            placeholder="CategoryID"
                                        />
                                    </div>
                                    <div className="form-group col-4">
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
                                    <div className="form-group col-4">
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
                                    <div className="form-group col-4">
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
                                    <div className="form-group col-4">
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
                            onClick={handleSaveCategory}
                            disabled={isLoading}
                        >
                            {isLoading ? 'Saving...' : 'Save Category'}
                        </button>
                      
                    </div>
                    {error && (
                        <div className="col-11 mt-3">
                            <div className="alert alert-danger">{error}</div>
                        </div>
                    )}
                </div>

                <div className="row">
                    <div className="col-12">
                        <h4>All Categories</h4>
                        <table
                            className="table table-striped table-borderless"
                            style={{ '--bs-table-striped-bg': 'rgba(35, 119, 252, 0.1)' }}
                        >
                            <thead>
                                <tr>
                                    <th scope="col" className='text-dark'>Category Name</th>
                                    <th scope="col" className='text-dark'>Category ID</th>
                                    <th scope="col" className='text-dark'>Total Products</th>
                                    <th scope="col" className='text-dark'>Total Quantity</th>
                                    <th scope="col" className='text-dark'>Units Sold</th>
                                    <th scope="col" className='text-dark'>Total Sales</th>
                                    <th scope="col" className='text-dark'>Action</th>
                                </tr>
                            </thead>
                            <tbody className='table-body'>
                                {CatProducts.map((product, index) => (
                                    <tr key={index}>
                                        <td className="text-center py-4">{product.categoryName}</td>
                                        <td className="text-center py-4">{product.categoryId}</td>
                                        <td className="text-center py-4">{product.totalProducts}</td>
                                        <td className="text-center py-4">{product.totalQuantity}</td>
                                        <td className="text-center py-4">{product.unitsSold}</td>
                                        <td className="text-center py-4">{product.totalSales}</td>
                                        <td className="text-center py-4">
                                            <button
                                                className="btn btn-sm btn-danger"
                                                onClick={() => handleDeleteProduct(product._id)}
                                            >
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                <div className="row mt-32 border py-13 bg-white">
                    <p className='order-footer text-center'>Copyright © 2025 NutritionLife.com. All rights reserved.</p>
                </div>
            </div>
        </div>
    )
}

export default DashboardCategories;





