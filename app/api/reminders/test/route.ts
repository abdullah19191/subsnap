import {NextResponse} from "next/server";
import {createServer} from "@/lib/supabase/server";
import {sendReminder} from "@/lib/email/send-reminder";
import {addDays,todayISO} from "@/lib/dates";
export const dynamic="force-dynamic";
const hits=new Map<string,number[]>(); // best-effort limiter (per server instance). Move to the database if abuse appears.
export async function POST(req:Request){
 const o=req.headers.get("origin");if(o&&new URL(o).host!==new URL(req.url).host)return NextResponse.json({error:"Forbidden"},{status:403});
 const sb=createServer();if(!sb||!process.env.RESEND_API_KEY)return NextResponse.json({error:"Email reminders are not configured yet."},{status:503});
 const {data}=await sb.auth.getUser();const u=data.user;if(!u?.email)return NextResponse.json({error:"Please sign in again."},{status:401});
 const now=Date.now();const h=(hits.get(u.id)||[]).filter(t=>now-t<3600000);
 if(h.length>=3||(h.length&&now-h[h.length-1]<30000))return NextResponse.json({error:"Please wait a bit before sending another test."},{status:429});
 hits.set(u.id,[...h,now]);
 try{await sendReminder({to:u.email,userId:u.id,type:"renewal_upcoming",name:"Example Service",date:addDays(todayISO(),3),days:3,price:"$9.99 / month"});return NextResponse.json({ok:true})}
 catch{return NextResponse.json({error:"Could not send the test email."},{status:500})}}
