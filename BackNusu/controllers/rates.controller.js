// controllers/rates.controller.js
const ratesService = require('../services/rates.service');

async function getExchangeRates(req, res) {
  try {
    const rates = await ratesService.getRates();
    
    if (!rates.success) {
      return res.status(502).json({
        message: 'Using fallback rates - API unavailable',
        rates: rates.rates,
        cached: true,
        lastUpdated: rates.lastUpdated
      });
    }

    res.json({
      success: true,
      baseCurrency: 'AED',
      rates: rates.rates,
      lastUpdated: rates.lastUpdated
    });
  } catch (error) {
    console.error('Controller Error:', error);
    res.status(500).json({
      error: 'Internal server error'
    });
  }
}

module.exports = { getExchangeRates };