// /start va asosiy menyu
const { Markup } = require('telegraf');
const { q } = require('../db');
const keyboards = require('../keyboards');
const stickers = require('../stickers');

module.exports = (bot) => {
  // Stiker yuborsangiz, uning file_id sini qaytaradi (Vercel uchun kerak)
  bot.on('sticker', async (ctx) => {
    if (ctx.chat.type !== 'private') return;
    await ctx.reply('file_id:\n' + ctx.message.sticker.file_id);
  });

  bot.start(async (ctx) => {
    try {
      const userId = ctx.from.id;
      const username = ctx.from.username || null;
      const firstName = ctx.from.first_name || 'Foydalanuvchi';

      // Foydalanuvchini saqlash
      await q(
        `INSERT INTO users (telegram_id, username, first_name)
         VALUES ($1, $2, $3)
         ON CONFLICT (telegram_id)
         DO UPDATE SET username = $2, first_name = $3`,
        [userId, username, firstName]
      );

      // Foydalanuvchi guruh qo'shganmi tekshir
      const gr = await q(
        `SELECT COUNT(*) as cnt FROM groups WHERE owner_id = $1`,
        [userId]
      );
      const groupCount = Number(gr.rows[0]?.cnt || 0);

      await stickers.welcome(ctx);
      if (groupCount === 0) {
        // Hali guruh qo'shmagan - guruhga qo'shishni taklif qilish
        await ctx.reply(
          `Assalomu alaykum, ${firstName}! 👋\n\n` +
          `Men *SinfdoshBot*man 😊 Sinfdoshlaringiz bilan birga dars jadvali, ` +
          `so'rovnoma va viktorina o'tkazishda yordam beraman 🎒\n\n` +
          `Boshlash uchun meni sinf guruhingizga qo'shing, qolgani o'zimdan 👇`,
          {
            parse_mode: 'Markdown',
            ...keyboards.addToGroupKeyboard()
          }
        );
      } else {
        // Guruh bor - asosiy menyu
        await ctx.reply(
          `Assalomu alaykum, ${firstName}! 👋\n\n` +
          `Qaytganingizdan xursandman! Sizda ${groupCount} ta guruh bor 🎉\n` +
          `Quyidagi menyudan kerakli bo'limni tanlang:`,
          keyboards.mainMenu
        );
      }
    } catch (e) {
      console.error('/start xatolik:', e);
      await ctx.reply('❌ Xatolik yuz berdi. Qayta urinib ko\'ring.').catch(() => {});
    }
  });
};