const mongoose = require('mongoose');

const categoryImageSchema = new mongoose.Schema({
  position: {
    type: Number,
    required: true,
    min: 0,
    max: 8 // Since you have 9 positions (0-8)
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

module.exports = mongoose.model('CategoryImage', categoryImageSchema);