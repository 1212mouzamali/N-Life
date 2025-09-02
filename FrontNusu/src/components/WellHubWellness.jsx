


import React, { useState, useEffect } from 'react';
import axios from 'axios';

const WellHubWellness = () => {
  const [blogs, setBlogs] = useState([]);
  const [filteredBlogs, setFilteredBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const type = "Wellness";

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const response = await axios.get(`${process.env.REACT_APP_API_BASE_URL}/api/blogs`);
        setBlogs(response.data);
        
        // Filter blogs where blogType matches type (case insensitive and trimmed)
        const filtered = response.data.filter(blog => {
          const blogTypeNormalized = blog.blogType?.toLowerCase().trim().replace(/\s+/g, '');
          const typeNormalized = type.toLowerCase().trim().replace(/\s+/g, '');
          return blogTypeNormalized === typeNormalized;
        });
        
        setFilteredBlogs(filtered);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
        console.error('Error fetching blogs:', err);
      }
    };

    fetchBlogs();
  }, [type]);

  if (loading) return <div className="text-center py-5">Loading blogs...</div>;
  if (error) return <div className="text-center py-5 text-danger">Error: {error}</div>;
  if (filteredBlogs.length === 0) return <div className="text-center py-5">No blogs found for {type}</div>;

  return (
    <div className="container">
      {filteredBlogs.map(blog => (
        <div key={blog._id} className="border rounded-3  mb-4">
          <div className="row">
            <div className="col-lg-2 ms-12 pt-10">
              <span className='color-blue fs-12 popins-500 fffff rounded-pill py-2 px-12 my-3'>
                {blog.blogType}
              </span>
            </div>      
          </div>
          
          <div className="row ms-6 pt-10">
            <div className="col-lg-10">
              <h2 className='Popins-600 fs-32 color-bl'>{blog.title}</h2>
            </div>
          </div>
          
          <div className="row">
            <div className="col-lg-4 d-flex ms-8">
              <span className='bg-color-blue well-logo-round rounded-pill '>
                <img 
                  src={"assets/images/logo/blog-logo.jpg"} 
                  alt="Blog" 
                  className='rounded-pill '
                />
              </span>
              <span className='ms-8 pt-5'>
                <p className='fs-20 color-bl Popins-600'>NutritionSouq.com</p>
                <p className='fs-14 popins-500 color-bl rounded p-3 well-date-bg'>
                  Posted on {new Date(blog.createdAt).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </p>
              </span>
              <span className='d-flex justify-content-center align-items-center ms-8'>
                <i className='ph ph-seal-check color-blue fs-20'></i>
              </span>
            </div>
          </div>
          
          <div className="row mt-5 rounded ms-8">
            <img 
              src={blog.mainImage || "assets/images/thumbs/product-img7.jpg"} 
              alt="Blog main" 
              className='rounded w-100'
              style={{ maxHeight: '400px', objectFit: 'cover' }}
            />
          </div>
          
          <div className="row py-8 px-8" >
            <div 
              className="blog-content" 
              dangerouslySetInnerHTML={{ __html: blog.content }} 
            />
          </div>
        </div>
      ))}
    </div>
  );
};

export default WellHubWellness;