const mongoose = require('mongoose');
const DocumentSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  applicationId: { type: mongoose.Schema.Types.ObjectId, ref: 'Application' },
  type: String,
  url: String,
  uploadedAt: { type: Date, default: Date.now }
});
module.exports = mongoose.model('Document', DocumentSchema);
