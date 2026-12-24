"use client";
import {useState} from "react";
import {Check} from "lucide-react";
import {ServiceBadge,card} from "./ui";
import {SERVICES} from "./data";
import {useCurrency} from "./currency";
const PICK=["Netflix","Spotify","ChatGPT Plus","Amazon Prime","iCloud+","Gym"];
// Same catalog and prices as the scan, shown in the visitor's saved currency.
const D=PICK.map(n=>SERVICES.find(s=>s.n===n)!).filter(Boolean);
export default function Demo(){
 const {cur,fmt}=useCurrency();
 const [on,setOn]=useState<string[]>(["Netflix","Spotify"]);
 const t=D.filter(d=>on.includes(d.n)).reduce((a,d)=>a+d.p,0);
 return(<div className={`${card} rise p-5`} style={{animationDelay:".1s"}}>
  <p className="text-xs uppercase tracking-wider text-zinc-400">Live demo - tap to select ({cur})</p>
  <p className="mt-3 text-sm text-zinc-400">You pay</p>
  <p key={t+cur} className="pop text-5xl font-semibold tabular-nums tracking-tight">{fmt(t)}<span className="text-lg font-normal text-zinc-400">/mo</span></p>
  <p className="text-sm tabular-nums text-zinc-400">{fmt(t*12)} per year</p>
  <div className="mt-4 grid grid-cols-2 gap-2">{D.map(({n,c,p})=>{const s=on.includes(n);return(
   <button key={n} aria-pressed={s} onClick={()=>setOn(s?on.filter(x=>x!==n):[...on,n])} className={`flex items-center gap-2 rounded-xl border p-2.5 text-left transition active:scale-[.97] ${s?"border-lime/60 bg-lime/5":"border-zinc-800 hover:border-zinc-700"}`}>
    <ServiceBadge name={n} category={c} className="h-9 w-9"/><span className="min-w-0 flex-1"><span className="block truncate text-sm font-medium">{n}</span><span className="text-xs tabular-nums text-zinc-400">{fmt(p)}</span></span>
    {s&&<Check className="h-4 w-4 text-lime" strokeWidth={3} aria-hidden="true"/>}</button>)})}</div></div>)}
