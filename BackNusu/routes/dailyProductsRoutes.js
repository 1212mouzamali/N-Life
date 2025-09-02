const express = require('express');
const router = express.Router();
const { 
  upload, 
  createDailyProducts,
  getDailyProducts
} = require('../controllers/dailyProductsController');

router.route('/')
  .post(upload, createDailyProducts)
  .get(getDailyProducts);

module.exports = router;