"use client";
import {useEffect,useState} from "react";
import type {User} from "@supabase/supabase-js";
import {Cloud,LogOut,Send,Trash2,X} from "lucide-react";
import {createClient} from "./supabase/client";
import {Confirm} from "./store";
import {Modal,useTitleId} from "./modal";
import {card,btn} from "./ui";
export type Profile={email:string|null;reminders_enabled:boolean;reminder_days_before:number};
export function useAccount(){
 const [user,setUser]=useState<User|null>(null);const [loading,setLoading]=useState(true);
 useEffect(()=>{const sb=createClient();if(!sb){setLoading(false);return}
  sb.auth.getSession().then(({data})=>{setUser(data.session?.user??null);setLoading(false)});
  const {data:l}=sb.auth.onAuthStateChange((_e,s)=>setUser(s?.user??null));return()=>l.subscription.unsubscribe()},[]);
 return{user,loading};
}
export function SignInModal({onClose}:{onClose:()=>void}){
 const tid=useTitleId();const [email,setEmail]=useState("");const [state,setState]=useState<"idle"|"sending"|"sent"|"error">("idle");const [err,setErr]=useState("");
 const send=async()=>{const sb=createClient();const e=email.trim();if(!sb||!/^\S+@\S+\.\S+$/.test(e)){setErr("Enter a valid email address.");setState("error");return}
  setState("sending");const {error}=await sb.auth.signInWithOtp({email:e,options:{emailRedirectTo:`${location.origin}/auth/callback?next=/app`}});
  if(error){setErr("Could not send the link. Please try again in a minute.");setState("error")}else setState("sent")};
 return(<Modal onClose={onClose} titleId={tid} initialFocus="input[type=email]">
   <button onClick={onClose} aria-label="Close" className="absolute right-4 top-4 text-zinc-400 hover:text-white"><X className="h-5 w-5"/></button>
   <h2 id={tid} className="pr-8 text-xl font-semibold">Sign in to sync and get email alerts</h2>
   {state==="sent"?<p className="mt-3 text-zinc-300" role="status">Check your inbox for a sign-in link. Open it in this same browser. No password needed.</p>:<>
    <p className="mt-2 text-sm text-zinc-400">We email you a one-time link. Guest mode stays fully local, and you can keep using SubSnap without an account.</p>
    <input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" aria-label="Email address" autoComplete="email" className="mt-4 w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3 py-3 outline-none focus:border-lime/60"/>
    {state==="error"&&<p className="mt-2 text-sm text-rose-300" role="alert">{err}</p>}
    <button onClick={send} disabled={state==="sending"} className={`${btn} mt-4 w-full bg-lime text-black disabled:opacity-60`}>{state==="sending"?"Sending...":"Email me a sign-in link"}</button></>}
  </Modal>)}
export function SignInPrompt(){const [open,setOpen]=useState(false);return(<section className={`${card} p-4`}>
 <h2 className="flex items-center gap-2 font-semibold"><Cloud className="h-4 w-4 text-lime" aria-hidden="true"/>Sync across devices and get email alerts</h2>
 <p className="mt-1 text-sm text-zinc-400">Optional. Sign in with a magic link to back up your list and get emails before renewals and when free trials end. Without an account, everything stays on this device.</p>
 <button onClick={()=>setOpen(true)} className={`${btn} mt-3 px-4 py-2 text-sm bg-lime text-black`}>Sign in to sync and enable email alerts</button>
 {open&&<SignInModal onClose={()=>setOpen(false)}/>}</section>)}
export function AccountPanel({user}:{user:User}){
 const [p,setP]=useState<Profile|null>(null);const [msg,setMsg]=useState("");const [del,setDel]=useState(false);const [busy,setBusy]=useState(false);
 useEffect(()=>{createClient()?.from("profiles").select("email,reminders_enabled,reminder_days_before").eq("id",user.id).maybeSingle().then(({data})=>setP(data as Profile|null))},[user.id]);
 const upd=async(patch:Partial<Profile>)=>{const sb=createClient();if(!sb||!p)return;setP({...p,...patch});const {error}=await sb.from("profiles").update(patch).eq("id",user.id);setMsg(error?"Could not save. Please try again.":"Saved.")};
 const post=async(url:string)=>{setBusy(true);try{const r=await fetch(url,{method:"POST"});const j=await r.json().catch(()=>({}));return{ok:r.ok,j}}finally{setBusy(false)}};
 const test=async()=>{const {ok,j}=await post("/api/reminders/test");setMsg(ok?"Test email sent. Check your inbox.":(j.error||"Could not send."))};
 const out=async()=>{await createClient()?.auth.signOut()};
 const rm=async()=>{const {ok,j}=await post("/api/account/delete");setDel(false);if(ok){localStorage.removeItem("ssm_"+user.id);await createClient()?.auth.signOut()}else setMsg(j.error||"Could not delete the account.")};
 const sm="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 px-2.5 py-1.5 text-xs text-zinc-300 hover:bg-zinc-800 disabled:opacity-50";
 return(<section className={`${card} p-4`}><h2 className="font-semibold">Account and email alerts</h2><p className="mt-1 truncate text-sm text-zinc-400">Signed in as {user.email}</p>
  {p?<div className="mt-3 space-y-3 text-sm">
   <label className="flex items-center justify-between gap-3"><span>Email reminders</span><input type="checkbox" checked={p.reminders_enabled} onChange={e=>upd({reminders_enabled:e.target.checked})}/></label>
   <label className="flex items-center justify-between gap-3"><span>Remind me before a renewal</span><select value={p.reminder_days_before} onChange={e=>upd({reminder_days_before:+e.target.value})} className="rounded-lg border border-zinc-800 bg-zinc-950 px-2 py-1.5 text-xs">{[1,2,3,7].map(d=><option key={d} value={d}>{d} day{d>1?"s":""}</option>)}</select></label>
   <p className="text-xs text-zinc-400">Free trials always get a reminder 2 days before they end, and again on the day if still active.</p></div>:<p className="mt-3 text-sm text-zinc-400">Loading your settings...</p>}
  <div className="mt-3 flex flex-wrap gap-2"><button onClick={test} disabled={busy} className={sm}><Send className="h-3.5 w-3.5"/>Send test reminder</button><button onClick={out} className={sm}><LogOut className="h-3.5 w-3.5"/>Sign out</button><button onClick={()=>setDel(true)} className={`${sm} border-rose-900/60 text-rose-300`}><Trash2 className="h-3.5 w-3.5"/>Delete account</button></div>
  <p className="mt-2 min-h-[1rem] text-xs text-zinc-400" role="status">{msg}</p>
  {del&&<Confirm title="Delete your account?" body="This permanently deletes your account, synced subscriptions and reminder settings. Data on this device is not touched." label="Delete account" onNo={()=>setDel(false)} onYes={rm}/>}</section>)}
