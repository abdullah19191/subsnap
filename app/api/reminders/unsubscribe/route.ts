import {createAdmin} from "@/lib/supabase/admin";
import {verifyUnsub} from "@/lib/email/token";
export const dynamic="force-dynamic";
const page=(t:string,s:number)=>new Response(`<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1"><body style="font-family:system-ui;background:#0a0a0c;color:#fff;display:flex;min-height:100vh;align-items:center;justify-content:center;margin:0"><main style="max-width:420px;padding:24px;text-align:center"><h1>${t}</h1><p style="color:#a1a1aa">You can turn reminders back on any time in SubSnap, under Account and email alerts.</p><a href="/app" style="color:#B6FF3C">Open SubSnap</a></main>`,{status:s,headers:{"content-type":"text/html; charset=utf-8"}});
async function run(req:Request){
 const u=new URL(req.url);const id=u.searchParams.get("u")||"",t=u.searchParams.get("t")||"";
 if(!/^[0-9a-f-]{36}$/i.test(id)||!verifyUnsub(id,t))return page("This link is not valid",400);
 const admin=createAdmin();if(!admin)return page("Not available right now",503);
 const {error}=await admin.from("profiles").update({reminders_enabled:false}).eq("id",id);
 return error?page("Something went wrong",500):page("You are unsubscribed",200)}
export const GET=run;export const POST=run;
