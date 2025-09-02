// banner2Routes.js
const express = require('express');
const router = express.Router();
const { 
  uploadReplace,
  uploadUpdate,
  uploadBanner3Images,
  updateBanner3Images,
  getBanner3Images
} = require('../controllers/banner3Controller');

// Full-replace endpoint
router.route('/')
  .post(uploadReplace, uploadBanner3Images)
  .get(getBanner3Images);

// Partial-update endpoint
router.route('/update')
  .post(uploadUpdate, updateBanner3Images);

module.exports = router;