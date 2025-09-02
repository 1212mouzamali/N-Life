



const Blog = require('../models/Blog');
const asyncHandler = require('express-async-handler');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Multer Configuration
const storage = multer.diskStorage({
  destination: function(req, file, cb) {
    const dir = path.join(__dirname, '../public/uploads/blogs');
    fs.mkdirSync(dir, { recursive: true });
    cb(null, dir);
  },
  filename: function(req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, `brand-${uniqueSuffix}${path.extname(file.originalname)}`);
  }
});

const fileFilter = (req, file, cb) => {
  const filetypes = /jpeg|jpg|png|gif|webp/;
  const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
  const mimetype = filetypes.test(file.mimetype);

  if (mimetype && extname) {
    return cb(null, true);
  } else {
    cb(new Error('Error: Images only!'), false);
  }
};

const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
  fileFilter
}).single('mainImage');

// Middleware to handle the upload process
const handleUpload = (req, res, next) => {
  upload(req, res, (err) => {
    if (err instanceof multer.MulterError) {
      return res.status(400).json({ message: err.message });
    } else if (err) {
      return res.status(400).json({ message: err.message });
    }
    next();
  });
};

// @desc    Create new blog
// @route   POST /api/blogs
const createBlog = asyncHandler(async (req, res) => {
  const { title, content, blogType } = req.body;
  
  if (!req.file) {
    res.status(400);
    throw new Error('Please upload an image');
  }

  const blog = await Blog.create({
    title,
    content,
    blogType,
    mainImage: `/uploads/blogs/${req.file.filename}`
  });

  res.status(201).json(blog);
});

// @desc    Get all blogs
// @route   GET /api/blogs
const getBlogs = asyncHandler(async (req, res) => {
  const blogs = await Blog.find().sort('-createdAt');
  res.json(blogs);
});

// @desc    Get single blog
// @route   GET /api/blogs/:id
const getBlogById = asyncHandler(async (req, res) => {
  const blog = await Blog.findById(req.params.id);

  if (!blog) {
    res.status(404);
    throw new Error('Blog not found');
  }

  res.json(blog);
});

// @desc    Delete blog
// @route   DELETE /api/blogs/:id
// const deleteBlog = asyncHandler(async (req, res) => {
//   const blog = await Blog.findById(req.params.id);

//   if (!blog) {
//     res.status(404);
//     throw new Error('Blog not found');
//   }

//   // In a real application, you would also delete the associated image file here
//   await blog.deleteOne();
//   res.json({ message: 'Blog removed' });
// });


// @desc    Delete blog
// @route   DELETE /api/blogs/:id
const deleteBlog = asyncHandler(async (req, res) => {
  const blog = await Blog.findById(req.params.id);

  if (!blog) {
    res.status(404);
    throw new Error('Blog not found');
  }

  // Get the path to the image file
  if (blog.mainImage) {
    const imagePath = path.join(__dirname, '../public', blog.mainImage);
    
    // Check if file exists and delete it
    if (fs.existsSync(imagePath)) {
      fs.unlink(imagePath, (err) => {
        if (err) {
          console.error('Error deleting image file:', err);
          // Don't fail the whole operation if image deletion fails
        }
      });
    }
  }

  await blog.deleteOne();
  res.json({ message: 'Blog removed' });
});

// @desc    Update blog
const updateBlog = asyncHandler(async (req, res) => {
  const { title, content, blogType } = req.body;
  const blog = await Blog.findById(req.params.id);

  if (!blog) {
    res.status(404);
    throw new Error('Blog not found');
  }

  const updateData = { title, content, blogType };
  
  if (req.file) {
    updateData.mainImage = `/uploads/blogs/${req.file.filename}`;
    // Add logic here to delete old image if needed
  }

  const updatedBlog = await Blog.findByIdAndUpdate(
    req.params.id,
    updateData,
    { new: true }
  );

  res.json(updatedBlog);
});

module.exports = {
  handleUpload,
  createBlog,
  getBlogs,
  getBlogById,
  deleteBlog,
  updateBlog
};