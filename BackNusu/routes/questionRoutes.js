const express = require('express');
const router = express.Router();
const questionController = require('../controllers/questionController');

// Create a new question
router.post('/', questionController.createQuestion);

// Get all questions
router.get('/', questionController.getAllQuestions);
router.get('/:id', questionController.getQuestionById);
// Delete a question
router.delete('/:id', questionController.deleteQuestion);
router.put('/:id/reply', questionController.addReply);
router.post('/:id/comment', questionController.addComment);
router.post('/:id/like', questionController.addLike);
module.exports = router;