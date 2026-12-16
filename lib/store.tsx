"use client";
import {useEffect,useState} from "react";
import Link from "next/link";
import {Zap,Lock,X} from "lucide-react";
import {RATE,SYM} from "./data";
import {btn} from "./ui";
export type Sub={id:string;n:string;e:string;c:string;p:number;d:number;unused?:boolean};
const DEMO:Sub[]=[{id:"1",n:"Netflix",e:"",c:"Streaming",p:15.49,d:3},{id:"2",n:"Spotify",e:"",c:"Music",p:11.99,d:12},{id:"3",n:"ChatGPT Plus",e:"",c:"AI",p:20,d:20}];
export function useStore(){
 const [subs,setSubs]=useState<Sub[]>([]);const [cur,setCur]=useState("USD");const [pro,setPro]=useState(false);
 useEffect(()=>{try{const s=localStorage.getItem("ss");setSubs(s?JSON.parse(s):DEMO);setCur(localStorage.getItem("ssc")||"USD");setPro(localStorage.getItem("ssp")==="1")}catch{setSubs(DEMO)}},[]);
 const save=(x:Sub[])=>{setSubs(x);try{localStorage.setItem("ss",JSON.stringify(x))}catch{}};
 const chCur=(c:string)=>{setCur(c);try{localStorage.setItem("ssc",c)}catch{}};
 const fmt=(v:number)=>SYM[cur]+(v*RATE[cur]).toFixed(2);
 return {subs,save,cur,chCur,fmt,pro};
}
export function Paywall({onClose}:{onClose:()=>void}){return(
 <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-4 backdrop-blur-sm sm:items-center" onClick={onClose} role="dialog" aria-modal="true">
  <div className="relative w-full max-w-sm rounded-3xl border border-zinc-800 bg-zinc-900 p-6 text-center" onClick={e=>e.stopPropagation()}>
   <button onClick={onClose} aria-label="Close" className="absolute right-4 top-4 text-zinc-500 hover:text-white"><X className="h-5 w-5"/></button>
   <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-lime/10 text-lime"><Lock className="h-6 w-6"/></div>
   <h2 className="mt-4 text-2xl font-semibold tracking-tight">Free plan limit reached</h2>
   <p className="mt-2 text-zinc-400">Free tracks 5 subscriptions. Pro (unlimited) is coming soon.</p>
   <p className="my-5 text-4xl font-semibold tabular-nums text-lime">$1<span className="text-base font-normal text-zinc-400">/month</span></p>
   <p className="text-sm text-zinc-500">Only $1/month. Less than a coffee.</p>
   <a href="mailto:hello@subsnap.app?subject=SubSnap%20Pro%20waitlist" className={`${btn} mt-5 w-full bg-lime text-black hover:brightness-95`}>Join the Pro waitlist</a>
   <button onClick={onClose} className="mt-3 text-sm text-zinc-500 hover:text-zinc-300">Not now</button>
  </div></div>)}
export function Nav({cur,chCur}:{cur:string;chCur:(c:string)=>void}){return(
 <header className="sticky top-0 z-40 border-b border-zinc-900 bg-[#0a0a0c]/90 backdrop-blur">
  <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-y-2 px-4 py-3">
   <Link href="/" className="flex items-center gap-2 text-lg font-semibold tracking-tight"><span className="flex h-8 w-8 items-center justify-center rounded-lg bg-lime text-black"><Zap className="h-4 w-4" aria-hidden="true"/></span>SubSnap</Link>
   <nav className="order-last flex w-full gap-5 text-sm text-zinc-400 sm:order-none sm:w-auto"><Link href="/scan" className="hover:text-white">Scan</Link><Link href="/app" className="hover:text-white">Dashboard</Link><Link href="/cancel-guide" className="hover:text-white">Cancel guide</Link><Link href="/pricing" className="hover:text-white">Pricing</Link></nav>
   <div className="flex rounded-lg border border-zinc-800 p-0.5" role="group" aria-label="Currency">{["USD","EUR","GBP"].map(c=>
    <button key={c} onClick={()=>chCur(c)} aria-pressed={cur===c} className={`rounded-md px-2.5 py-1 text-xs font-medium ${cur===c?"bg-zinc-800 text-white":"text-zinc-500 hover:text-zinc-300"}`}>{c}</button>)}</div>
  </div></header>)}
