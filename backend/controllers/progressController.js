const Task = require('../models/Task');
const taskService = require('../services/taskService');
exports.mine = async (req, res, next) => {
  try { res.json(await taskService.summary(req.user._id)); } catch (e) { next(e); }
};
exports.employee = async (req, res, next) => {
  try {
    const exists = await require('../models/User').findOne({ _id: req.params.employeeId, role: 'employee' });
    if (!exists) return res.status(404).json({ message: 'Employee not found' });
    res.json(await taskService.summary(req.params.employeeId));
  } catch (e) { next(e); }
};
