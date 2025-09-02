import React, { useState, useEffect } from 'react';
import axios from 'axios';

const WellHubMain = () => {
  const [blogs, setBlogs] = useState([]);
  const [latestBlog, setLatestBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const response = await axios.get(`${process.env.REACT_APP_API_BASE_URL}/api/blogs`);
        setBlogs(response.data);
        
        if (response.data.length > 0) {
          // Sort blogs by date (newest first) and take the first one
          const sortedByDate = response.data.sort((a, b) => 
            new Date(b.createdAt) - new Date(a.createdAt)
          );
          setLatestBlog(sortedByDate[0]);
        }
        
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
        console.error('Error fetching blogs:', err);
      }
    };

    fetchBlogs();
  }, []);

  if (loading) return <div className="text-center py-5">Loading blogs...</div>;
  if (error) return <div className="text-center py-5 text-danger">Error: {error}</div>;
  if (!latestBlog) return <div className="text-center py-5">No blogs found</div>;

  return (
    <div className="container">
      <div key={latestBlog._id} className="border rounded-3 p-4 mb-4">
        <div className="row">
          <div className="col-2">
            <span className='color-blue fs-12 popins-500 fffff rounded-pill py-2 px-12 my-3'>
              {latestBlog.blogType}
            </span>
          </div>      
        </div>
        
        <div className="row">
          <div className="col-10">
            <h2 className='Popins-600 fs-32 color-bl'>{latestBlog.title}</h2>
          </div>
        </div>
        
        <div className="row">
          <div className="col-4 d-flex">
            <span className='bg-color-blue well-logo-round w-25'>
              <img 
                src={"assets/images/logo/blog-logo.jpg"} 
                alt="Blog" 
                className='rounded-pill w-100 h-100 object-fit-cover'
              />
            </span>
            <span className='ms-8 pt-5'>
              <p className='fs-20 color-bl Popins-600'>NutritionSouq.com</p>
              <p className='fs-14 popins-500 color-bl rounded p-3 well-date-bg'>
                Posted on {new Date(latestBlog.createdAt).toLocaleDateString('en-US', {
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
        
        <div className="row mt-5 rounded">
          <img 
            src={latestBlog.mainImage || "assets/images/thumbs/product-img7.jpg"} 
            alt="Blog main" 
            className='rounded w-100'
            style={{ maxHeight: '400px', objectFit: 'cover' }}
          />
        </div>
        
        <div className="row mt-4">
          <div 
            className="blog-content" 
            dangerouslySetInnerHTML={{ __html: latestBlog.content }} 
          />
        </div>
      </div>
    </div>
  );
};

export default WellHubMain;