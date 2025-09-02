// banner2Routes.js
const express = require('express');
const router = express.Router();
const { 
  uploadReplace,
  uploadUpdate,
  uploadBanner1Images,
  updateBanner1Images,
  getBanner1Images
} = require('../controllers/banner1Controller');

// Full-replace endpoint
router.route('/')
  .post(uploadReplace, uploadBanner1Images)
  .get(getBanner1Images);

// Partial-update endpoint
router.route('/update')
  .post(uploadUpdate, updateBanner1Images);

module.exports = router;