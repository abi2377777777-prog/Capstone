const Redis = require('ioredis');
let client = null;
let ready = false;
if (process.env.REDIS_URL) {
  client = new Redis(process.env.REDIS_URL, {
    lazyConnect: true, maxRetriesPerRequest: 1,
    retryStrategy: () => null, enableOfflineQueue: false
  });
  client.on('ready', () => { ready = true; });
  client.on('end', () => { ready = false; });
  client.on('error', () => { ready = false; });
  client.connect().catch(() => { ready = false; });
}
module.exports = {
  get client() { return ready ? client : null; },
  isReady: () => ready
};
