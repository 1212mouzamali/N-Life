const Redemption = require('../models/RedeemModel');

// Create a new redemption
exports.createRedemption = async (req, res) => {
  try {
    const { email, points, amount, voucherCode, redemptionDate } = req.body;
    
    const redemption = new Redemption({
      email,
      points,
      amount,
      voucherCode,
      redemptionDate: redemptionDate || new Date()
    });
    
    await redemption.save();
    res.status(201).json(redemption);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Get all redemptions for a user
exports.getRedemptionsByEmail = async (req, res) => {
  try {
    const { email } = req.query;
    const redemptions = await Redemption.find({ email }).sort({ redemptionDate: -1 });
    res.json(redemptions);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};