const mongoose = require('mongoose');

const contactImageSchema = new mongoose.Schema({
  position: {
    type: Number,
    required: true,
    min: 0,
    max: 2 
  },
  imageUrl: {
    type: String,
    required: true
  },
  createdAt: { 
    type: Date, 
    default: Date.now 
  }
});

module.exports = mongoose.model('contactImage', contactImageSchema);