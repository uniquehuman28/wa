import { Telegraf } from 'telegraf';
import loginHandler from './handlers/login.js';
import groupsHandler from './handlers/groups.js';
import manageHandler from './handlers/manage.js';
import inviteHandler from './handlers/invite.js';

const OWNER_ID = parseInt(process.env.OWNER_ID);
const bot = new Telegraf(process.env.BOT_TOKEN);

const onlyOwner = (ctx, next) =>
  ctx.from.id === OWNER_ID ? next() : ctx.reply('❌ Khusus owner.');

bot.start((ctx) => ctx.reply('🤖 Hi, Ini adalah controler bot whatsapp'));
bot.command('login', onlyOwner, loginHandler);
bot.command('list_groups', onlyOwner, groupsHandler);
bot.command('set_info', onlyOwner, manageHandler);
bot.command('rename', onlyOwner, manageHandler);
bot.command('bio', onlyOwner, manageHandler);
bot.on('photo', onlyOwner, manageHandler); // /setpp
bot.command('delpp', onlyOwner, manageHandler);
bot.command('invite', onlyOwner, inviteHandler);
bot.command('group_info', onlyOwner, groupsHandler);

bot.launch();