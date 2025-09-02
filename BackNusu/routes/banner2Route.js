// banner2Routes.js
const express = require('express');
const router = express.Router();
const { 
  uploadReplace,
  uploadUpdate,
  uploadBanner2Images,
  updateBanner2Images,
  getBanner2Images
} = require('../controllers/banner2Controller');

// Full-replace endpoint
router.route('/')
  .post(uploadReplace, uploadBanner2Images)
  .get(getBanner2Images);

// Partial-update endpoint
router.route('/update')
  .post(uploadUpdate, updateBanner2Images);

module.exports = router;