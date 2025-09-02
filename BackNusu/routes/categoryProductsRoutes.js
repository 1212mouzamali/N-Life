// const express = require('express');
// const router = express.Router();
// const { 
//   upload, 
//   createCategoryProducts,
//   getCategoryProducts
// } = require('../controllers/categoryProductsController');

// router.route('/')
//   .post(upload, createCategoryProducts)
//   .get(getCategoryProducts);

// module.exports = router;



const express = require('express');
const router = express.Router();
const { 
  upload, 
  createCategoryProducts,
  getCategoryProducts,
  deleteCategoryProduct // You'll need to add this to your controller
} = require('../controllers/categoryProductsController');

router.route('/')
  .post(upload, createCategoryProducts)
  .get(getCategoryProducts);

// Add delete route
router.route('/:id')
  .delete(deleteCategoryProduct);

module.exports = router;