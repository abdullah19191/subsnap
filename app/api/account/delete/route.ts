import {NextResponse} from "next/server";
import {createServer} from "@/lib/supabase/server";
import {createAdmin} from "@/lib/supabase/admin";
export const dynamic="force-dynamic";
export async function POST(req:Request){
 const o=req.headers.get("origin");if(o&&new URL(o).host!==new URL(req.url).host)return NextResponse.json({error:"Forbidden"},{status:403});
 const sb=createServer(),admin=createAdmin();if(!sb||!admin)return NextResponse.json({error:"Not configured"},{status:503});
 const {data}=await sb.auth.getUser();if(!data.user)return NextResponse.json({error:"Please sign in again."},{status:401});
 const {error}=await admin.auth.admin.deleteUser(data.user.id); // cascades to profiles, subscriptions and reminder_logs
 return error?NextResponse.json({error:"Could not delete the account."},{status:500}):NextResponse.json({ok:true})}
