const config=require('./config');
async function sendSticker(ctx,fileId){ if(!fileId) return; try{ await ctx.replyWithSticker(fileId); }catch(e){} }
module.exports={welcome:(ctx)=>sendSticker(ctx,config.STICKER_WELCOME),quiz:(ctx)=>sendSticker(ctx,config.STICKER_QUIZ)};
