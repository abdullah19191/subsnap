import {NextResponse} from "next/server";
import {createServer} from "@/lib/supabase/server";
export const dynamic="force-dynamic";
export async function GET(req:Request){
 const u=new URL(req.url);const code=u.searchParams.get("code");let next=u.searchParams.get("next")||"/app";
 if(!next.startsWith("/")||next.startsWith("//"))next="/app";
 const sb=createServer();
 if(sb&&code){const {error}=await sb.auth.exchangeCodeForSession(code);if(!error)return NextResponse.redirect(new URL(next,u.origin))}
 return NextResponse.redirect(new URL("/app?auth=failed",u.origin))}
