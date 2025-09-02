const express = require('express');
const { getHealth, updateHealth } = require('../controllers/healthController');

const router = express.Router();

router.get('/', getHealth);
router.put('/', updateHealth);

module.exports = router;