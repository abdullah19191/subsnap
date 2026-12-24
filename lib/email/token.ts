import {createHmac,timingSafeEqual} from "node:crypto";
const sign=(id:string)=>createHmac("sha256",process.env.CRON_SECRET||"").update("unsub:"+id).digest("hex");
export const unsubToken=sign;
export function verifyUnsub(id:string,t:string){if(!process.env.CRON_SECRET||!t)return false;const a=Buffer.from(sign(id),"hex"),b=Buffer.from(t,"hex");return a.length===b.length&&timingSafeEqual(a,b)}
