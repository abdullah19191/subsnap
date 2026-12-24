import {createServerClient} from "@supabase/ssr";
import {cookies} from "next/headers";
import {supabaseConfigured} from "./env";
export function createServer(){if(!supabaseConfigured)return null;const store=cookies();
 return createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!,process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,{cookies:{getAll:()=>store.getAll(),setAll:list=>{try{list.forEach(({name,value,options})=>store.set(name,value,options))}catch{}}}})}
