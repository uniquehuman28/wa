import { Router } from 'express';
import { getSock } from '../wa.js';

const router = Router();

router.post('/group/invite', async (req, res) => {
  const { group_id, number } = req.body;
  const sock = getSock();
  await sock.groupAdd(group_id, [`${number}@s.whatsapp.net`]);
  res.json({ ok: true });
});

export default router;