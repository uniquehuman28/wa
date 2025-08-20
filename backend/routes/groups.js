import { Router } from 'express';
import { getSock } from '../wa.js';
import { set } from '../cache.js';

const router = Router();

router.get('/groups', async (req, res) => {
  const sock = getSock();
  if (!sock) return res.status(500).json({ error: 'Not connected' });
  const groups = await sock.groupFetchAllParticipating();
  await set('groups', groups);
  res.json(
    Object.values(groups).map((g) => ({
      id: g.id,
      name: g.subject,
      size: g.participants.length,
      pending: g.participants.filter((p) => p.isAdmin === null).length,
      link: g.invite || null,
      isAdmin: g.participants.find((p) => p.id.includes(sock.user.id))?.isAdmin,
    }))
  );
});

router.get('/group/:id', async (req, res) => {
  const sock = getSock();
  const groups = await sock.groupFetchAllParticipating();
  const g = groups[req.params.id];
  if (!g) return res.status(404).json({ error: 'Group not found' });
  res.json({
    name: g.subject,
    size: g.participants.length,
    pending: g.participants.filter((p) => p.isAdmin === null).length,
    link: g.invite || null,
    isAdmin: g.participants.find((p) => p.id.includes(sock.user.id))?.isAdmin,
  });
});

export default router;