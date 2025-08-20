import { Router } from 'express';
import { getSock, onQR } from '../wa.js';
import QRCode from 'qrcode';

const router = Router();

let qrResolve = null;
onQR(async (qr) => {
  if (qrResolve) {
    const img = await QRCode.toBuffer(qr, { type: 'png', width: 400 });
    qrResolve({ type: 'qr', image: img.toString('base64') });
  }
});

router.post('/login', async (req, res) => {
  const sock = getSock();
  if (sock && sock.user) return res.json({ type: 'ready' });
  return new Promise((resolve) => {
    qrResolve = resolve;
    setTimeout(() => resolve({ type: 'timeout' }), 30_000);
  }).then((out) => res.json(out));
});

export default router;