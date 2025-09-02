const express = require('express');
const router = express.Router();
const checkoutController = require('../controllers/checkoutController');

router.get('/', checkoutController.getCheckoutData); // Add this above the existing POST route
router.post('/', checkoutController.saveCheckoutData);
router.delete('/:id', checkoutController.deleteOrder);
router.put('/:id/tracking', checkoutController.updateTrackingStatus);
router.get('/:id', checkoutController.getOrderById);

module.exports = router;