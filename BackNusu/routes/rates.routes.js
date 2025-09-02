// routes/rates.routes.js
const express = require('express');
const { getExchangeRates } = require('../controllers/rates.controller');

const router = express.Router();

router.get('/', getExchangeRates);

module.exports = router;