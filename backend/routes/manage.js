import { Router } from 'express';
import { getSock } from '../wa.js';
import { get } from '../cache.js';

const router = Router();

router.post('/group/rename', async (req, res) => {
  const { group_id, new_name } = req.body;
  const sock = getSock();
  await sock.groupUpdateSubject(group_id, new_name);
  res.json({ ok: true });
});

router.post('/group/description', async (req, res) => {
  const { group_id, description } = req.body;
  const sock = getSock();
  await sock.groupUpdateDescription(group_id, description);
  res.json({ ok: true });
});

router.post('/group/picture', async (req, res) => {
  const { group_id, action, image } = req.body;
  const sock = getSock();
  if (action === 'delete') {
    await sock.groupRemovePicture(group_id);
  } else {
    await sock.groupSetPicture(group_id, Buffer.from(image, 'base64'));
  }
  res.json({ ok: true });
});

// NEW: leave group
router.post('/group/out', async (req, res) => {
  const { group_id } = req.body;
  const sock = getSock();
  await sock.groupLeave(group_id);
  res.json({ ok: true });
});

// NEW: kick member
router.post('/group/kick', async (req, res) => {
  const { group_id, number } = req.body;
  const sock = getSock();
  await sock.groupRemove(group_id, [`${number}@s.whatsapp.net`]);
  res.json({ ok: true });
});

export default router;