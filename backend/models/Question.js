const mongoose = require('mongoose');

const QuestionSchema = new mongoose.Schema({
  visaType: {
    type: String,
    required: true, // e.g., 'student', 'business', 'tourist'
  },
  questionText: {
    type: String,
    required: true,
  },
  // Options could be an array of objects if questions have choices
  options: [{
    text: String,
    points: Number, // Points for this option
  }],
  // For questions that require direct input, not multiple choice
  inputType: {
    type: String,
    enum: ['multipleChoice', 'text', 'number'],
    default: 'multipleChoice',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Question', QuestionSchema);
