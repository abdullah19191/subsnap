import {createBrowserClient} from "@supabase/ssr";
import {supabaseConfigured} from "./env";
let c:ReturnType<typeof createBrowserClient>|null=null;
/** Browser client, or null when Supabase is not configured (guest mode keeps working). */
export function createClient(){if(!supabaseConfigured)return null;if(!c)c=createBrowserClient(process.env.NEXT_PUBLIC_SUPABASE_URL!,process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);return c}
