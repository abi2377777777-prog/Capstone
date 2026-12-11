const mongoose = require('mongoose');
const resourceSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  fileName: { type: String, required: true },
  mimeType: { type: String, default: 'application/pdf' },
  data: { type: Buffer, required: true, select: false },
  uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
}, { timestamps: true });
module.exports = mongoose.model('Resource', resourceSchema);
