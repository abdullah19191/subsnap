"use client";
import {useEffect,useRef,useState} from "react";
import type {User} from "@supabase/supabase-js";
import {createClient} from "./supabase/client";
import {GUIDES,slugify} from "./guides";
import type {Sub} from "./store";
const UUID=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const guideSlug=(n:string)=>{const s=slugify(n);return GUIDES.some(g=>g.slug===s)?s:null};
// Prices are stored in USD (the app's base currency); the display currency is only a view.
const toRow=(s:Sub,uid:string)=>({id:s.id,user_id:uid,name:s.n,slug:guideSlug(s.n),category:s.c||"Other",price:s.p,currency:"USD",billing_cycle:s.billingCycle,next_renewal_date:s.nextRenewalDate||null,is_free_trial:!!s.isFreeTrial,trial_end_date:s.trialEndDate||null,is_rarely_used:!!s.unused,tag:s.tag==="Work"?"work":"personal",notes:s.notes||null});
const fromRow=(r:any):Sub=>({id:r.id,n:r.name,e:"",c:r.category||"Other",p:Number(r.price),nextRenewalDate:r.next_renewal_date||"",billingCycle:r.billing_cycle==="yearly"?"yearly":"monthly",unused:!!r.is_rarely_used,isFreeTrial:!!r.is_free_trial,trialEndDate:r.trial_end_date||undefined,notes:r.notes||undefined,tag:r.tag==="work"?"Work":"Personal"});
const key=(s:Sub)=>s.n.trim().toLowerCase()+"|"+s.billingCycle;
const OFFLINE="Could not sync. Your data is safe on this device.";
/** Optional cloud layer on top of local-first storage. Does nothing for guests or when Supabase is not configured. */
export function useCloud(user:User|null,subs:Sub[],save:(x:Sub[])=>void,ready:boolean){
 const [prompt,setPrompt]=useState<{local:number;cloud:number}|null>(null);const [status,setStatus]=useState("");
 const synced=useRef(false);const known=useRef<Set<string>>(new Set());const cloudSubs=useRef<Sub[]>([]);const timer=useRef<ReturnType<typeof setTimeout>|null>(null);
 const uid=user?.id;
 const hasLocal=()=>{try{return localStorage.getItem("ss")!==null}catch{return false}};
 const upsert=async(list:Sub[])=>{const sb=createClient();if(!sb||!uid||!list.length)return true;const {error}=await sb.from("subscriptions").upsert(list.map(s=>toRow(s,uid)));return !error};
 // Local rows that are not UUID-keyed were created on this device. Add those the cloud lacks; never overwrite or duplicate.
 const finish=async(local:Sub[],cloud:Sub[])=>{const have=new Set(cloud.map(key));
  const add=local.filter(s=>!UUID.test(s.id)&&!have.has(key(s))).map(s=>({...s,id:crypto.randomUUID()}));
  if(!(await upsert(add))){setStatus(OFFLINE);return}
  const all=[...cloud,...add];known.current=new Set(all.map(s=>s.id));synced.current=true;save(all);setStatus("Synced to your account.")};
 useEffect(()=>{synced.current=false;const sb=createClient();if(!sb||!uid||!ready)return;let alive=true;
  (async()=>{const {data,error}=await sb.from("subscriptions").select("*").eq("user_id",uid);if(!alive)return;
   if(error){setStatus("Cloud sync is unavailable right now. Your data is safe on this device.");return}
   const cloud=(data||[]).map(fromRow);cloudSubs.current=cloud;known.current=new Set(cloud.map(c=>c.id));
   const merged=localStorage.getItem("ssm_"+uid)==="1";
   if(!merged&&hasLocal()&&subs.length>0){setPrompt({local:subs.length,cloud:cloud.length});return}
   try{localStorage.setItem("ssm_"+uid,"1")}catch{}
   await finish(hasLocal()?subs:[],cloud)})();
  return()=>{alive=false}},[uid,ready]); // eslint-disable-line react-hooks/exhaustive-deps
 const merge=async()=>{try{localStorage.setItem("ssm_"+uid,"1")}catch{}setPrompt(null);await finish(subs,cloudSubs.current)};
 const later=()=>{setPrompt(null);setStatus("Cloud sync is paused on this device. Reload the page to merge later.")};
 const saveSync=(x:Sub[])=>{const sb=createClient();if(!sb||!uid||!synced.current){save(x);return}
  const fixed=x.map(s=>UUID.test(s.id)?s:{...s,id:crypto.randomUUID()});save(fixed);
  if(timer.current)clearTimeout(timer.current);
  timer.current=setTimeout(async()=>{const ids=new Set(fixed.map(s=>s.id));const gone=Array.from(known.current).filter(i=>!ids.has(i));
   const ok=await upsert(fixed);let ok2=true;if(gone.length){const {error}=await sb.from("subscriptions").delete().in("id",gone).eq("user_id",uid);ok2=!error}
   if(ok&&ok2){known.current=ids;setStatus("Synced to your account.")}else setStatus(OFFLINE)},600)};
 return{saveSync,prompt,merge,later,status};
}
