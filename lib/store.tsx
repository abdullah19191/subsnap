"use client";
import {useEffect,useState} from "react";
import Link from "next/link";
import {Zap,Lock,X} from "lucide-react";
import {RATE} from "./data";
import {Cycle,todayISO,addDays,parseISO} from "./dates";
import {FREE_ENTITLEMENTS} from "./entitlements";
import {WAITLIST_MAILTO} from "./config";
import {btn} from "./ui";
export type Sub={id:string;n:string;e:string;c:string;p:number;nextRenewalDate:string;billingCycle:Cycle;unused?:boolean;isFreeTrial?:boolean;trialEndDate?:string;notes?:string;tag?:"Personal"|"Work"};
/** Accepts current data, legacy data (static day count `d`) or junk. Never throws, never drops valid subscriptions. */
export function migrate(raw:unknown):Sub[]{
 if(!Array.isArray(raw))return[];const t=todayISO();const out:Sub[]=[];
 raw.forEach((r:any,i:number)=>{try{
  if(!r||typeof r.n!=="string"||!Number.isFinite(+r.p))return;
  const date=typeof r.nextRenewalDate==="string"&&parseISO(r.nextRenewalDate)?r.nextRenewalDate:addDays(t,Number.isFinite(+r.d)?Math.max(0,Math.round(+r.d)):30);
  out.push({id:String(r.id||Date.now()+"-"+i),n:r.n.slice(0,80),e:typeof r.e==="string"?r.e:"",c:typeof r.c==="string"?r.c:"Other",p:+r.p,nextRenewalDate:date,billingCycle:r.billingCycle==="yearly"?"yearly":"monthly",unused:!!r.unused,isFreeTrial:!!r.isFreeTrial&&!!parseISO(r.trialEndDate),trialEndDate:parseISO(r.trialEndDate)?r.trialEndDate:undefined,notes:typeof r.notes==="string"?r.notes.slice(0,200):undefined,tag:r.tag==="Work"?"Work":"Personal"})}catch{}});
 return out}
const demo=():Sub[]=>{const t=todayISO();return[{id:"1",n:"Netflix",e:"",c:"Streaming",p:15.49,nextRenewalDate:addDays(t,3),billingCycle:"monthly"},{id:"2",n:"Spotify",e:"",c:"Music",p:11.99,nextRenewalDate:addDays(t,12),billingCycle:"monthly"},{id:"3",n:"ChatGPT Plus",e:"",c:"AI",p:20,nextRenewalDate:addDays(t,20),billingCycle:"monthly"}]};
export function useStore(){
 const [subs,setSubs]=useState<Sub[]>([]);const [cur,setCur]=useState("USD");const [today,setToday]=useState(todayISO());
 useEffect(()=>{
  try{const raw=localStorage.getItem("ss");
   if(raw===null)setSubs(demo());
   else{const parsed=JSON.parse(raw);const m=migrate(parsed);setSubs(m);if(JSON.stringify(parsed)!==JSON.stringify(m))localStorage.setItem("ss",JSON.stringify(m))}
   const c=localStorage.getItem("ssc");if(c&&RATE[c])setCur(c)}catch{setSubs(demo())}
  const t=setInterval(()=>setToday(todayISO()),60000);return()=>clearInterval(t)},[]);
 const save=(x:Sub[])=>{setSubs(x);try{localStorage.setItem("ss",JSON.stringify(x))}catch{}};
 const chCur=(c:string)=>{setCur(c);try{localStorage.setItem("ssc",c)}catch{}};
 const fmt=(v:number)=>new Intl.NumberFormat("en-US",{style:"currency",currency:cur}).format(v*RATE[cur]);
 return {subs,save,cur,chCur,fmt,pro:FREE_ENTITLEMENTS.pro,today};
}
export function Confirm({title,body,label,onYes,onNo}:{title:string;body:string;label:string;onYes:()=>void;onNo:()=>void}){return(
 <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-4 backdrop-blur-sm sm:items-center" onClick={onNo} role="alertdialog" aria-modal="true" aria-label={title}>
  <div className="w-full max-w-sm rounded-3xl border border-zinc-800 bg-zinc-900 p-6" onClick={e=>e.stopPropagation()}>
   <h2 className="text-xl font-semibold">{title}</h2><p className="mt-2 text-zinc-400">{body}</p>
   <div className="mt-5 flex gap-3"><button onClick={onNo} className={`${btn} flex-1 border border-zinc-700`}>Cancel</button><button onClick={onYes} className={`${btn} flex-1 bg-rose-500 text-white`}>{label}</button></div></div></div>)}
export function Paywall({onClose}:{onClose:()=>void}){return(
 <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-4 backdrop-blur-sm sm:items-center" onClick={onClose} role="dialog" aria-modal="true">
  <div className="relative w-full max-w-sm rounded-3xl border border-zinc-800 bg-zinc-900 p-6 text-center" onClick={e=>e.stopPropagation()}>
   <button onClick={onClose} aria-label="Close" className="absolute right-4 top-4 text-zinc-500 hover:text-white"><X className="h-5 w-5"/></button>
   <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-lime/10 text-lime"><Lock className="h-6 w-6"/></div>
   <h2 className="mt-4 text-2xl font-semibold tracking-tight">Free plan limit reached</h2>
   <p className="mt-2 text-zinc-400">Free tracks 5 subscriptions. Pro (unlimited) is coming soon.</p>
   <p className="my-5 text-4xl font-semibold tabular-nums text-lime">$29<span className="text-base font-normal text-zinc-400">/year</span></p>
   <p className="text-sm text-zinc-500">About $2.42/month, billed yearly.</p>
   <a href={WAITLIST_MAILTO} className={`${btn} mt-5 w-full bg-lime text-black hover:brightness-95`}>Join the Pro waitlist</a>
   <button onClick={onClose} className="mt-3 text-sm text-zinc-500 hover:text-zinc-300">Not now</button>
  </div></div>)}
export function Nav({cur,chCur}:{cur:string;chCur:(c:string)=>void}){return(
 <header className="sticky top-0 z-40 border-b border-zinc-900 bg-[#0a0a0c]/90 backdrop-blur">
  <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-y-2 px-4 py-3">
   <Link href="/" className="flex items-center gap-2 text-lg font-semibold tracking-tight"><span className="flex h-8 w-8 items-center justify-center rounded-lg bg-lime text-black"><Zap className="h-4 w-4" aria-hidden="true"/></span>SubSnap</Link>
   <nav className="order-last flex w-full gap-5 text-sm text-zinc-400 sm:order-none sm:w-auto"><Link href="/scan" className="hover:text-white">Scan</Link><Link href="/app" className="hover:text-white">Dashboard</Link><Link href="/cancel-guide" className="hover:text-white">Cancel guide</Link><Link href="/pricing" className="hover:text-white">Pricing</Link></nav>
   <div className="flex rounded-lg border border-zinc-800 p-0.5" role="group" aria-label="Currency">{["USD","EUR","GBP"].map(c=>
    <button key={c} onClick={()=>chCur(c)} aria-pressed={cur===c} className={`rounded-md px-2.5 py-1 text-xs font-medium ${cur===c?"bg-zinc-800 text-white":"text-zinc-500 hover:text-zinc-300"}`}>{c}</button>)}</div>
  </div></header>)}
