const Task = require('../models/Task');
const User = require('../models/User');
const taskService = require('../services/taskService');
exports.list = async (req, res, next) => {
  try {
    const filter = req.user.role === 'admin' && req.query.employeeId ? { employeeId: req.query.employeeId } : { employeeId: req.user._id };
    res.json(await Task.find(filter).populate('employeeId', 'name email').sort({ createdAt: -1 }));
  } catch (e) { next(e); }
};
exports.create = async (req, res, next) => {
  try {
    const employee = await User.findOne({ _id: req.body.employeeId, role: 'employee' });
    if (!employee) return res.status(404).json({ message: 'Employee not found' });
    const task = await Task.create({ title: req.body.title, description: req.body.description, employeeId: employee._id });
    await taskService.invalidate(employee._id);
    res.status(201).json(task);
  } catch (e) { next(e); }
};
exports.complete = async (req, res, next) => {
  try {
    const filter = { _id: req.params.id };
    if (req.user.role !== 'admin') filter.employeeId = req.user._id;
    const task = await Task.findOneAndUpdate(filter, { status: 'completed' }, { new: true, runValidators: true });
    if (!task) return res.status(404).json({ message: 'Task not found' });
    await taskService.invalidate(task.employeeId);
    res.json(task);
  } catch (e) { next(e); }
};
exports.update = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ message: 'Task not found' });
    if (req.body.title !== undefined) task.title = req.body.title;
    if (req.body.description !== undefined) task.description = req.body.description;
    if (req.body.status !== undefined) task.status = req.body.status;
    await task.save();
    await taskService.invalidate(task.employeeId);
    res.json(task);
  } catch (e) { next(e); }
};
exports.remove = async (req, res, next) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) return res.status(404).json({ message: 'Task not found' });
    await taskService.invalidate(task.employeeId);
    res.json({ message: 'Task deleted' });
  } catch (e) { next(e); }
};
