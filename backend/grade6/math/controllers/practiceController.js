const Practice = require('../models/Practice');
const Question = require('../models/Question');
const { checkAnswer } = require('../utils/mathAnswerChecker');

// POST /api/grade6/math/practice/:questionId/submit
exports.submitAnswer = async (req, res) => {
  try {
    const { questionId } = req.params;
    const { studentId, answer } = req.body;

    if (!answer || !studentId)
      return res.status(400).json({ error: 'Answer and studentId are required.' });

    const question = await Question.findById(questionId);
    if (!question)
      return res.status(404).json({ error: 'Question not found.' });

    const evaluation = checkAnswer(answer, question.correctAnswer, question.mistakes);

    // Save result
    const record = await Practice.create({
      studentId,
      questionId,
      answer,
      isCorrect: evaluation.isCorrect,
      hintGiven: evaluation.hint
    });

    res.status(200).json({
      isCorrect: evaluation.isCorrect,
      hint: evaluation.hint,
      explanation: evaluation.isCorrect ? question.explanation : null,
      recordId: record._id
    });

  } catch (err) {
    res.status(500).json({ error: 'Failed to submit answer.', details: err.message });
  }
};
