const mongoose = require('mongoose');
const ProfileSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  phone: String,
  dateOfBirth: Date,
  nationality: String,
  address: String,
  bio: String,
  education: [{ institution: String, degree: String, start: Date, end: Date }],
  fieldOfStudy: String,
  questionnaireAnswers: Object,
  updatedAt: { type: Date, default: Date.now }
});
module.exports = mongoose.model('Profile', ProfileSchema);

