import {NextResponse} from "next/server";
import {createHmac,timingSafeEqual} from "node:crypto";
export const runtime="nodejs";
export const dynamic="force-dynamic";
// Placeholder for a Merchant of Record webhook. Fails closed: with no secret configured it processes nothing.
// Header + scheme below follow Lemon Squeezy (HMAC-SHA256 hex of the raw body). TODO: confirm against their docs,
// or replace with Paddle's "Paddle-Signature" scheme if you choose Paddle.
export async function POST(req:Request){
 const secret=process.env.BILLING_WEBHOOK_SECRET;
 if(!secret)return NextResponse.json({error:"Billing not configured"},{status:503});
 const raw=await req.text();
 const expected=Buffer.from(createHmac("sha256",secret).update(raw).digest("hex"),"hex");
 const given=Buffer.from(req.headers.get("x-signature")||"","hex");
 if(given.length!==expected.length||!timingSafeEqual(given,expected))return NextResponse.json({error:"Invalid signature"},{status:401});
 let event:unknown;try{event=JSON.parse(raw)}catch{return NextResponse.json({error:"Bad payload"},{status:400})}
 // TODO: map subscription_created / updated / cancelled / expired to an entitlement row keyed by YOUR user id
 // (passed as checkout custom data). Make it idempotent by event id. Never trust client-sent plan data.
 void event;
 return NextResponse.json({received:true});
}
