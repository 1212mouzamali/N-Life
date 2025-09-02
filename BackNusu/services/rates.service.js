// services/rates.service.js
const axios = require('axios');
const cache = require('../config/cache.config');
const { 
  EXCHANGE_API_KEY,
  EXCHANGE_API_URL,
  BASE_CURRENCY 
} = require('../config/rates.config');

async function fetchLiveRates() {
  try {
    const response = await axios.get(
      `${EXCHANGE_API_URL}/${EXCHANGE_API_KEY}/latest/${BASE_CURRENCY}`
    );
    
    return {
      success: true,
      rates: response.data.conversion_rates,
      lastUpdated: new Date()
    };
  } catch (error) {
    console.error('ExchangeRate-API Error:', error.response?.data || error.message);
    return {
      success: false,
      error: 'Failed to fetch exchange rates'
    };
  }
}

async function getRates() {
  // Check cache first
  const cachedRates = cache.get('exchangeRates');
  if (cachedRates) return cachedRates;

  // Fetch fresh rates
  const liveRates = await fetchLiveRates();
  if (!liveRates.success) {
    // Return cached rates even if expired as fallback
    return cache.get('exchangeRates') || {
      success: false,
      rates: { AED: 1, USD: 0.27 }, // Hardcoded fallback
      lastUpdated: new Date(0) // Epoch
    };
  }

  // Cache the new rates
  cache.set('exchangeRates', liveRates);
  return liveRates;
}

module.exports = { getRates };