const {Telegraf}=require('telegraf');const config=require('../src/config');
const schedule=require('../src/cron/scheduleReminders');const rating=require('../src/cron/ratingCron');const cleanup=require('../src/cron/titleCleanup');
module.exports=async(req,res)=>{
 if(config.CRON_SECRET && req.query.key!==config.CRON_SECRET) return res.status(403).json({ok:false});
 const now=new Date(new Date().toLocaleString('en-US',{timeZone:'Asia/Tashkent'}));
 const h=now.getHours(),m=now.getMinutes(),d=now.getDay();const bot=new Telegraf(config.BOT_TOKEN);const done=[];
 try{
  if(m===0){await cleanup.runCleanup();done.push('cleanup');}
  if(h===7&&m===0){await schedule.sendTodaySchedule(bot);done.push('today');}
  if(h===17&&m===0){await schedule.sendTomorrowSchedule(bot);done.push('tomorrow');}
  if(d===1&&h===9&&m===0){await rating.runRating(bot);done.push('rating');}
  return res.status(200).json({ok:true,time:`${h}:${String(m).padStart(2,'0')}`,done});
 }catch(e){return res.status(500).json({ok:false,error:e.message});}
};
