import axios from 'axios';
const API = 'http://localhost:3000';

function parseTarget(raw) {
  if (raw === 'all') return 'all';
  if (raw.includes('-')) return raw;
  return Number(raw);
}

export default async (ctx) => {
  const txt = ctx.message.text || ctx.message.caption || '';
  const [cmd, ...rest] = txt.split(' ');
  const arg1 = rest[0];
  const arg2 = rest.slice(1).join(' ');

  // /set_info on 1-20
  if (cmd === '/set_info') {
    const { data } = await axios.post(`${API}/group/settings`, {
      setting: 'announcement',
      action: arg1 === 'on',
      target: parseTarget(arg2),
    });
    let out = '';
    data.forEach((r) => (out += `✅ Grup ${r.id}: setting diubah\n`));
    return ctx.reply(out);
  }

  // /rename 1 Nama Baru
  if (cmd === '/rename') {
    const idx = Number(arg1);
    const { data: groups } = await axios.get(`${API}/groups`);
    const group = groups[idx - 1];
    await axios.post(`${API}/group/rename`, { group_id: group.id, new_name: arg2 });
    return ctx.reply(`✅ Grup ${idx} diganti nama`);
  }

  // /bio 1 deskripsi baru
  if (cmd === '/bio') {
    const idx = Number(arg1);
    const { data: groups } = await axios.get(`${API}/groups`);
    const group = groups[idx - 1];
    await axios.post(`${API}/group/description`, { group_id: group.id, description: arg2 });
    return ctx.reply(`✅ Deskripsi grup ${idx} diubah`);
  }

  // /setpp 1 (photo)
  if (cmd === '/setpp' && ctx.message.photo) {
    const idx = Number(arg1);
    const { data: groups } = await axios.get(`${API}/groups`);
    const group = groups[idx - 1];
    const file = await ctx.telegram.getFileLink(ctx.message.photo.pop().file_id);
    const img = await axios.get(file.href, { responseType: 'arraybuffer' });
    await axios.post(`${API}/group/picture`, {
      group_id: group.id,
      image: Buffer.from(img.data).toString('base64'),
    });
    return ctx.reply(`✅ Foto grup ${idx} diubah`);
  }

  // /delpp 1
  if (cmd === '/delpp') {
    const idx = Number(arg1);
    const { data: groups } = await axios.get(`${API}/groups`);
    const group = groups[idx - 1];
    await axios.post(`${API}/group/picture`, { group_id: group.id, action: 'delete' });
    return ctx.reply(`✅ Foto grup ${idx} dihapus`);
  }

  // NEW: /out 1-20 / out all
  if (cmd === '/out') {
    const target = parseTarget(arg1);
    const { data: groups } = await axios.get(`${API}/groups`);
    const ids = target === 'all' ? Object.keys(groups) :
      (typeof target === 'string' && target.includes('-') ?
        target.split('-').map((_, i, arr) => Object.keys(groups)[Number(arr[0]) - 1 + i]) :
        [Object.keys(groups)[Number(target) - 1]]);
    for (const id of ids) {
      await axios.post(`${API}/group/out`, { group_id: id });
    }
    return ctx.reply(`✅ Keluar dari ${ids.length} grup`);
  }
};