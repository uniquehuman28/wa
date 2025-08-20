import { createClient } from 'redis';
import fs from 'fs';

const USE_REDIS = !!process.env.REDIS_URL;
let client;

if (USE_REDIS) {
  client = createClient({ url: process.env.REDIS_URL });
  await client.connect();
}

export const get = async (key) =>
  USE_REDIS ? await client.get(key) : JSON.parse(fs.existsSync(`./${key}.json`) ? fs.readFileSync(`./${key}.json`) : 'null');

export const set = async (key, val, ttl = 3600) => {
  if (USE_REDIS) return await client.setEx(key, ttl, JSON.stringify(val));
  fs.writeFileSync(`./${key}.json`, JSON.stringify(val));
};

export const del = async (key) => {
  if (USE_REDIS) return await client.del(key);
  if (fs.existsSync(`./${key}.json`)) fs.unlinkSync(`./${key}.json`);
};