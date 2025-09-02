const Title = require('../models/TitleModel');

exports.getTitle = async (req, res) => {
  try {
    const titleDoc = await Title.findOne();
    if (!titleDoc) {
      const newTitle = await Title.create({ featureProductsTitle: 'Featured Products' });
      return res.status(200).json(newTitle);
    }
    res.status(200).json(titleDoc);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateTitle = async (req, res) => {
  try {
    const updatedTitle = await Title.findOneAndUpdate(
      {},
      { featureProductsTitle: req.body.title },
      { new: true, upsert: true }
    );
    res.status(200).json(updatedTitle);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};