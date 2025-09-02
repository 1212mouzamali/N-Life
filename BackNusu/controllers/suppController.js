const multer = require('multer');
const path = require('path');
const fs = require('fs');
const suppImage = require('../models/suppImage');

// Configure Multer
const storage = multer.diskStorage({
  destination: function(req, file, cb) {
    const dir = path.join(__dirname, '../public/uploads/supp');
    fs.mkdirSync(dir, { recursive: true });
    cb(null, dir);
  },
  filename: function(req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, `supp-${uniqueSuffix}${path.extname(file.originalname)}`);
  }
});

const upload = multer({ storage }).array('suppImages');

const uploadSuppImages = async (req, res) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ success: false, message: 'No files uploaded' });
    }

    // Get existing images to delete their files later
    const existingImages = await suppImage.find({});
    
    // Clear existing images from DB
    await suppImage.deleteMany({});
    
    // Delete old image files
    await Promise.all(
      existingImages.map(async (image) => {
        const filePath = path.join(__dirname, '../public', image.imageUrl);
        if (fs.existsSync(filePath)) {
          fs.unlinkSync(filePath);
        }
      })
    );
    
    // Process uploaded files
    const savedImages = await Promise.all(
      req.files.map(async (file, index) => {
        const position = req.body.suppPositions?.[index] || index;
        return await suppImage.create({
          position: position,
          imageUrl: `/uploads/supp/${file.filename}`
        });
      })
    );
    
    res.status(200).json({ success: true, images: savedImages });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Upload failed' });
  }
};

const getSuppImages = async (req, res) => {
  try {
    const images = await suppImage.find().sort('position');
    res.status(200).json({ success: true, images });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Fetch failed' });
  }
};

module.exports = {
  upload,
  uploadSuppImages,
  getSuppImages
};