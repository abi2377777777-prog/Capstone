const User = require('../models/User');
const bcrypt = require('bcryptjs');
exports.list = async (_req, res, next) => {
  try { res.json(await User.find({ role: 'employee' }).select('name email role createdAt').sort({ createdAt: -1 })); }
  catch (e) { next(e); }
};
exports.create = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;
    const user = await User.create({ name, email, password: await bcrypt.hash(password, 12), role: 'employee' });
    res.status(201).json({ id: user._id, name: user.name, email: user.email, role: user.role });
  } catch (e) { next(e); }
};
exports.remove = async (req, res, next) => {
  try {
    const user = await User.findOneAndDelete({ _id: req.params.id, role: 'employee' });
    if (!user) return res.status(404).json({ message: 'Employee not found' });
    res.json({ message: 'Employee deleted' });
  } catch (e) { next(e); }
};
