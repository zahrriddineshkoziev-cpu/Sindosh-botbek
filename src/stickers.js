const config = require('./config');

// ctx bilan yuborish (lichkada)
async function sendSticker(ctx, fileId) {
  if (!fileId) return;
  try { await ctx.replyWithSticker(fileId); } catch (e) {}
}
// telegram + chatId bilan yuborish (guruhda)
async function sendStickerTo(telegram, chatId, fileId) {
  if (!fileId) return;
  try { await telegram.sendSticker(chatId, fileId); } catch (e) {}
}

module.exports = {
  welcome: (ctx) => sendSticker(ctx, config.STICKER_WELCOME),          // Salom!
  group: (telegram, chatId) => sendStickerTo(telegram, chatId, config.STICKER_GROUP),   // Xush kelibsiz!
  quiz: (telegram, chatId) => sendStickerTo(telegram, chatId, config.STICKER_QUIZ),     // Boshlaymiz!
  correct: (telegram, chatId) => sendStickerTo(telegram, chatId, config.STICKER_CORRECT) // Zo'r!
};
