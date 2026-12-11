const Task = require('../models/Task');
const cache = require('./redisService');
const key = (id) => `dashboard:${id}`;
exports.invalidate = (employeeId) => cache.del(key(employeeId));
exports.summary = async (employeeId) => {
  const cached = await cache.getJSON(key(employeeId));
  if (cached) return cached;
  const [total, completed] = await Promise.all([
    Task.countDocuments({ employeeId }),
    Task.countDocuments({ employeeId, status: 'completed' })
  ]);
  const summary = { total, completed, pending: total - completed, percentage: total ? Math.round(completed / total * 100) : 0 };
  await cache.setJSON(key(employeeId), summary, 60);
  return summary;
};
