const express = require('express');
const router = express.Router();
const { 
  upload, 
  createComboProducts,
  deleteComboProduct,
  updateComboProduct,
  getComboProductById,
  getComboProducts
} = require('../controllers/comboProductsController');
const { protect, admin } = require('../middlewares/authMiddleware');
const { get } = require('mongoose');




router.route('/')
  .post(upload, createComboProducts)
  .get(getComboProducts);
 
router.route('/:id') 
  .get(getComboProductById) // Add this new route
  .delete(deleteComboProduct)
  .put(updateComboProduct); 

module.exports = router;