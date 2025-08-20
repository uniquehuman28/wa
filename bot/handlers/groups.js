import axios from 'axios';
const API = 'http://localhost:3000';

export default async (ctx) => {
  if (ctx.message.text.startsWith('/group_info')) {
    const idx = ctx.message.text.split(' ')[1];
    const { data: groups } = await axios.get(`${API}/groups`);
    const g = groups[parseInt(idx) - 1];
    const { data } = await axios.get(`${API}/group/${g.id}`);
    return ctx.reply(`📌 Nama: ${data.name}
👥 Anggota: ${data.size}
⏳ Pending: ${data.pending}
🔗 Link: ${data.link || '-'}
👑 Status: ${data.isAdmin ? 'Admin' : 'Anggota'}`);
  }

  const { data } = await axios.get(`${API}/groups`);
  let txt = '📋 Daftar Grup:\n';
  data.forEach((g, i) => {
    txt += `${i + 1}. ${g.name}
   👥 Anggota: ${g.size}
   ⏳ Pending: ${g.pending}
   🔗 Link: ${g.link || '-'}
   👑 Status: ${g.isAdmin ? 'Admin' : 'Anggota'}\n\n`;
  });
  ctx.reply(txt);
};