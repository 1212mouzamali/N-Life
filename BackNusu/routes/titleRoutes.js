const express = require('express');
const { getTitle, updateTitle } = require('../controllers/titleController');

const router = express.Router();

router.get('/', getTitle);
router.put('/', updateTitle);

module.exports = router;