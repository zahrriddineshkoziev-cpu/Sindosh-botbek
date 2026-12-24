require('dotenv').config();
const { Telegraf } = require('telegraf');
const config = require('../src/config');

const bot = new Telegraf(config.BOT_TOKEN, {
  telegram: { webhookReply: false },
});

bot.start(async (ctx) => {
  await ctx.reply('Ishladi ✅');
});

bot.on('text', async (ctx) => {
  await ctx.reply('Xabaring keldi: ' + ctx.message.text);
});

module.exports = async (req, res) => {
  if (req.method === 'GET') {
    return res.status(200).send('SinfdoshBot webhook ishlayapti');
  }
  try {
    let update = req.body;
    if (typeof update === 'string') update = JSON.parse(update);
    await bot.handleUpdate(update);
    return res.status(200).send('OK');
  } catch (err) {
    console.error('Webhook xatolik:', err);
    return res.status(500).send('Error: ' + err.message);
  }
};