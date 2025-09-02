// banner4Routes.js
const express = require('express');
const router = express.Router();
const { 
  uploadReplace,
  uploadUpdate,
  uploadBanner4Images,
  updateBanner4Images,
  getBanner4Images
} = require('../controllers/banner4Controller');

// Full-replace endpoint
router.route('/')
  .post(uploadReplace, uploadBanner4Images)
  .get(getBanner4Images);

// Partial-update endpoint
router.route('/update')
  .post(uploadUpdate, updateBanner4Images);

module.exports = router;