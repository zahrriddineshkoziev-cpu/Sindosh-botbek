// Unvonlarni tozalash (har soatda)
const cron = require('node-cron');
const { cleanupExpiredTitles } = require('../services/titles');

async function runCleanup() {
    try {
      const cnt = await cleanupExpiredTitles();
      if (cnt > 0) console.log(`🧹 ${cnt} ta muddati o'tgan unvon tozalandi`);
    } catch (e) {
      console.error('titleCleanup xatolik:', e);
    }
}
module.exports=()=>{cron.schedule('0 * * * *',runCleanup,{timezone:'Asia/Tashkent'});};
module.exports.runCleanup=runCleanup;