const express = require('express');
const router = express.Router();
const questionController = require('../controllers/questionController');

// Base: /api/grade6/math/questions

router.post('/', questionController.createQuestion);
router.get('/', questionController.getQuestionsByLesson); // ?lessonId=...
router.get('/:id', questionController.getQuestionById);
router.put('/:id', questionController.updateQuestion);
router.delete('/:id', questionController.deleteQuestion);

module.exports = router;
