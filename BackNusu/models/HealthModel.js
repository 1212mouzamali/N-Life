const mongoose = require('mongoose');

const healthSchema = new mongoose.Schema({
  featureProductsHealth: {
    type: String,
    required: true,
    default: 'Featured Products' // Default value
  }
}, { timestamps: true });

// Create model
const Health = mongoose.model('Health', healthSchema);

// Ensure there's always one document
Health.findOne()
  .then(doc => {
    if (!doc) {
      Health.create({ featureProductsHealth: 'Featured Products' });
    }
  })
  .catch(err => console.error('Error initializing health:', err));

module.exports = Health;