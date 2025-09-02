const express = require('express');
const router = express.Router();
const { 
  upload, 
  uploadAqtImages, 
  getAqtImages 
} = require('../controllers/aqtController');

router.route('/')
  .post(upload, uploadAqtImages)
  .get(getAqtImages);

module.exports = router;