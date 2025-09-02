const express = require('express');
const router = express.Router();
const { 
  upload, 
  uploadAqImages, 
  getAqImages 
} = require('../controllers/aqController');

router.route('/')
  .post(upload, uploadAqImages)
  .get(getAqImages);

module.exports = router;