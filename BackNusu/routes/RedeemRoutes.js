const express = require('express');
const router = express.Router();
const redemptionController = require('../controllers/RedeemController');

router.post('/', redemptionController.createRedemption);
router.get('/', redemptionController.getRedemptionsByEmail);

module.exports = router;