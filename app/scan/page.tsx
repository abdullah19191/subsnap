"use client";
import {useState} from "react";
import {SERVICES} from "@/lib/data";
import {useStore,Nav,Paywall,Sub} from "@/lib/store";
export default function Scan(){
 const {subs,save,cur,chCur,fmt,pro}=useStore();
 const [sel,setSel]=useState<string[]>([]);const [step,setStep]=useState(1);const [pw,setPw]=useState(false);const [unused,setUnused]=useState<string[]>([]);
 const chosen=SERVICES.filter(s=>sel.includes(s.n));const total=chosen.reduce((a,s)=>a+s.p,0);
 const tog=(n:string,arr:string[],set:any)=>set(arr.includes(n)?arr.filter(x=>x!==n):[...arr,n]);
 const finish=()=>{if(!pro&&chosen.length>5){setPw(true);return}
  save(chosen.map((s,i):Sub=>({id:s.n+i,n:s.n,e:s.e,c:s.c,p:s.p,d:(i*5+3)%28+1})));setStep(2)};
 const waste=chosen.filter(s=>unused.includes(s.n)).reduce((a,s)=>a+s.p,0);
 const cats=Object.entries(chosen.reduce((m:any,s)=>(m[s.c]=(m[s.c]||0)+s.p,m),{}));const max=Math.max(1,...cats.map((c:any)=>c[1]));
 return(<><Nav cur={cur} chCur={chCur}/>{pw&&<Paywall onClose={()=>setPw(false)}/>}
 {step===1?<main className="px-4 pb-32">
  <h1 className="my-4 text-2xl font-bold">Tap what you pay for</h1>
  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">{SERVICES.map(s=>{const on=sel.includes(s.n);return(
   <button key={s.n} onClick={()=>tog(s.n,sel,setSel)} className={`rounded-2xl p-4 text-left ${on?"bg-lime text-black":"bg-zinc-900"}`}>
    <div className="text-2xl">{on?"✓":s.e}</div><div className="mt-2 font-semibold">{s.n}</div><div className="text-sm opacity-70">{fmt(s.p)}/mo</div></button>)})}</div>
  <div className="fixed inset-x-0 bottom-0 bg-black p-4"><button disabled={!sel.length} onClick={()=>setStep(3)} className="w-full rounded-2xl bg-lime py-4 font-bold text-black disabled:opacity-40">{sel.length} selected - {fmt(total)}/month. Continue</button></div>
 </main>
 :step===3?<main className="px-4"><h1 className="my-4 text-2xl font-bold">Which do you rarely use?</h1>
  {chosen.map(s=><button key={s.n} onClick={()=>tog(s.n,unused,setUnused)} className={`mb-2 flex w-full justify-between rounded-2xl p-4 ${unused.includes(s.n)?"bg-red-950 text-red-300":"bg-zinc-900"}`}><span>{s.e} {s.n}</span><span>{fmt(s.p)}</span></button>)}
  <button onClick={finish} className="mt-4 w-full rounded-2xl bg-lime py-4 font-bold text-black">See my result</button></main>
 :<main className="px-4 text-center"><p className="mt-8 text-zinc-400">You pay</p><p className="text-6xl font-extrabold">{fmt(total)}<span className="text-xl text-zinc-400">/mo</span></p>
  {waste>0&&<p className="mt-4 text-xl font-bold text-red-400">{unused.length} unused = {fmt(waste)}/month = {fmt(waste*12)}/year</p>}
  <div className="mt-8 space-y-3 text-left">{cats.map(([c,v]:any)=><div key={c}><div className="flex justify-between text-sm"><span>{c}</span><span>{fmt(v)}</span></div><div className="h-3 rounded bg-zinc-900"><div className="h-3 rounded bg-lime" style={{width:v/max*100+"%"}}/></div></div>)}</div>
  <a href="/cancel-guide" className="mt-8 block rounded-2xl bg-lime py-4 font-bold text-black">See cancel links</a>
  <a href="/app" className="mt-3 block rounded-2xl bg-zinc-900 py-4 font-bold">Open dashboard</a></main>}</>)}
