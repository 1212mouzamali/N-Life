const express = require('express');
const router = express.Router();
const { 
  upload, 
  uploadComboImages, 
  getComboImages 
} = require('../controllers/comboController');

router.route('/')
  .post(upload, uploadComboImages)
  .get(getComboImages);

module.exports = router;