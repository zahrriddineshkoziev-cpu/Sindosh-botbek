const { Telegraf } = require('telegraf');
const config = require('../src/config');

module.exports = async (req, res) => {
  try {
    const bot = new Telegraf(config.BOT_TOKEN);
    const me = await bot.telegram.getMe();
    const url = 'https://' + req.headers.host + '/api/webhook';
    const ok = await bot.telegram.setWebhook(url, {
      drop_pending_updates: true,
      allowed_updates: ['message', 'callback_query', 'my_chat_member', 'chat_member']
    });
    const info = await bot.telegram.getWebhookInfo();
    return res.status(200).json({ ok, bot: '@' + me.username, webhook: url, info });
  } catch (e) {
    return res.status(500).json({ ok: false, error: e.message });
  }
};