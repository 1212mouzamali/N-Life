const mongoose = require('mongoose');

const banner4ImageSchema = new mongoose.Schema({
  position: {
    type: Number,
    required: true,
    min: 0,
    max: 5 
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

module.exports = mongoose.model('banner4Image', banner4ImageSchema);