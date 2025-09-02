const express = require('express');
const router = express.Router();
const { 
  upload, 
  uploadSuppImages, 
  getSuppImages 
} = require('../controllers/suppController');

router.route('/')
  .post(upload, uploadSuppImages)
  .get(getSuppImages);

module.exports = router;