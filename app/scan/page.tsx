"use client";
import {useState} from "react";
import Link from "next/link";
import {Check,ArrowRight,ArrowLeft,TrendingDown} from "lucide-react";
import {SERVICES} from "@/lib/data";
import {useStore,Nav,Paywall,Sub} from "@/lib/store";
import {ServiceBadge,CatIcon,Disclaimer,card,btn} from "@/lib/ui";
import {addDays,todayISO} from "@/lib/dates";
import {track} from "@/lib/analytics";
export default function Scan(){
 const {save,cur,chCur,fmt,pro}=useStore();
 const [sel,setSel]=useState<string[]>([]);const [step,setStep]=useState(1);const [pw,setPw]=useState(false);const [unused,setUnused]=useState<string[]>([]);
 const chosen=SERVICES.filter(s=>sel.includes(s.n));const total=chosen.reduce((a,s)=>a+s.p,0);
 const tog=(n:string,arr:string[],set:(x:string[])=>void)=>set(arr.includes(n)?arr.filter(x=>x!==n):[...arr,n]);
 const finish=()=>{if(!pro&&chosen.length>5){setPw(true);return}
  save(chosen.map((s,i):Sub=>({id:s.n+i,n:s.n,e:s.e,c:s.c,p:s.p,nextRenewalDate:addDays(todayISO(),(i*5+3)%28+1),billingCycle:"monthly",unused:unused.includes(s.n),tag:"Personal"})));track("scan_completed",{count:chosen.length});setStep(2)};
 const waste=chosen.filter(s=>unused.includes(s.n)).reduce((a,s)=>a+s.p,0);
 const cats=Object.entries(chosen.reduce((m:Record<string,number>,s)=>(m[s.c]=(m[s.c]||0)+s.p,m),{}));const max=Math.max(1,...cats.map(c=>c[1]));
 const idx=step===1?0:step===3?1:2;
 return(<><Nav cur={cur} chCur={chCur}/>{pw&&<Paywall onClose={()=>setPw(false)}/>}
 <main className="mx-auto max-w-5xl px-4 pb-32 pt-6">
  <ol className="mb-6 flex gap-2" aria-label="Progress">{["Select","Review","Result"].map((l,i)=>
   <li key={l} className="flex-1"><div className={`h-1 rounded-full ${i<=idx?"bg-lime":"bg-zinc-800"}`}/><p className={`mt-1.5 text-xs ${i===idx?"text-white":"text-zinc-500"}`}>{l}</p></li>)}</ol>
  {step===1&&<>
   <h1 className="text-2xl font-semibold tracking-tight">Tap what you pay for</h1><p className="mt-1 text-zinc-400">Typical US prices. EUR and GBP are approximate conversions. You can edit dates later.</p>
   <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">{SERVICES.map(s=>{const on=sel.includes(s.n);return(
    <button key={s.n} onClick={()=>{if(!sel.length)track("scan_started");tog(s.n,sel,setSel)}} aria-pressed={on} className={`relative rounded-2xl border p-4 text-left transition active:scale-[.98] ${on?"border-lime/60 bg-lime/5":"border-zinc-800 bg-zinc-900/60 hover:border-zinc-700"}`}>
     {on&&<span className="absolute right-3 top-3 flex h-5 w-5 items-center justify-center rounded-full bg-lime text-black"><Check className="h-3 w-3" strokeWidth={3}/></span>}
     <ServiceBadge name={s.n} category={s.c}/><p className="mt-3 text-sm font-semibold">{s.n}</p><p className="text-xs text-zinc-500">{s.c}</p><p className="mt-1 text-sm tabular-nums text-zinc-300">{fmt(s.p)}<span className="text-zinc-500">/mo</span></p></button>)})}</div>
   <div className="fixed inset-x-0 bottom-0 border-t border-zinc-900 bg-[#0a0a0c]/95 p-4 backdrop-blur" style={{paddingBottom:"max(1rem,env(safe-area-inset-bottom))"}}>
    <div className="mx-auto flex max-w-5xl items-center justify-between gap-4"><div><p className="text-xs text-zinc-500">{sel.length} selected</p><p className="text-xl font-semibold tabular-nums">{fmt(total)}<span className="text-sm font-normal text-zinc-500">/month</span></p></div>
     <button disabled={!sel.length} onClick={()=>setStep(3)} className={`${btn} bg-lime text-black disabled:opacity-40`}>Continue <ArrowRight className="h-4 w-4"/></button></div></div></>}
  {step===3&&<>
   <h1 className="text-2xl font-semibold tracking-tight">Which do you rarely use?</h1><p className="mt-1 text-zinc-400">Tap to mark. We total what you could save.</p>
   <div className="mt-5 space-y-2">{chosen.map(s=>{const u=unused.includes(s.n);return(
    <button key={s.n} onClick={()=>tog(s.n,unused,setUnused)} aria-pressed={u} className={`flex w-full items-center gap-3 rounded-2xl border p-3.5 text-left ${u?"border-rose-500/40 bg-rose-500/5":"border-zinc-800 bg-zinc-900/60"}`}>
     <ServiceBadge name={s.n} category={s.c}/><span className="flex-1 font-medium">{s.n}</span><span className="tabular-nums text-zinc-300">{fmt(s.p)}</span>
     <span className={`flex h-5 w-5 items-center justify-center rounded-full border ${u?"border-rose-400 bg-rose-400 text-black":"border-zinc-700"}`}>{u&&<Check className="h-3 w-3" strokeWidth={3}/>}</span></button>)})}</div>
   <div className="mt-6 flex gap-3"><button onClick={()=>setStep(1)} className={`${btn} border border-zinc-800`}><ArrowLeft className="h-4 w-4"/>Back</button><button onClick={finish} className={`${btn} flex-1 bg-lime text-black`}>See my result</button></div></>}
  {step===2&&<>
   <div className={`${card} p-6`}><p className="text-sm text-zinc-400">You pay</p><p className="text-5xl font-semibold tabular-nums tracking-tight">{fmt(total)}<span className="text-lg font-normal text-zinc-500">/mo</span></p>
    <p className="mt-1 text-sm tabular-nums text-zinc-500">{fmt(total*12)} per year</p>
    {waste>0&&<div className="mt-5 flex items-start gap-3 rounded-xl border border-rose-500/30 bg-rose-500/5 p-4"><TrendingDown className="mt-0.5 h-5 w-5 shrink-0 text-rose-400" aria-hidden="true"/>
     <p className="text-sm text-rose-200"><span className="font-semibold tabular-nums">{fmt(waste)}/month</span> on {unused.length} rarely used {unused.length===1?"subscription":"subscriptions"}, or <span className="font-semibold tabular-nums">{fmt(waste*12)}</span> a year.</p></div>}</div>
   <div className={`${card} mt-4 space-y-4 p-5`}><h2 className="font-semibold">Spend by category</h2>{cats.map(([c,v])=>
    <div key={c}><div className="flex items-center justify-between text-sm"><span className="flex items-center gap-2 text-zinc-300"><CatIcon c={c}/>{c}</span><span className="tabular-nums">{fmt(v)}</span></div>
     <div className="mt-2 h-2 rounded-full bg-zinc-800"><div className="h-2 rounded-full bg-lime" style={{width:v/max*100+"%"}}/></div></div>)}</div>
   <div className="mt-5 grid gap-3 sm:grid-cols-2"><Link href="/cancel-guide" className={`${btn} bg-lime text-black`}>See cancel links</Link><Link href="/app" className={`${btn} border border-zinc-800`}>Open dashboard</Link></div></>}
 <Disclaimer/></main></>)}