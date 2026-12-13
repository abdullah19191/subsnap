"use client";
import {useEffect,useState} from "react";
import {RATE,SYM} from "./data";
export type Sub={id:string;n:string;e:string;c:string;p:number;d:number;unused?:boolean};
const DEMO:Sub[]=[{id:"1",n:"Netflix",e:"🎬",c:"Streaming",p:15.49,d:3},{id:"2",n:"Spotify",e:"🎧",c:"Music",p:11.99,d:12},{id:"3",n:"ChatGPT Plus",e:"🤖",c:"AI",p:20,d:20}];
export function useStore(){
 const [subs,setSubs]=useState<Sub[]>([]);const [cur,setCur]=useState("USD");const [pro,setPro]=useState(false);
 useEffect(()=>{try{const s=localStorage.getItem("ss");setSubs(s?JSON.parse(s):DEMO);setCur(localStorage.getItem("ssc")||"USD");setPro(localStorage.getItem("ssp")==="1")}catch{setSubs(DEMO)}},[]);
 const save=(x:Sub[])=>{setSubs(x);try{localStorage.setItem("ss",JSON.stringify(x))}catch{}};
 const chCur=(c:string)=>{setCur(c);try{localStorage.setItem("ssc",c)}catch{}};
 const fmt=(v:number)=>SYM[cur]+(v*RATE[cur]).toFixed(2);
 return {subs,save,cur,chCur,fmt,pro};
}
export function Paywall({onClose}:{onClose:()=>void}){return(
 <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/80 p-4" onClick={onClose}>
  <div className="w-full max-w-sm rounded-3xl bg-zinc-900 p-6 text-center" onClick={e=>e.stopPropagation()}>
   <h2 className="text-2xl font-bold">Free plan limit reached</h2>
   <p className="mt-2 text-zinc-400">Free tracks 5 subscriptions. Pro (unlimited) is coming soon.</p>
   <p className="my-4 text-4xl font-bold text-lime">$1<span className="text-base text-zinc-400">/month</span></p>
   <p className="text-sm text-zinc-500">Only $1/month. Less than a coffee.</p>
   <a href="mailto:hello@subsnap.app?subject=SubSnap%20Pro%20waitlist" className="mt-5 block rounded-2xl bg-lime py-4 font-bold text-black transition active:scale-95">Join the Pro waitlist</a>
   <button onClick={onClose} className="mt-3 text-sm text-zinc-500">Not now</button>
  </div></div>)}
export function Nav({cur,chCur}:{cur:string;chCur:(c:string)=>void}){return(
 <header className="sticky top-0 z-40 flex items-center justify-between bg-black/90 px-4 py-3 backdrop-blur">
  <a href="/" className="text-lg font-bold">Sub<span className="text-lime">Snap</span></a>
  <nav className="flex items-center gap-3 text-sm text-zinc-400"><a href="/app">Dashboard</a><a href="/cancel-guide">Cancel</a>
   <select value={cur} onChange={e=>chCur(e.target.value)} className="rounded-lg bg-zinc-900 px-2 py-1 text-white">{["USD","EUR","GBP"].map(c=><option key={c}>{c}</option>)}</select></nav></header>)}
