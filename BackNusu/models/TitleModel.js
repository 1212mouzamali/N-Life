const mongoose = require('mongoose');

const titleSchema = new mongoose.Schema({
  featureProductsTitle: {
    type: String,
    required: true,
    default: 'Featured Products' // Default value
  }
}, { timestamps: true });

// Create model
const Title = mongoose.model('Title', titleSchema);

// Ensure there's always one document
Title.findOne()
  .then(doc => {
    if (!doc) {
      Title.create({ featureProductsTitle: 'Featured Products' });
    }
  })
  .catch(err => console.error('Error initializing title:', err));

module.exports = Title;