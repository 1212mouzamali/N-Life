// banner4Controller.js
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const banner4Image = require('../models/banner4Image');

// Configure Multer
const storage = multer.diskStorage({
  destination: function(req, file, cb) {
    const dir = path.join(__dirname, '../public/uploads/banner4');
    fs.mkdirSync(dir, { recursive: true });
    cb(null, dir);
  },
  filename: function(req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, `banner4-${uniqueSuffix}${path.extname(file.originalname)}`);
  }
});

// Middleware for full-replace operation
const uploadReplace = multer({ storage }).array('banner4Images');

// Middleware for partial-update operation
const uploadUpdate = multer({ storage }).fields([
  { name: 'images', maxCount: 6 }
]);

// Full-replace controller
const uploadBanner4Images = async (req, res) => {
  try {
    // Delete all existing records and files
    const existingImages = await banner4Image.find({});
    await Promise.all(existingImages.map(async (image) => {
      const filePath = path.join(__dirname, '../public', image.imageUrl);
      if (fs.existsSync(filePath)) {
        try {
          fs.unlinkSync(filePath);
        } catch (error) {
          console.warn(`Could not delete file ${filePath}:`, error.message);
        }
      }
    }));
    await banner4Image.deleteMany({});
    
    // Process new uploads with positions
    const positions = req.body.banner4Positions || [];
    const savedImages = await Promise.all(
      req.files.map(async (file, index) => {
        const position = positions[index] || index;
        return await banner4Image.create({
          position: position,
          imageUrl: `/uploads/banner4/${file.filename}`
        });
      })
    );
    
    res.status(200).json({ success: true, images: savedImages });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Upload failed' });
  }
};

// Partial-update controller
const updateBanner4Images = async (req, res) => {
  try {
    // Process removals
    const removals = JSON.parse(req.body.removals || '[]');
    await Promise.all(removals.map(async position => {
      const existing = await banner4Image.findOne({ position });
      if (existing) {
        // Delete physical file
        const filePath = path.join(__dirname, '../public', existing.imageUrl);
        if (fs.existsSync(filePath)) {
          fs.unlinkSync(filePath);
        }
        // Delete database record
        await banner4Image.deleteOne({ _id: existing._id });
      }
    }));

    // Process updates
    const positions = JSON.parse(req.body.positions || '[]');
    const files = req.files['images'] || [];
    
    if (files.length !== positions.length) {
      return res.status(400).json({ 
        success: false, 
        message: 'Mismatched files and positions count' 
      });
    }
    
    await Promise.all(files.map(async (file, index) => {
      const position = positions[index];
      const existing = await banner4Image.findOne({ position });
      
      // Delete existing file if it exists
      if (existing) {
        const oldPath = path.join(__dirname, '../public', existing.imageUrl);
        if (fs.existsSync(oldPath)) {
          fs.unlinkSync(oldPath);
        }
      }
      
      // Create/update record
      const imageUrl = `/uploads/banner4/${file.filename}`;
      await banner4Image.findOneAndUpdate(
        { position },
        { imageUrl },
        { upsert: true, new: true }
      );
    }));

    res.status(200).json({ success: true });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Update failed' });
  }
};

// Get images controller
const getBanner4Images = async (req, res) => {
  try {
    const images = await banner4Image.find().sort('position');
    res.status(200).json({ success: true, images });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Fetch failed' });
  }
};

module.exports = {
  uploadReplace,
  uploadUpdate,
  uploadBanner4Images,
  updateBanner4Images,
  getBanner4Images
};