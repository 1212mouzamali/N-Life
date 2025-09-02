const express = require('express');
const router = express.Router();
const { 
  upload, 
  createBrandProducts,
  getBrandProducts
} = require('../controllers/brandProductsController');

router.route('/')
  .post(upload, createBrandProducts)
  .get(getBrandProducts);

module.exports = router;