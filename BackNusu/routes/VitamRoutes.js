const express = require('express');
const { getVitam, updateVitam } = require('../controllers/vitamController');

const router = express.Router();

router.get('/', getVitam);
router.put('/', updateVitam);

module.exports = router;