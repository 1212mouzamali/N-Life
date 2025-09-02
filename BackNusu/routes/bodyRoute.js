const express = require('express');
const router = express.Router();
const { 
  upload, 
  uploadBodyImages, 
  getBodyImages 
} = require('../controllers/bodyController');

router.route('/')
  .post(upload, uploadBodyImages)
  .get(getBodyImages);

module.exports = router;


