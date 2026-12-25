const { Telegraf } = require('telegraf');
const config = require('../src/config');
const { q } = require('../src/db');
const schedule = require('../src/cron/scheduleReminders');
const rating = require('../src/cron/ratingCron');
const cleanup = require('../src/cron/titleCleanup');
const pollHandler = require('../src/handlers/poll');

module.exports = async (req, res) => {
  if (config.CRON_SECRET && req.query.key !== config.CRON_SECRET) {
    return res.status(403).json({ ok: false });
  }
  const now = new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Tashkent' }));
  const h = now.getHours(), m = now.getMinutes(), d = now.getDay();
  const bot = new Telegraf(config.BOT_TOKEN);
  const done = [];
  try {
    // 30 daqiqa o'tgan, statistikasi chiqmagan so'rovnomalar
    const due = await q(
      `SELECT id, group_id FROM polls
       WHERE stats_sent_at IS NULL AND closed_at IS NULL
         AND created_at <= NOW() - INTERVAL '30 minutes'`
    ).catch(() => ({ rows: [] }));
    for (const p of due.rows) {
      await pollHandler.sendPollStats(bot.telegram, p.id, p.group_id, false);
      done.push('poll_stats:' + p.id);
    }
    if (m === 0) { await cleanup.runCleanup(); done.push('cleanup'); }
    if (h === 7 && m === 0) { await schedule.sendTodaySchedule(bot); done.push('today'); }
    if (h === 17 && m === 0) { await schedule.sendTomorrowSchedule(bot); done.push('tomorrow'); }
    if (d === 1 && h === 9 && m === 0) { await rating.runRating(bot); done.push('rating'); }
    return res.status(200).json({ ok: true, time: `${h}:${String(m).padStart(2, '0')}`, done });
  } catch (e) {
    return res.status(500).json({ ok: false, error: e.message });
  }
};
