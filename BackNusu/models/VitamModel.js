const mongoose = require('mongoose');

const vitamSchema = new mongoose.Schema({
  featureProductsVitam: {
    type: String,
    required: true,
    default: 'Featured Products' // Default value
  }
}, { timestamps: true });

// Create model
const Vitam = mongoose.model('Vitam', vitamSchema);

// Ensure there's always one document
Vitam.findOne()
  .then(doc => {
    if (!doc) {
      Vitam.create({ featureProductsVitam: 'Featured Products' });
    }
  })
  .catch(err => console.error('Error initializing vitam:', err));

module.exports = Vitam;