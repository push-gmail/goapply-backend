const mongoose = require('mongoose');
const MentorshipSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  mentorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  status: { type: String, default: 'requested' }, // requested, accepted, completed
  scheduledAt: Date,
  notes: String
});
module.exports = mongoose.model('Mentorship', MentorshipSchema);
