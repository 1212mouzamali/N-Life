const express = require('express');
const router = express.Router();
const { 
  upload, 
  uploadMegaImages, 
  getMegaImages 
} = require('../controllers/megaController');

router.route('/')
  .post(upload, uploadMegaImages)
  .get(getMegaImages);

module.exports = router;