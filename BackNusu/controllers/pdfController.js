// import PDF from '../models/pdfModel.js';

// export const uploadPDF = async (req, res) => {
//     try {
//         if (!req.file) {
//             return res.status(400).send('No file uploaded');
//         }

//         const newPDF = new PDF({
//             filename: req.file.originalname,
//             contentType: req.file.mimetype,
//             data: req.file.buffer
//         });

//         const savedPDF = await newPDF.save();
//         res.status(201).json({
//             id: savedPDF._id,
//             filename: savedPDF.filename
//         });
//     } catch (error) {
//         res.status(500).send(error.message);
//     }
// };

// export const getLatestPDF = async (req, res) => {
//     try {
//         const pdf = await PDF.findOne().sort({ uploadedAt: -1 });
//         if (!pdf) {
//             return res.status(404).send('PDF not found');
//         }

//         res.set('Content-Type', pdf.contentType);
//         res.send(pdf.data);
//     } catch (error) {
//         res.status(500).send(error.message);
//     }
// };

// export const deletePDF = async (req, res) => {
//     try {
//         const { id } = req.params;
//         const deletedPDF = await PDF.findByIdAndDelete(id);
        
//         if (!deletedPDF) {
//             return res.status(404).send('PDF not found');
//         }
        
//         res.status(200).send('PDF deleted successfully');
//     } catch (error) {
//         res.status(500).send(error.message);
//     }
// };




import PDF from '../models/pdfModel.js';

export const uploadPDF = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).send('No file uploaded');
        }

        // Delete all existing PDFs first
        await PDF.deleteMany({});

        // Create new PDF (now the only one in the database)
        const newPDF = new PDF({
            filename: req.file.originalname,
            contentType: req.file.mimetype,
            data: req.file.buffer
        });

        const savedPDF = await newPDF.save();
        res.status(201).json({
            id: savedPDF._id,
            filename: savedPDF.filename
        });
    } catch (error) {
        res.status(500).send(error.message);
    }
};

export const getPDF = async (req, res) => {
    try {
        const pdf = await PDF.findOne();
        if (!pdf) {
            return res.status(404).send('PDF not found');
        }

        res.set('Content-Type', pdf.contentType);
        res.set('Content-Disposition', `inline; filename="${pdf.filename}"`);
        res.send(pdf.data);
    } catch (error) {
        res.status(500).send(error.message);
    }
};