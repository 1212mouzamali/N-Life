const multer = require('multer');
const path = require('path');
const fs = require('fs');
const catbannImage = require('../models/catbannImage');

// Configure Multer
const storage = multer.diskStorage({
  destination: function(req, file, cb) {
    const dir = path.join(__dirname, '../public/uploads/catbann');
    fs.mkdirSync(dir, { recursive: true });
    cb(null, dir);
  },
  filename: function(req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, `catbann-${uniqueSuffix}${path.extname(file.originalname)}`);
  }
});

const upload = multer({ storage }).array('catbannImages');

const uploadcatBannImages = async (req, res) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ success: false, message: 'No files uploaded' });
    }

    // Get positions from body
    const positions = req.body.catbannPositions || [];
    
    // Clear existing images
    await catbannImage.deleteMany({});
    
    // Process uploaded files
    const savedImages = await Promise.all(
      req.files.map(async (file, index) => {
        const position = positions[index] || index;
        return await catbannImage.create({
          position: position,
          imageUrl: `/uploads/catbann/${file.filename}`
        });
      })
    );
    
    res.status(200).json({ success: true, images: savedImages });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Upload failed' });
  }
};

const getcatBannImages = async (req, res) => {
  try {
    const images = await catbannImage.find().sort('position');
    res.status(200).json({ success: true, images });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Fetch failed' });
  }
};

module.exports = {
  upload,
  uploadcatBannImages,
  getcatBannImages
};