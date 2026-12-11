jest.mock('../config/redis', () => ({ get client() { return null; } }));
const cache = require('../services/redisService');
describe('Redis fallback', () => {
  test('stores and retrieves JSON in process memory when Redis is absent', async () => {
    await cache.setJSON('test:key', { total: 3 }, 10);
    await expect(cache.getJSON('test:key')).resolves.toEqual({ total: 3 });
  });
});
