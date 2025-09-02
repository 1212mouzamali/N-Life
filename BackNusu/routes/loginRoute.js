const express = require('express');
const router = express.Router();
const { 
  upload, 
  uploadLoginImages, 
  getLoginImages 
} = require('../controllers/loginController');

router.route('/')
  .post(upload, uploadLoginImages)
  .get(getLoginImages);

module.exports = router;