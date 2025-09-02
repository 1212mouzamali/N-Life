const multer = require('multer');
const path = require('path');
const fs = require('fs');
const dealImage = require('../models/dealImage');

// Configure Multer
const storage = multer.diskStorage({
  destination: function(req, file, cb) {
    const dir = path.join(__dirname, '../public/uploads/deal');
    fs.mkdirSync(dir, { recursive: true });
    cb(null, dir);
  },
  filename: function(req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, `deal-${uniqueSuffix}${path.extname(file.originalname)}`);
  }
});

const upload = multer({ storage }).array('dealImages');

const uploadDealImages = async (req, res) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ success: false, message: 'No files uploaded' });
    }

    const positions = req.body.dealPositions || [];
    
    // Process each file individually
    const results = await Promise.all(req.files.map(async (file, index) => {
      const position = positions[index];
      
      // Find existing image at this position
      const existing = await dealImage.findOne({ position });
      
      if (existing) {
        // Remove old file
        const oldFilePath = path.join(__dirname, '../public', existing.imageUrl);
        if (fs.existsSync(oldFilePath)) {
          fs.unlinkSync(oldFilePath);
        }
        // Remove old database record
        await dealImage.deleteOne({ _id: existing._id }); // Corrected this line
      }

      // Create new record
      return await dealImage.create({
        position: position,
        imageUrl: `/uploads/deal/${file.filename}`
      });
    }));

    res.status(200).json({ success: true, images: results });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Upload failed' });
  }
};

const getDealImages = async (req, res) => {
  try {
    const images = await dealImage.find().sort('position');
    res.status(200).json({ success: true, images });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Fetch failed' });
  }
};

module.exports = {
  upload,
  uploadDealImages,
  getDealImages
};