const express = require('express');
const router = express.Router();
const { 
  upload, 
  uploadcatBannImages, 
  getcatBannImages 
} = require('../controllers/catbannController');

router.route('/')
  .post(upload, uploadcatBannImages)
  .get(getcatBannImages);

module.exports = router;