// const express = require('express');
// const router = express.Router();
// const multer = require('multer');
// const PDF = require('../models/pdfModel');
// const upload = multer();

// // Upload PDF
// router.post('/upload', upload.single('pdf'), async (req, res) => {
//   try {
//     if (!req.file) {
//       return res.status(400).send('No file uploaded');
//     }

//     const newPDF = new PDF({
//       filename: req.file.originalname,
//       contentType: req.file.mimetype,
//       data: req.file.buffer
//     });

//     const savedPDF = await newPDF.save();
//     res.status(201).json({
//       id: savedPDF._id,
//       filename: savedPDF.filename
//     });
//   } catch (error) {
//     res.status(500).send(error.message);
//   }
// });

// // Get latest PDF
// router.get('/latest', async (req, res) => {
//   try {
//     const pdf = await PDF.findOne().sort({ uploadedAt: -1 });
//     if (!pdf) {
//       return res.status(404).send('PDF not found');
//     }

//     res.set('Content-Type', pdf.contentType);
//     res.send(pdf.data);
//   } catch (error) {
//     res.status(500).send(error.message);
//   }
// });

// // Delete PDF
// router.delete('/:id', async (req, res) => {
//   try {
//     const { id } = req.params;
//     const deletedPDF = await PDF.findByIdAndDelete(id);
    
//     if (!deletedPDF) {
//       return res.status(404).send('PDF not found');
//     }
    
//     res.status(200).send('PDF deleted successfully');
//   } catch (error) {
//     res.status(500).send(error.message);
//   }
// });

// module.exports = router;



const express = require('express');
const router = express.Router();
const multer = require('multer');
const upload = multer();

// Upload PDF (replaces existing)
router.post('/upload', upload.single('pdf'), require('../controllers/pdfController').uploadPDF);

// Get current PDF
router.get('/', require('../controllers/pdfController').getPDF);

module.exports = router;