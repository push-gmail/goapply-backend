const mongoose = require('mongoose');
const ProgramSchema = new mongoose.Schema({
  universityId: { type: mongoose.Schema.Types.ObjectId, ref: 'University' },
  name: String, degreeType: String, duration: String, requirements: [String]
});
ProgramSchema.index({ name: 'text' });
module.exports = mongoose.model('Program', ProgramSchema);
