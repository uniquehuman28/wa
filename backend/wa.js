import makeWASocket, { DisconnectReason, useMultiFileAuthState } from '@whiskeysockets/baileys';
import pino from 'pino';
import { set, del } from './cache.js';

let sock;
let qrCb = null;

export function onQR(callback) {
  qrCb = callback;
}

export async function startSock() {
  const { state, saveCreds } = await useMultiFileAuthState('./auth');
  sock = makeWASocket({
    auth: state,
    logger: pino({ level: 'silent' }),
    printQRInTerminal: false,
  });

  sock.ev.on('creds.update', saveCreds);
  sock.ev.on('connection.update', (c) => {
    if (c.qr && qrCb) qrCb(c.qr);
    if (c.connection === 'close') {
      const shouldReconnect = c.lastDisconnect?.error?.output?.statusCode !== DisconnectReason.loggedOut;
      del('sock');
      if (shouldReconnect) startSock();
    } else if (c.connection === 'open') {
      del('qr');
      set('sock', true);
    }
  });
}

export const getSock = () => sock;