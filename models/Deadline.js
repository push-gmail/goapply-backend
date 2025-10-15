const mongoose = require('mongoose');
const DeadlineSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  applicationId: { type: mongoose.Schema.Types.ObjectId, ref: 'Application' },
  date: Date,
  type: String,
  description: String
});
module.exports = mongoose.model('Deadline', DeadlineSchema);
