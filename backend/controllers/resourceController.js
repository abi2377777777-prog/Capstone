const Resource = require('../models/Resource');
const rag = require('../services/ragService');
exports.list = async (_req, res, next) => {
  try { res.json(await Resource.find().select('-data').populate('uploadedBy', 'name').sort({ createdAt: -1 })); }
  catch (e) { next(e); }
};
exports.upload = async (req, res, next) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'PDF file is required' });
    if (req.file.mimetype !== 'application/pdf' || !req.file.originalname.toLowerCase().endsWith('.pdf'))
      return res.status(400).json({ message: 'Only PDF files are allowed' });
    const resource = await Resource.create({
      title: req.body.title || req.file.originalname.replace(/\.pdf$/i, ''),
      fileName: req.file.originalname, data: req.file.buffer, uploadedBy: req.user._id
    });
    try { await rag.ingest(resource); }
    catch (err) {
      await Resource.findByIdAndDelete(resource._id);
      throw Object.assign(new Error(`PDF saved was rolled back because indexing failed: ${err.message}`), { statusCode: err.statusCode || 503 });
    }
    res.status(201).json({ id: resource._id, title: resource.title, fileName: resource.fileName, createdAt: resource.createdAt });
  } catch (e) { next(e); }
};
exports.download = async (req, res, next) => {
  try {
    const resource = await Resource.findById(req.params.id).select('+data');
    if (!resource) return res.status(404).json({ message: 'Resource not found' });
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="${resource.fileName.replace(/"/g, '')}"`);
    res.send(resource.data);
  } catch (e) { next(e); }
};
exports.remove = async (req, res, next) => {
  try {
    const resource = await Resource.findById(req.params.id);
    if (!resource) return res.status(404).json({ message: 'Resource not found' });
    await rag.remove(resource._id);
    await resource.deleteOne();
    res.json({ message: 'Resource and indexed vectors deleted' });
  } catch (e) { next(e); }
};
