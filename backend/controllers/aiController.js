const rag = require('../services/ragService');
const ChatHistory = require('../models/ChatHistory');
const cache = require('../services/redisService');
exports.ask = async (req, res, next) => {
  try {
    const limit = Number(process.env.AI_RATE_LIMIT_MAX || 10);
    const windowMs = Number(process.env.AI_RATE_LIMIT_WINDOW_MS || 60000);
    const count = await cache.incrementWithExpiry(`ai:${req.user._id}`, windowMs);
    if (count > limit) return res.status(429).json({ message: 'AI question limit reached. Please try again later.' });
    const result = await rag.ask(req.user._id, req.body.question);
    res.json(result);
  } catch (e) { next(Object.assign(e, { statusCode: e.statusCode || 503 })); }
};
exports.history = async (req, res, next) => {
  try { res.json(await ChatHistory.find({ employeeId: req.user._id }).sort({ createdAt: -1 }).limit(50)); }
  catch (e) { next(e); }
};
