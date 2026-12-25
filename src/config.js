// Atrof-muhit sozlamalari
require('dotenv').config();

module.exports = {
  BOT_TOKEN: process.env.BOT_TOKEN,
  BOT_USERNAME: process.env.BOT_USERNAME || 'SinfdoshBot',
  DATABASE_URL: process.env.DATABASE_URL,
  MODERATION_API_URL: process.env.MODERATION_API_URL || '',
  MODERATION_API_KEY: process.env.MODERATION_API_KEY || '',
  CRON_SECRET: process.env.CRON_SECRET || '',
  STICKER_WELCOME: process.env.STICKER_WELCOME || '',
  STICKER_QUIZ: process.env.STICKER_QUIZ || '',
  STICKER_GROUP: process.env.STICKER_GROUP || '',
  STICKER_CORRECT: process.env.STICKER_CORRECT || '',
  TZ: 'Asia/Tashkent'
};