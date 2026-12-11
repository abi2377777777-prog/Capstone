const mongoose = require('mongoose');
const chatSchema = new mongoose.Schema({
  employeeId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  question: { type: String, required: true },
  answer: { type: String, required: true },
  sourceDocuments: [{ type: String }]
}, { timestamps: true });
module.exports = mongoose.model('ChatHistory', chatSchema);
