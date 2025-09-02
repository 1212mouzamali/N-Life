const mongoose = require('mongoose');

const redemptionSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true
  },
  points: {
    type: Number,
    required: true
  },
  amount: {
    type: Number,
    required: true
  },
  voucherCode: {
    type: String,
    required: true,
    unique: true
  },
  redemptionDate: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Redemption', redemptionSchema);