const mongoose = require('mongoose');

const mistakeSchema = new mongoose.Schema({
  wrongPattern: {
    type: String,
    required: true,
    trim: true
  },
  hint: {
    type: String,
    required: true,
    trim: true
  }
}, { _id: false });

const questionSchema = new mongoose.Schema({
  lessonId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Grade6MathLesson',
    required: true
  },
  questionText: {
    type: String,
    required: true,
    trim: true
  },
  correctAnswer: {
    type: String,
    required: true,
    trim: true
  },
  explanation: {
    type: String,
    required: true,
    trim: true
  },
  mistakes: {
    type: [mistakeSchema],
    default: []
  },
  order: {
    type: Number,
    default: 0
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Grade6MathQuestion', questionSchema);
