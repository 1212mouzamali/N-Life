const mongoose = require('mongoose');

const dealImageSchema = new mongoose.Schema({
  position: {
    type: Number,
    required: true,
    min: 0,
    max: 9 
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

module.exports = mongoose.model('dealImage', dealImageSchema);