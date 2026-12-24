const {Telegraf}=require('telegraf');const config=require('../src/config');
module.exports=async(req,res)=>{try{const bot=new Telegraf(config.BOT_TOKEN);const url='https://'+req.headers.host+'/api/webhook';const ok=await bot.telegram.setWebhook(url,{drop_pending_updates:true});return res.status(200).json({ok,webhook:url});}catch(e){return res.status(500).json({ok:false,error:e.message});}};
