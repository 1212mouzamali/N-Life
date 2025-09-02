const express = require('express');
const router = express.Router();
const { 
  upload, 
  uploadContactImages, 
  getContactImages 
} = require('../controllers/contactController');

router.route('/')
  .post(upload, uploadContactImages)
  .get(getContactImages);

module.exports = router;