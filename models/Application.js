const mongoose = require('mongoose');
const ApplicationSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  universityId: { type: mongoose.Schema.Types.ObjectId, ref: 'University' },
  program: String,
  status: { type: String, default: 'draft' }, // e.g., draft, submitted, accepted, rejected
  submittedAt: Date,
  progress: { type: Number, default: 0 },
  metadata: Object,
  createdAt: { type: Date, default: Date.now },
  updatedAt: Date
});
module.exports = mongoose.model('Application', ApplicationSchema);
