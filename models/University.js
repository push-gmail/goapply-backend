const mongoose = require('mongoose');
const UniSchema = new mongoose.Schema({
  name: String, country: String, logoUrl: String, description: String, ranking: Number
});
UniSchema.index({ name: 'text', description: 'text', country: 'text' });
module.exports = mongoose.model('University', UniSchema);
