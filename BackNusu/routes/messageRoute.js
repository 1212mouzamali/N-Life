const express = require('express');
const router = express.Router();
const {
  createMessage,
  getMessages,
  deleteMessage
} = require('../controllers/messageController');

// POST route to create a new message
router.post('/', createMessage);

// GET route to retrieve all messages
router.get('/', getMessages);

// DELETE route to delete a message by ID
router.delete('/:id', deleteMessage);

module.exports = router;