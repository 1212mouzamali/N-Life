
import React, { useState, useEffect } from 'react';
import EditBlog from './EditBlog';
import axios from 'axios';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { blueToast, errorToast } from './Toastify';

const DashboardBlog = () => {
  const [blogs, setBlogs] = useState([]);
  const [showEdit, setShowEdit] = useState(false);
  const [selectedBlogId, setSelectedBlogId] = useState(null);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const response = await axios.get(`${process.env.REACT_APP_API_BASE_URL}/api/blogs`);
        setBlogs(response.data);
      } catch (err) {             
        console.error('Error fetching blogs:', err);
      }
    };
    fetchBlogs();
  }, []);

  const handleEdit = (blogId) => {
    setSelectedBlogId(blogId);
    setShowEdit(true);
  };

  const handleBackToEdit = () => {
    setShowEdit(false);
    setSelectedBlogId(null);
  };

  const handleDelete = async (blogId) => {
    try {
      if (window.confirm('Are you sure you want to delete this blog?')) {
        await axios.delete(`${process.env.REACT_APP_API_BASE_URL}/api/blogs/${blogId}`);
        setBlogs(blogs.filter(blog => blog._id !== blogId));
       blueToast('Blog deleted successfully');
      }
    } catch (err) {
      console.error('Error deleting blog:', err);
      errorToast('Failed to delete blog');
    }
  };

  if (showEdit) {
    return (
      <div>
        <button onClick={handleBackToEdit} className="btn btn-primary mb-3">
          Back to Dashboard
        </button>
        <EditBlog blogId={selectedBlogId} />
      </div>
    );
  }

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
        
        <div className="row mx-auto">
          <h3>Blog List</h3>
          <div className="col-12 rounded shadow-lg py-8">
            <form>
              <div className='container my-13'>
                <div className="row">
                  <div className="col-4">
                    <div className='position-relative'>
                      <input
                        type='text'
                        className='form-control py-8 px-20'
                        placeholder='Search here...'
                      />
                      <button
                        type='submit'
                        className='w-48 h-48 rounded-circle flex-center text-xl text-white position-absolute top-50 translate-middle-y inset-inline-end-0 me-8'
                      >
                        <i className='ph ph-magnifying-glass text-dark' />
                      </button>
                    </div>
                  </div>
                  <div className="col-2 offset-5">
                    <button 
                      className='new-page-btn fs-14 Inter-700 w-100'
                      onClick={() => {
                        setSelectedBlogId(null);
                        setShowEdit(true);
                      }}
                    >
                      {"+"} New Blog
                    </button>
                  </div>
                </div>
              </div>
            </form>
            
            <table className="table table-striped table-borderless order-by-city-table-style"
              style={{ '--bs-table-striped-bg': 'rgba(35, 119, 252, 0.1)' }}>
              <thead >
                <tr >
                  <th scope="col">ID</th>
                  <th scope="col">Title</th>
                  <th scope="col">Type</th>
                  <th scope="col">Created Date</th>
                  <th scope="col">Action</th>
                </tr>
              </thead>
              <tbody className='table-body'>
                {blogs.map(blog => (
                  <tr key={blog._id} className='rounded'>
                    <td>#{blog._id.slice(-4)}</td>
                    <td>{blog.title}</td>
                    <td>{blog.blogType}</td>
                    <td>{new Date(blog.createdAt).toLocaleDateString()}</td>
                    <td>
                      <button 
                        onClick={() => handleEdit(blog._id)}
                        className="btn btn-sm btn-primary me-2"
                      >
                        <i className='ph ph-pencil-line'></i>
                      </button>
                      <button 
                        onClick={() => handleDelete(blog._id)}
                        className="btn btn-sm btn-danger"
                      >
                        <i className="bi bi-trash3"></i>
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
  );
};

export default DashboardBlog;