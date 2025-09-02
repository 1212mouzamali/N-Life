// config/cache.config.js
const NodeCache = require('node-cache');
const { CACHE_TTL } = require('./rates.config');

module.exports = new NodeCache({
  stdTTL: CACHE_TTL,
  checkperiod: 600 // Check expired items every 10 mins
});