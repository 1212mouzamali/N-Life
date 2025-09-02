const express = require('express');
const router = express.Router();
const { 
  upload, 
  uploadDealImages, 
  getDealImages 
} = require('../controllers/dealController');

router.route('/')
  .post(upload, uploadDealImages)
  .get(getDealImages);

module.exports = router;