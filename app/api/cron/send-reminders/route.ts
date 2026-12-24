import {NextResponse} from "next/server";
import {createAdmin} from "@/lib/supabase/admin";
import {dueReminder} from "@/lib/email/due";
import {sendReminder} from "@/lib/email/send-reminder";
import {todayISO} from "@/lib/dates";
import {RATE} from "@/lib/data";
export const dynamic="force-dynamic";
export const maxDuration=60;
const money=(p:number,c:string,cycle:string)=>new Intl.NumberFormat("en-US",{style:"currency",currency:RATE[c]?c:"USD"}).format(p*(RATE[c]||1))+(cycle==="yearly"?" / year":" / month");
const sleep=(ms:number)=>new Promise(r=>setTimeout(r,ms));
export async function GET(req:Request){
 const secret=process.env.CRON_SECRET;
 if(!secret||req.headers.get("authorization")!==`Bearer ${secret}`)return NextResponse.json({error:"Unauthorized"},{status:401});
 const admin=createAdmin();if(!admin||!process.env.RESEND_API_KEY)return NextResponse.json({error:"Not configured"},{status:503});
 const today=todayISO();const out={checked:0,sent:0,skipped:0,errors:0};
 const {data:profiles,error}=await admin.from("profiles").select("id,email,currency,reminder_days_before").eq("reminders_enabled",true).not("email","is",null).limit(1000); // TODO: paginate beyond 1000 users
 if(error||!profiles)return NextResponse.json({...out,errors:1},{status:500});
 for(let i=0;i<profiles.length;i+=100){
  const byId=new Map(profiles.slice(i,i+100).map((p:any)=>[p.id,p]));
  const {data:subs,error:e2}=await admin.from("subscriptions").select("*").in("user_id",Array.from(byId.keys()));
  if(e2||!subs){out.errors++;continue}
  for(const s of subs as any[]){
   out.checked++;const p:any=byId.get(s.user_id);if(!p)continue;
   const due=dueReminder(s,p.reminder_days_before,today);if(!due)continue;
   // Insert-first: the UNIQUE(subscription_id, reminder_type, target_date) constraint makes duplicate sends impossible, even with overlapping runs.
   const {error:le}=await admin.from("reminder_logs").insert({subscription_id:s.id,user_id:s.user_id,reminder_type:due.type,target_date:due.target});
   if(le){if(le.code==="23505")out.skipped++;else out.errors++;continue}
   try{await sendReminder({to:p.email,userId:s.user_id,type:due.type,name:s.name,slug:s.slug,date:due.target,days:due.days,price:money(Number(s.price),p.currency,s.billing_cycle)});out.sent++;await sleep(600)}
   catch{out.errors++;await admin.from("reminder_logs").delete().eq("subscription_id",s.id).eq("reminder_type",due.type).eq("target_date",due.target)}}}
 return NextResponse.json(out)}
