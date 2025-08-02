const express = require('express');
const router = express.Router();
const controller = require('../controllers/practiceController');

// POST /api/grade6/math/practice/:questionId/submit
router.post('/:questionId/submit', controller.submitAnswer);

module.exports = router;
