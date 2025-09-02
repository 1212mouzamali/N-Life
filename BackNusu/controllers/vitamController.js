const Vitam = require('../models/VitamModel');

exports.getVitam = async (req, res) => {
  try {
    const vitamDoc = await Vitam.findOne();
    if (!vitamDoc) {
      const newVitam = await Vitam.create({ featureProductsVitam: 'Featured Products' });
      return res.status(200).json(newVitam);
    }
    res.status(200).json(vitamDoc);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateVitam = async (req, res) => {
  try {
    const updatedVitam = await Vitam.findOneAndUpdate(
      {},
      { featureProductsVitam: req.body.vitam },
      { new: true, upsert: true }
    );
    res.status(200).json(updatedVitam);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};