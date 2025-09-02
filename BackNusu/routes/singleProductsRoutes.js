


const express = require('express');
const router = express.Router();
const {
  upload,
  createsingleProducts,
  updateSingleProduct,
  
  deleteSingleProduct,
  getsingleProducts,
  getSingleProductById // Add this new controller function
} = require('../controllers/singleProductsController');
const { protect, admin } = require('../middlewares/authMiddleware');

router.route('/')
  .post(upload, createsingleProducts)
  .get(getsingleProducts);

router.route('/:id')
  .get(getSingleProductById) // Add this new route
  .delete(deleteSingleProduct)
   .put(updateSingleProduct);

module.exports = router;