import axios from 'axios';
const API = 'http://localhost:3000';

export default async (ctx) => {
  const msg = await ctx.reply('⏳ Menghasilkan QR...');
  try {
    const { data } = await axios.post(`${API}/login`, {});
    if (data.type === 'qr') {
      const { QRCode } = await import('qrcode');
      const qrImg = await QRCode.toBuffer(data.image, { type: 'png', width: 400 });
      await ctx.telegram.editMessageMedia(
        ctx.chat.id,
        msg.message_id,
        null,
        { type: 'photo', media: { source: qrImg } },
        { caption: '📱 Scan QR untuk login WhatsApp' }
      );
    } else if (data.type === 'ready') {
      await ctx.telegram.editMessageText(ctx.chat.id, msg.message_id, null, '✅ Sudah login');
    } else {
      await ctx.telegram.editMessageText(ctx.chat.id, msg.message_id, null, '⏰ Timeout');
    }
  } catch (e) {
    await ctx.telegram.editMessageText(ctx.chat.id, msg.message_id, null, '❌ Gagal');
  }
};