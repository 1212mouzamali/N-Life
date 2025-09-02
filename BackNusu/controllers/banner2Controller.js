// banner2Controller.js
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const banner2Image = require('../models/banner2Image');

// Configure Multer
const storage = multer.diskStorage({
  destination: function(req, file, cb) {
    const dir = path.join(__dirname, '../public/uploads/banner2');
    fs.mkdirSync(dir, { recursive: true });
    cb(null, dir);
  },
  filename: function(req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, `banner2-${uniqueSuffix}${path.extname(file.originalname)}`);
  }
});

// Middleware for full-replace operation
const uploadReplace = multer({ storage }).array('banner2Images');

// Middleware for partial-update operation
const uploadUpdate = multer({ storage }).fields([
  { name: 'images', maxCount: 3 }
]);

// Full-replace controller
const uploadBanner2Images = async (req, res) => {
  try {
    // Delete all existing records and files
    const existingImages = await banner2Image.find({});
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
    await banner2Image.deleteMany({});
    
    // Process new uploads with positions
    const positions = req.body.banner2Positions || [];
    const savedImages = await Promise.all(
      req.files.map(async (file, index) => {
        const position = positions[index] || index;
        return await banner2Image.create({
          position: position,
          imageUrl: `/uploads/banner2/${file.filename}`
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
const updateBanner2Images = async (req, res) => {
  try {
    // Process removals
    const removals = JSON.parse(req.body.removals || '[]');
    await Promise.all(removals.map(async position => {
      const existing = await banner2Image.findOne({ position });
      if (existing) {
        // Delete physical file
        const filePath = path.join(__dirname, '../public', existing.imageUrl);
        if (fs.existsSync(filePath)) {
          fs.unlinkSync(filePath);
        }
        // Delete database record
        await banner2Image.deleteOne({ _id: existing._id });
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
      const existing = await banner2Image.findOne({ position });
      
      // Delete existing file if it exists
      if (existing) {
        const oldPath = path.join(__dirname, '../public', existing.imageUrl);
        if (fs.existsSync(oldPath)) {
          fs.unlinkSync(oldPath);
        }
      }
      
      // Create/update record
      const imageUrl = `/uploads/banner2/${file.filename}`;
      await banner2Image.findOneAndUpdate(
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
const getBanner2Images = async (req, res) => {
  try {
    const images = await banner2Image.find().sort('position');
    res.status(200).json({ success: true, images });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Fetch failed' });
  }
};

module.exports = {
  uploadReplace,
  uploadUpdate,
  uploadBanner2Images,
  updateBanner2Images,
  getBanner2Images
};