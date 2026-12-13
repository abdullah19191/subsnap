"use client";
import {useState} from "react";
import {useStore,Nav,Paywall} from "@/lib/store";
import {SERVICES} from "@/lib/data";
export default function Dash(){
 const {subs,save,cur,chCur,fmt,pro}=useStore();const [f,setF]=useState("All");const [pw,setPw]=useState(false);const [name,setName]=useState("");const [price,setPrice]=useState("");const [days,setDays]=useState("30");
 const m=subs.reduce((a,s)=>a+s.p,0);const next=subs.length?Math.min(...subs.map(s=>s.d)):0;const cats=["All",...Array.from(new Set(subs.map(s=>s.c)))];
 const add=()=>{if(!name||!price)return;if(!pro&&subs.length>=5){setPw(true);return}
  save([...subs,{id:Date.now()+"",n:name,e:"💳",c:"Other",p:+price,d:+days}]);setName("");setPrice("")};
 return(<><Nav cur={cur} chCur={chCur}/>{pw&&<Paywall onClose={()=>setPw(false)}/>}
 <main className="mx-auto max-w-2xl px-4 pb-16">
  <div className="rounded-3xl bg-zinc-900 p-6"><p className="text-zinc-400">Monthly spend</p><p className="text-5xl font-extrabold text-lime">{fmt(m)}</p>
   <p className="mt-3 text-sm text-zinc-400">{fmt(m*12)}/year · next renewal in {next} days</p></div>
  <div className="my-4 flex gap-2 overflow-x-auto">{cats.map(c=><button key={c} onClick={()=>setF(c)} className={`rounded-full px-4 py-2 text-sm ${f===c?"bg-lime text-black":"bg-zinc-900"}`}>{c}</button>)}</div>
  {subs.filter(s=>f==="All"||s.c===f).sort((a,b)=>a.d-b.d).map(s=>{const g=SERVICES.find(x=>x.n===s.n);return(
   <div key={s.id} className="mb-2 flex items-center justify-between rounded-2xl bg-zinc-900 p-4">
    <div><p className="font-semibold">{s.e} {s.n}</p><p className="text-sm text-zinc-400">{fmt(s.p)} · renews in {s.d} days</p></div>
    <div className="flex gap-2"><a href={g?.u||"/cancel-guide"} className="rounded-xl bg-zinc-800 px-3 py-2 text-sm">Cancel</a>
     <button onClick={()=>save(subs.filter(x=>x.id!==s.id))} aria-label="Remove" className="text-zinc-500">✕</button></div></div>)})}
  <div className="mt-6 rounded-2xl border border-zinc-800 p-4"><p className="mb-2 font-semibold">Add subscription</p>
   <div className="flex gap-2"><input value={name} onChange={e=>setName(e.target.value)} placeholder="Name" className="w-full rounded-xl bg-zinc-900 p-3"/>
    <input value={price} onChange={e=>setPrice(e.target.value)} placeholder="USD" inputMode="decimal" className="w-24 rounded-xl bg-zinc-900 p-3"/>
    <input value={days} onChange={e=>setDays(e.target.value)} inputMode="numeric" className="w-16 rounded-xl bg-zinc-900 p-3" aria-label="Days until renewal"/></div>
   <button onClick={add} className="mt-3 w-full rounded-xl bg-lime py-3 font-bold text-black">Add</button></div>
  <a href="/scan" className="mt-4 block text-center text-zinc-400">Run the 60-second scan</a>
  <button onClick={()=>{if(confirm("Delete all your SubSnap data from this browser? This cannot be undone.")){save([]);try{localStorage.clear()}catch{}}}} className="mt-6 w-full rounded-xl border border-red-900 py-3 text-red-400">Delete All My Data</button>
 </main></>)}
