import "server-only";
import {createClient} from "@supabase/supabase-js";
/** Service-role client. Bypasses RLS. Server routes only (cron, unsubscribe, account deletion). Never import in client code. */
export function createAdmin(){const url=process.env.NEXT_PUBLIC_SUPABASE_URL,key=process.env.SUPABASE_SERVICE_ROLE_KEY;if(!url||!key)return null;
 return createClient(url,key,{auth:{persistSession:false,autoRefreshToken:false}})}
