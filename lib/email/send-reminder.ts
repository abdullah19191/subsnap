import {Resend} from "resend";
import {SUPPORT_EMAIL,siteUrl} from "../config";
import {unsubToken} from "./token";
export type ReminderInput={to:string;userId:string;type:"trial_ending"|"renewal_upcoming";name:string;slug?:string|null;date:string;days:number;price:string};
const esc=(s:string)=>s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
const when=(d:number)=>d<=0?"today":d===1?"tomorrow":`in ${d} days`;
export function buildReminder(raw:ReminderInput){
 const i={...raw,name:raw.name.replace(/[\r\n\t]+/g," ").trim().slice(0,80)};
 const base=siteUrl();const trial=i.type==="trial_ending";
 const subject=trial?`Your ${i.name} free trial ends ${when(i.days)}`:`${i.name} renews ${when(i.days)} (${i.price})`;
 const unsub=`${base}/api/reminders/unsubscribe?u=${encodeURIComponent(i.userId)}&t=${unsubToken(i.userId)}`;
 const guide=i.slug?`${base}/cancel-guide/${encodeURIComponent(i.slug)}`:null;
 const line=trial?`Your free trial of <b>${esc(i.name)}</b> ends <b>${esc(i.date)}</b> (${when(i.days)}). After that you will be charged <b>${esc(i.price)}</b> unless you cancel.`:`<b>${esc(i.name)}</b> renews on <b>${esc(i.date)}</b> (${when(i.days)}) for <b>${esc(i.price)}</b>.`;
 const btn=(h:string,t:string,p:boolean)=>`<a href="${h}" style="display:inline-block;margin:6px 8px 6px 0;padding:12px 18px;border-radius:10px;font-weight:600;text-decoration:none;${p?"background:#B6FF3C;color:#000":"border:1px solid #d4d4d8;color:#111"}">${t}</a>`;
 const html=`<!doctype html><html><body style="margin:0;background:#f4f4f5;font-family:-apple-system,Segoe UI,Roboto,Arial,sans-serif"><table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:24px 12px"><table role="presentation" width="100%" style="max-width:520px;background:#fff;border-radius:16px;padding:28px"><tr><td>
<p style="margin:0 0 16px;font-size:18px;font-weight:700;color:#111">SubSnap</p><h1 style="margin:0 0 12px;font-size:22px;line-height:1.3;color:#111">${esc(subject)}</h1>
<p style="margin:0 0 20px;font-size:16px;line-height:1.55;color:#3f3f46">${line}</p><div>${guide?btn(guide,`How to cancel ${esc(i.name)}`,trial):""}${btn(base+"/app","Open SubSnap",!trial||!guide)}</div>
<hr style="border:none;border-top:1px solid #e4e4e7;margin:24px 0 14px"><p style="margin:0;font-size:12px;line-height:1.5;color:#71717a">You get this because email reminders are on in your SubSnap account. <a href="${unsub}" style="color:#71717a">Unsubscribe from reminder emails</a>. Questions: ${esc(SUPPORT_EMAIL)}. SubSnap is not affiliated with the services mentioned.</p>
</td></tr></table></td></tr></table></body></html>`;
 const text=`${subject}\n\n${trial?`Your ${i.name} free trial ends ${i.date}. You will be charged ${i.price} unless you cancel.`:`${i.name} renews on ${i.date} for ${i.price}.`}\n${guide?`How to cancel: ${guide}\n`:""}Open SubSnap: ${base}/app\nUnsubscribe: ${unsub}`;
 return{subject,html,text,unsubscribeUrl:unsub}}
export async function sendReminder(i:ReminderInput){
 const key=process.env.RESEND_API_KEY;if(!key)throw new Error("RESEND_API_KEY missing");
 const from=process.env.RESEND_FROM_EMAIL||"SubSnap <onboarding@resend.dev>"; // TODO: set RESEND_FROM_EMAIL to an address on your verified domain
 const m=buildReminder(i);
 const {error}=await new Resend(key).emails.send({from,to:i.to,subject:m.subject,html:m.html,text:m.text,headers:{"List-Unsubscribe":`<${m.unsubscribeUrl}>`,"List-Unsubscribe-Post":"List-Unsubscribe=One-Click"}});
 if(error)throw new Error(error.message)}
