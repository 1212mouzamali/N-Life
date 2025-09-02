const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, default: '' }, // Added phone field
  category: { type: String, required: true },
  question: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
  answered: { type: Boolean, default: false },
  reply: { type: String, default: '' }, // Added reply field

  comments: [{
    text: String,
    author: String,
    createdAt: { type: Date, default: Date.now }
  }],
  likes: [{
    author: String,
    createdAt: { type: Date, default: Date.now }
  }]

});

module.exports = mongoose.model('Question', questionSchema);