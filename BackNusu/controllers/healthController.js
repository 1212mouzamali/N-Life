const Health = require('../models/HealthModel');

exports.getHealth = async (req, res) => {
  try {
    const healthDoc = await Health.findOne();
    if (!healthDoc) {
      const newHealth = await Health.create({ featureProductsHealth: 'Featured Products' });
      return res.status(200).json(newHealth);
    }
    res.status(200).json(healthDoc);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateHealth = async (req, res) => {
  try {
    const updatedHealth = await Health.findOneAndUpdate(
      {},
      { featureProductsHealth: req.body.health },
      { new: true, upsert: true }
    );
    res.status(200).json(updatedHealth);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};