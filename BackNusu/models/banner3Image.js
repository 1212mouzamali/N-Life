const mongoose = require('mongoose');

const banner3ImageSchema = new mongoose.Schema({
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

module.exports = mongoose.model('banner3Image', banner3ImageSchema);