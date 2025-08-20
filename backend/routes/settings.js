import { Router } from 'express';
import { getSock } from '../wa.js';
import { get } from '../cache.js';

const router = Router();

function parseTargets(targetRaw, groups) {
  if (targetRaw === 'all') return Object.keys(groups);
  if (targetRaw.includes('-')) {
    const [s, e] = targetRaw.split('-').map(Number);
    return Array.from({ length: e - s + 1 }, (_, i) => Object.keys(groups)[s - 1 + i]);
  }
  return [Object.keys(groups)[Number(targetRaw) - 1]];
}

router.post('/group/settings', async (req, res) => {
  const { setting, action, target } = req.body;
  const sock = getSock();
  const groups = await get('groups');
  const ids = parseTargets(target, groups);
  const out = [];
  for (const id of ids) {
    await new Promise((r) => setTimeout(r, 2000 + Math.random() * 3000));
    await sock.groupSettingUpdate(id, setting);
    out.push({ id: Object.keys(groups).indexOf(id) + 1, ok: true });
  }
  res.json(out);
});

export default router;