const NodeCache = require('node-cache');

const DOCTORS_CACHE_KEY = 'doctors:all';
const cache = new NodeCache({ stdTTL: 60 });

function get(key) {
  return cache.get(key);
}

function set(key, value, ttl = 60) {
  return cache.set(key, value, ttl);
}

function del(key) {
  return cache.del(key);
}

module.exports = {
  DOCTORS_CACHE_KEY,
  get,
  set,
  del,
};

