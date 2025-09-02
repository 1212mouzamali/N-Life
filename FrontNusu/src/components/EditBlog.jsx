import React, { useState, useEffect } from 'react';
import { Editor } from '@tinymce/tinymce-react';
import ImageUploading from 'react-images-uploading';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { blueToast, errorToast } from './Toastify';
import axios from 'axios';
import './HeaderOne.css';
import './dashboard.css';

const EditBlog = () => {
    const [form, setForm] = useState({
        title: '',
        content: '',
        blogType: ''
    });
    const [images, setImages] = useState([]);
    const [isEdit, setIsEdit] = useState(false);
    const [blogId, setBlogId] = useState('');

    // Check if in edit mode
    useEffect(() => {
        const path = window.location.pathname.split('/');
        if (path.includes('edit') && path.length > 2) {
            const id = path[path.length - 1];
            setIsEdit(true);
            setBlogId(id);
            fetchBlog(id);
        }
    }, []);

    const fetchBlog = async (id) => {
        try {
            const { data } = await axios.get(`${process.env.REACT_APP_API_BASE_URL}/api/blogs/${id}`);
            setForm({
                title: data.title,
                content: data.content,
                blogType: data.blogType
            });
            if (data.mainImage) {
                setImages([{ data_url: data.mainImage }]);
            }
        } catch (error) {
            console.error('Error loading blog', error);
        }
    };

    const handleChange = e => {
        setForm({ ...form, [e.target.id]: e.target.value });
    };

    const handleImageChange = (imageList) => {
        setImages(imageList);
    };

    const handleSubmit = async e => {
        e.preventDefault();
        const formData = new FormData();
        formData.append('title', form.title);
        formData.append('content', form.content);
        formData.append('blogType', form.blogType);

        // ONLY append new images (with file property)
        if (images.length > 0 && images[0].file) {
            formData.append('mainImage', images[0].file);
        }

        try {
            const url = isEdit
                ? `${process.env.REACT_APP_API_BASE_URL}/api/blogs/${blogId}`
                : `${process.env.REACT_APP_API_BASE_URL}/api/blogs`;

            const config = {
                headers: {
                    'Content-Type': 'multipart/form-data'
                }
            };

            const method = isEdit ? 'put' : 'post';
            const response = await axios({
                method,
                url,
                data: formData,
                ...config
            });

           blueToast(isEdit ? 'Blog updated!' : 'Blog published!');
            if (!isEdit) {
                setForm({ title: '', content: '', blogType: '' });
                setImages([]);
            }
        } catch (error) {
            console.error('Error saving blog:', error);
           errorToast(`Error saving blog: ${error.response?.data?.message || error.message}`);
        }
    };
    return (
        <div className="container-fluid">
            <div className="row border bg-white mb-32">
                <div className='dash-circle rounded-pill col-2'></div>
                <div className='col'>
                    <p className='faizan'>Faizan Ahmed</p>
                    <p className='admin'>Admin</p>
                </div>
            </div>

            <p>{isEdit ? 'Edit Blog' : 'Create New Blog'}</p>

            <div className="row mx-auto rounded-8 pt-13 ps-13">
                <div className="col-8 bg-white">
                    <form onSubmit={handleSubmit}>
                        <div className="mb-3">
                            <label className="form-label">Title</label>
                            <input
                                type="text"
                                className="form-control"
                                id="title"
                                value={form.title}
                                onChange={handleChange}
                                placeholder="Blog Title"
                            />
                        </div>

                        <p>Content</p>
                        <div className="mb-3">
                            <Editor
                                apiKey='eyymdtaj5n776n6nkfhidl5bmduhcvzgmwjdknbb8ru3q383'
                                value={form.content}
                                onEditorChange={content => setForm({ ...form, content })}
                                init={{ height: 400 }}
                            />
                        </div>
                    </form>
                </div>

                <div className="col-4">
                    <div className="row">
                        <div className="col-12 bg-white mb-3">
                            <button className='btn btn-primary w-100' onClick={handleSubmit}>
                                {isEdit ? 'Update Blog' : 'Publish Blog'}
                            </button>
                        </div>

                        <div className="col-12 bg-white mb-3">
                            <label className="form-label">Blog Type</label>
                            <select
                                className="form-select"
                                value={form.blogType}
                                onChange={e => setForm({ ...form, blogType: e.target.value })}
                            >
                                <option value="">Select Type</option>
                                <option value="Wellness">Wellness</option>
                                <option value="Fitness">Fitness</option>
                                <option value="Nutrition">Nutrition</option>
                                <option value="Beauty">Beauty</option>
                            </select>
                        </div>

                        <div className="col-12 bg-white">
                            <label className="form-label">Main Image</label>
                            <ImageUploading
                                value={images}
                                onChange={handleImageChange}
                                maxNumber={1}
                                dataURLKey="data_url"
                                acceptType={['jpg', 'jpeg', 'png']}
                            >
                                {({
                                    imageList,
                                    onImageUpload,
                                    onImageRemove,
                                    isDragging,
                                    dragProps,
                                }) => (
                                    <div className="upload__image-wrapper">
                                        {imageList.length === 0 && (
                                            <button
                                                className="btn btn-secondary w-100"
                                                style={isDragging ? { borderColor: 'blue' } : {}}
                                                onClick={onImageUpload}
                                                {...dragProps}
                                            >
                                                Click or Drop Image
                                            </button>
                                        )}

                                        {imageList.map((image, index) => (
                                            <div key={index} className="mt-2">
                                                <img
                                                    src={image.data_url}
                                                    alt="Preview"
                                                    className="img-fluid"
                                                    style={{ maxHeight: '200px' }}
                                                />
                                                <div className="d-flex gap-2 mt-2">
                                                    <button
                                                        type="button"
                                                        className="btn btn-sm btn-outline-secondary"
                                                        onClick={() => onImageUpload(index)}
                                                    >
                                                        Change
                                                    </button>
                                                    <button
                                                        type="button"
                                                        className="btn btn-sm btn-outline-danger"
                                                        onClick={() => onImageRemove(index)}
                                                    >
                                                        Remove
                                                    </button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </ImageUploading>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EditBlog;