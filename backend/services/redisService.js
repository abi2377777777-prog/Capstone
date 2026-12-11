const redis = require('../config/redis');
const memory = new Map();
exports.getJSON = async (key) => {
  try {
    if (redis.client) {
      const value = await redis.client.get(key);
      if (value) return JSON.parse(value);
    }
  } catch (_) {}
  const item = memory.get(key);
  if (item && item.expires > Date.now()) return item.value;
  memory.delete(key);
  return null;
};
exports.setJSON = async (key, value, seconds = 60) => {
  try {
    if (redis.client) await redis.client.set(key, JSON.stringify(value), 'EX', seconds);
    else memory.set(key, { value, expires: Date.now() + seconds * 1000 });
  } catch (_) { memory.set(key, { value, expires: Date.now() + seconds * 1000 }); }
};
exports.del = async (key) => {
  memory.delete(key);
  try { if (redis.client) await redis.client.del(key); } catch (_) {}
};
exports.incrementWithExpiry = async (key, windowMs) => {
  try {
    if (redis.client) {
      const count = await redis.client.incr(key);
      if (count === 1) await redis.client.pexpire(key, windowMs);
      return count;
    }
  } catch (_) {}
  const now = Date.now();
  const item = memory.get(`rate:${key}`);
  const next = !item || item.expires <= now ? { count: 1, expires: now + windowMs } : { ...item, count: item.count + 1 };
  memory.set(`rate:${key}`, next);
  return next.count;
};
