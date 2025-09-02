// const express = require('express');
// const router = express.Router();
// const upload = require('../middlewares/multerMiddleware');
// const {
//   createBlog,
//   getBlogs,
//   getBlogById,
//   updateBlog,
//   deleteBlog
// } = require('../controllers/blogController');

// router.route('/')
//   .post(upload.single('mainImage'), createBlog)
//   .get(getBlogs);

// router.route('/:id')
//   //.put(upload.single('mainImage'), updateBlog)
//   .get(getBlogById)
//   .delete(deleteBlog);

// module.exports = router;



const express = require('express');
const router = express.Router();
const { 
  handleUpload,
  createBlog,
  getBlogs,
  getBlogById,
  deleteBlog,
  updateBlog
} = require('../controllers/blogController');

router.route('/')
  .post(handleUpload, createBlog)
  .get(getBlogs);

router.route('/:id')
  .get(getBlogById)
  .delete(deleteBlog)
  .put(handleUpload, updateBlog);

module.exports = router;