import React, { useRef, useState } from 'react';
import './HeaderOne.css';
import './dashboard.css';
import axios from 'axios';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { blueToast,errorToast } from './Toastify';
import ImageUploading from 'react-images-uploading';

const AddComboProduct = () => {
    const [images, setImages] = useState([]);
    const maxNumber = 10;
  

    const onChange = (imageList) => {
        setImages(imageList);
    };

    const [formData, setFormData] = useState({
        brandName: '',
        rating: '',
        reviews: '',
        productName: '',
        comboCount: '',
        productOverview: '',
        howToUse: '',
        healthNotes: '',
        specifications: '',
        category: '',
        brand: '',
        filterFlavor: '',
        goals: '',
        gender: '',
        variant: {
            size: '',
            flavor: '',
            originalPrice: '',
            discountPrice: '',
            memberPrice: '',
            quantity: ''
        }
    });

    const handleInputChange = (e) => {
        const { id, value } = e.target;
        setFormData(prev => ({ ...prev, [id]: value }));
    };

    const handleVariantChange = (e) => {
        const { id, value } = e.target;
        setFormData(prev => ({
            ...prev,
            variant: {
                ...prev.variant,
                [id]: value
            }
        }));
    };



    const handlePublish = async (e) => {
        e.preventDefault();

        try {
            // Create FormData for multipart upload
            const formDataToSend = new FormData();

            // Append images
            images.forEach(image => {
                formDataToSend.append('variantImages', image.file);
            });

            // Append other form data
            formDataToSend.append('brandName', formData.brandName);
            formDataToSend.append('rating', formData.rating);
            formDataToSend.append('reviews', formData.reviews);
            formDataToSend.append('productName', formData.productName);
            formDataToSend.append('comboCount', formData.comboCount);
            formDataToSend.append('productOverview', formData.productOverview);
            formDataToSend.append('howToUse', formData.howToUse);
            formDataToSend.append('healthNotes', formData.healthNotes);
            formDataToSend.append('specifications', formData.specifications);
            formDataToSend.append('category', formData.category);
            formDataToSend.append('brand', formData.brand);
            formDataToSend.append('filterFlavor', formData.filterFlavor);
            formDataToSend.append('goals', formData.goals);
            formDataToSend.append('gender', formData.gender);

            // Append variant data
            formDataToSend.append('size', formData.variant.size);
            formDataToSend.append('flavor', formData.variant.flavor);
            formDataToSend.append('originalPrice', formData.variant.originalPrice);
            formDataToSend.append('discountPrice', formData.variant.discountPrice);
            formDataToSend.append('memberPrice', formData.variant.memberPrice);
            formDataToSend.append('quantity', formData.variant.quantity);

       

            // Send to backend
            const response = await axios.post(`${process.env.REACT_APP_API_BASE_URL}/api/combo-products`, formDataToSend, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                    Authorization: `Bearer ${localStorage.getItem('token')}`
                }
            });

            console.log('Product published:', response.data);
           blueToast('Product published successfully!');

            // Reset form
            setFormData({
                brandName: '',
                rating: '',
                reviews: '',
                productName: '',
                comboCount: '',
                productOverview: '',
                howToUse: '',
                healthNotes: '',
                specifications: '',
                category: '',
                brand: '',
                filterFlavor: '',
                goals: '',
                gender: '',
                variant: {
                    size: '',
                    flavor: '',
                    originalPrice: '',
                    discountPrice: '',
                    memberPrice: '',
                    quantity: ''
                }
            });
            
            setImages([]);

        } catch (error) {
            console.error('Publish failed:', error);
           errorToast ('Error publishing product');
        }
    };

    return (
        <div>
            <div className="container-fluid">
                <ToastContainer/>
                <div className="row border bg-white mb-32 py-13">
                    <div className='dash-circle rounded-pill col-2 '></div>
                    <div className='col'>
                        <p className='faizan'>Faizan Ahmed</p>
                        <p className='admin'>Admin</p>
                    </div>
                </div>

                <div className="row mx-auto">
                    <p className='Inter-700 fs-24 color-bl mb-16'>Add Combo Product</p>
                    {/* Left Column - Form Fields */}
                    <div className="col-6 bg-white rounded-4 p-8">
                        <p className='Inter-700 fs-20 color-bl mt-5'>Product Details</p>
                        <form>
                            <div className="row mb-3">
                                <div className="col-md-6">
                                    <p className='Inter-700 fs-14 color-bl'>Brand Name</p>
                                    <input
                                        type="text"
                                        className="form-control"
                                        id="brandName"
                                        placeholder="Brand name here"
                                        value={formData.brandName}
                                        onChange={handleInputChange}
                                    />
                                </div>
                                <div className="col-md-3">
                                    <p className='Inter-700 fs-14 color-bl'>Star</p>
                                    <input
                                        type="text"
                                        className="form-control"
                                        id="rating"
                                        placeholder="4.7"
                                        value={formData.rating}
                                        onChange={handleInputChange}
                                    />
                                </div>
                                <div className="col-md-3">
                                    <p className='Inter-700 fs-14 color-bl '>Product rating</p>
                                    <input
                                        type="text"
                                        className="form-control"
                                        id="reviews"
                                        placeholder="1500"
                                        value={formData.reviews}
                                        onChange={handleInputChange}
                                    />
                                </div>
                            </div>

                            <div className="mb-3">
                                <label htmlFor="comboCount" className="form-label label-star Inter-700 fs-14 color-bl">How Many Combo</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    id="comboCount"
                                    placeholder="ComboCount"
                                    value={formData.comboCount}
                                    onChange={handleInputChange}
                                />
                            </div>

                            <div className="mb-3">
                                <label htmlFor="productName" className="form-label label-star Inter-700 fs-14 color-bl">Product Name</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    id="productName"
                                    placeholder="Product Name Here"
                                    value={formData.productName}
                                    onChange={handleInputChange}
                                />
                            </div>


                            <div className="accordion product-accordion mb-3" id="productAccordion">
                                <div className="accordion-item">
                                    <h2 className="accordion-header " id="headingOverview">
                                        <button className="accordion-button Inter-700 fs-14 color-bl" type="button" data-bs-toggle="collapse"
                                            data-bs-target="#collapseOverview" aria-expanded="true"
                                            aria-controls="collapseOverview">
                                            Product Overview
                                        </button>
                                    </h2>
                                    <div id="collapseOverview" className="accordion-collapse collapse show "
                                        aria-labelledby="headingOverview" data-bs-parent="#productAccordion">
                                        <div className="accordion-body">
                                            <textarea
                                                className="form-control"
                                                id="productOverview"
                                                placeholder="Product overview here"
                                                value={formData.productOverview}
                                                onChange={handleInputChange}
                                                rows="4"
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div className="accordion-item">
                                    <h2 className="accordion-header" id="headingHowToUse">
                                        <button className="accordion-button collapsed Inter-700 fs-14 color-bl" type="button"
                                            data-bs-toggle="collapse" data-bs-target="#collapseHowToUse"
                                            aria-expanded="false" aria-controls="collapseHowToUse">
                                            How to Use
                                        </button>
                                    </h2>
                                    <div id="collapseHowToUse" className="accordion-collapse collapse "
                                        aria-labelledby="headingHowToUse" data-bs-parent="#productAccordion">
                                        <div className="accordion-body">
                                            <textarea
                                                className="form-control"
                                                id="howToUse"
                                                placeholder="How to use here"
                                                value={formData.howToUse}
                                                onChange={handleInputChange}
                                                rows="4"
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div className="accordion-item">
                                    <h2 className="accordion-header" id="headingHealthNotes">
                                        <button className="accordion-button collapsed Inter-700 fs-14 color-bl" type="button"
                                            data-bs-toggle="collapse" data-bs-target="#collapseHealthNotes"
                                            aria-expanded="false" aria-controls="collapseHealthNotes">
                                            Health Notes
                                        </button>
                                    </h2>
                                    <div id="collapseHealthNotes" className="accordion-collapse collapse "
                                        aria-labelledby="headingHealthNotes" data-bs-parent="#productAccordion">
                                        <div className="accordion-body">
                                            <textarea
                                                className="form-control"
                                                id="healthNotes"
                                                placeholder="Health notes here"
                                                value={formData.healthNotes}
                                                onChange={handleInputChange}
                                                rows="4"
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div className="accordion-item">
                                    <h2 className="accordion-header" id="headingSpecifications">
                                        <button className="accordion-button collapsed Inter-700 fs-14 color-bl" type="button"
                                            data-bs-toggle="collapse" data-bs-target="#collapseSpecifications"
                                            aria-expanded="false" aria-controls="collapseSpecifications">
                                            Specifications
                                        </button>
                                    </h2>
                                    <div id="collapseSpecifications" className="accordion-collapse collapse"
                                        aria-labelledby="headingSpecifications" data-bs-parent="#productAccordion">
                                        <div className="accordion-body">
                                            <textarea
                                                className="form-control"
                                                id="specifications"
                                                placeholder="Specifications here"
                                                value={formData.specifications}
                                                onChange={handleInputChange}
                                                rows="4"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </form>
                    </div>

                    {/* Right Column - Main Editor */}
                    <div className="col-6 variant-col bg-white">

                        <p className='Inter-700 fs-24 color-bl mb-16 mt-13'>Variant 1</p>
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
                                        onImageRemoveAll,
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
                                            <div className="image-preview-container">
                                                {imageList.map((image, index) => (
                                                    <div key={index} className="image-item">
                                                        <img
                                                            src={image['data_url']}
                                                            alt=""
                                                            className="img-thumbnail"
                                                            style={{ maxWidth: '100px', maxHeight: '100px' }}
                                                        />
                                                        <div className="image-item__btn-wrapper mt-2">
                                                            <button
                                                                className="btn btn-sm btn-outline-secondary me-1"
                                                                onClick={() => onImageUpdate(index)}
                                                            >
                                                                Update
                                                            </button>
                                                            <button
                                                                className="btn btn-sm btn-outline-danger"
                                                                onClick={() => onImageRemove(index)}
                                                            >
                                                                Remove
                                                            </button>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </ImageUploading>
                            </div>
                            <form className="w-100">
                                <div className="varient-one">
                                    <div className="form-group">
                                        <label className='fs-14 Inter-400'>Product Size</label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            id="size"
                                            placeholder="2 LB"
                                            value={formData.variant.size}
                                            onChange={handleVariantChange}
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label className='fs-14 Inter-400'>Product Flavor</label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            id="flavor"
                                            placeholder="Vanilla"
                                            value={formData.variant.flavor}
                                            onChange={handleVariantChange}
                                        />
                                    </div>
                                </div>
                                <div className='variant-two'>
                                    <div className="form-group">
                                        <label className='fs-14 Inter-400'>Original price</label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            id="originalPrice"
                                            placeholder="100"
                                            value={formData.variant.originalPrice}
                                            onChange={handleVariantChange}
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label className='fs-14 Inter-400'>Discount Price</label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            id="discountPrice"
                                            placeholder="90"
                                            value={formData.variant.discountPrice}
                                            onChange={handleVariantChange}
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label className='fs-14 Inter-400'>Member Price</label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            id="memberPrice"
                                            placeholder="90"
                                            value={formData.variant.memberPrice}
                                            onChange={handleVariantChange}
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label className='fs-14 Inter-400'>Quantity</label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            id="quantity"
                                            placeholder="90"
                                            value={formData.variant.quantity}
                                            onChange={handleVariantChange}
                                        />
                                    </div>
                                </div>
                            </form>
                        </div>


                        <div className="row ms-2 ">
                            <div className="col-12 bg-white rounded-8 py-32 pe-8 mt-8">
                                <p className='Inter-700 fs-20 color-bl'>Product Filter</p>
                                <form>
                                    <div className="row mb-3 mx-auto">
                                        <div className="col-12 mt-8">
                                            <p className='Inter-700 fs-14 color-bl'>Product Category</p>
                                            <input
                                                type="text"
                                                className="form-control  mt-8"
                                                id="category"
                                                placeholder="Category name here"
                                                value={formData.category}
                                                onChange={handleInputChange}
                                            />
                                        </div>
                                        <div className="col-12  mt-8">
                                            <p className='Inter-700 fs-14 color-bl'>Product Brand</p>
                                            <input
                                                type="text"
                                                className="form-control  mt-8"
                                                id="brand"
                                                placeholder="Brand name here"
                                                value={formData.brand}
                                                onChange={handleInputChange}
                                            />
                                        </div>
                                        <div className="col-12  mt-8">
                                            <p className='Inter-700 fs-14 color-bl '>Product Flavor</p>
                                            <input
                                                type="text"
                                                className="form-control  mt-8"
                                                id="filterFlavor"
                                                placeholder="Flavor name here"
                                                value={formData.filterFlavor}
                                                onChange={handleInputChange}
                                            />
                                        </div>
                                        <div className="col-12  mt-8">
                                            <p className='Inter-700 fs-14 color-bl '>Product for (goals)</p>
                                            <input
                                                type="text"
                                                className="form-control  mt-8"
                                                id="goals"
                                                placeholder="Muscle building"
                                                value={formData.goals}
                                                onChange={handleInputChange}
                                            />
                                        </div>
                                        <div className="col-12  mt-8">
                                            <p className='Inter-700 fs-14 color-bl '>Product for (gender)</p>
                                            <input
                                                type="text"
                                                className="form-control  mt-8   "
                                                id="gender"
                                                placeholder="Both gender"
                                                value={formData.gender}
                                                onChange={handleInputChange}
                                            />
                                        </div>
                                    </div>

                                    <div className='d-flex justify-content-between  mt-8'>
                                        <button
                                            className='btn btn-primary mt-5 Inter-700 fs-14 w-50'
                                            onClick={handlePublish}
                                        >
                                            Publish Product
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>

                    </div>

                </div>

            </div>
        </div>
    )
}

export default AddComboProduct;