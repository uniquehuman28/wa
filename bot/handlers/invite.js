import axios from 'axios';
const API = 'http://localhost:3000';

function parseTarget(raw) {
  if (raw === 'all') return 'all';
  if (raw.includes('-')) return raw;
  return Number(raw);
}

export default async (ctx) => {
  const [cmd, idxRaw, number] = ctx.message.text.split(' ');

  // /invite 1 628xxxx
  if (cmd === '/invite') {
    const idx = Number(idxRaw);
    const { data: groups } = await axios.get(`${API}/groups`);
    const group = groups[idx - 1];
    await axios.post(`${API}/group/invite`, { group_id: group.id, number });
    return ctx.reply(`✅ ${number} diinvite ke grup ${idx}`);
  }

  // NEW: /kick 1 628xxxx
  if (cmd === '/kick') {
    const idx = Number(idxRaw);
    const { data: groups } = await axios.get(`${API}/groups`);
    const group = groups[idx - 1];
    await axios.post(`${API}/group/kick`, { group_id: group.id, number });
    return ctx.reply(`✅ ${number} dikick dari grup ${idx}`);
  }
};