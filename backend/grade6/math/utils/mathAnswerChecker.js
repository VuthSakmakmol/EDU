const math = require('mathjs');

function checkAnswer(studentInput, correctAnswer, mistakePatterns = []) {
  try {
    const studentSimplified = math.simplify(studentInput).toString();
    const correctSimplified = math.simplify(correctAnswer).toString();

    // ✅ Correct answer
    if (studentSimplified === correctSimplified) {
      return { isCorrect: true };
    }

    // ❌ Check known mistakes
    for (let pattern of mistakePatterns) {
      const wrong = math.simplify(pattern.wrongPattern).toString();
      if (studentSimplified === wrong) {
        return { isCorrect: false, hint: pattern.hint };
      }
    }

    // ❌ Unknown wrong answer
    return { isCorrect: false, hint: 'Incorrect. Review your steps and try again.' };

  } catch (err) {
    return { isCorrect: false, hint: 'Syntax error. Check for invalid math expression.' };
  }
}

module.exports = { checkAnswer };
