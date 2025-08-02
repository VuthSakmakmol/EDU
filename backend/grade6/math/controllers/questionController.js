const Question = require('../models/Question');

// ✅ Add a question to a lesson
exports.createQuestion = async (req, res) => {
  try {
    const { lessonId, questionText, correctAnswer, explanation, mistakes, order } = req.body;

    // Basic validation
    if (!lessonId || !questionText || !correctAnswer || !explanation)
      return res.status(400).json({ error: 'Required fields are missing.' });

    const lessonExists = await Lesson.findById(lessonId);
    if (!lessonExists)
      return res.status(404).json({ error: 'Referenced lesson does not exist.' });

    const question = await Question.create({
      lessonId,
      questionText: questionText.trim(),
      correctAnswer: correctAnswer.trim(),
      explanation: explanation.trim(),
      mistakes,
      order
    });

    res.status(201).json(question);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create question.', details: err.message });
  }
};

// ✅ Get all questions for a lesson
exports.getQuestionsByLesson = async (req, res) => {
  try {
    const { lessonId } = req.query;
    if (!lessonId) return res.status(400).json({ error: 'lessonId is required.' });

    const questions = await Question.find({ lessonId }).sort({ order: 1 });
    res.json(questions);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch questions.', details: err.message });
  }
};

// ✅ Get single question
exports.getQuestionById = async (req, res) => {
  try {
    const question = await Question.findById(req.params.id);
    if (!question) return res.status(404).json({ error: 'Question not found.' });
    res.json(question);
  } catch (err) {
    res.status(500).json({ error: 'Failed to get question.', details: err.message });
  }
};

// ✅ Update question
exports.updateQuestion = async (req, res) => {
  try {
    const { questionText, correctAnswer, explanation, mistakes, order } = req.body;

    const updated = await Question.findByIdAndUpdate(
      req.params.id,
      { questionText, correctAnswer, explanation, mistakes, order },
      { new: true, runValidators: true }
    );

    if (!updated) return res.status(404).json({ error: 'Question not found.' });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update question.', details: err.message });
  }
};

// ✅ Delete question
exports.deleteQuestion = async (req, res) => {
  try {
    const result = await Question.findByIdAndDelete(req.params.id);
    if (!result) return res.status(404).json({ error: 'Question not found.' });
    res.json({ message: 'Question deleted successfully.' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete question.', details: err.message });
  }
};
