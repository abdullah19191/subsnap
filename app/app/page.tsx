"use client";
import {useState} from "react";
import Link from "next/link";
import {Trash2,ExternalLink,Plus,X,CalendarClock} from "lucide-react";
import {useStore,Nav,Paywall} from "@/lib/store";
import {SERVICES} from "@/lib/data";
import {ServiceBadge,CatIcon,card,btn} from "@/lib/ui";
export default function Dash(){
 const {subs,save,cur,chCur,fmt,pro}=useStore();const [f,setF]=useState("All");const [pw,setPw]=useState(false);const [name,setName]=useState("");const [price,setPrice]=useState("");const [days,setDays]=useState("30");
 const m=subs.reduce((a,s)=>a+s.p,0);const next=subs.length?Math.min(...subs.map(s=>s.d)):0;const cats=["All",...Array.from(new Set(subs.map(s=>s.c)))];
 const add=()=>{if(!name||!price)return;if(!pro&&subs.length>=5){setPw(true);return}
  save([...subs,{id:Date.now()+"",n:name,e:"",c:"Other",p:+price,d:+days}]);setName("");setPrice("")};
 const inp="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3 py-3 outline-none focus:border-lime/60";
 return(<><Nav cur={cur} chCur={chCur}/>{pw&&<Paywall onClose={()=>setPw(false)}/>}
 <main className="mx-auto max-w-6xl px-4 pb-6 pt-6">
  <div className="flex items-center justify-between"><h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1><Link href="/scan" className={`${btn} px-4 py-2 text-sm bg-lime text-black`}><Plus className="h-4 w-4"/>Add</Link></div>
<div className="mt-5 grid gap-5 lg:grid-cols-[340px_1fr] lg:items-start"><div className="space-y-5 lg:sticky lg:top-20">
  <section className={`${card} mt-5 p-6`}><p className="text-sm text-zinc-400">Monthly spend</p><p className="text-5xl font-semibold tabular-nums tracking-tight text-lime">{fmt(m)}</p>
   <div className="mt-5 grid grid-cols-2 gap-4 border-t border-zinc-800 pt-4"><div><p className="text-xs text-zinc-500">Yearly</p><p className="text-lg font-semibold tabular-nums">{fmt(m*12)}</p></div>
    <div><p className="text-xs text-zinc-500">Next renewal</p><p className="flex items-center gap-1.5 text-lg font-semibold tabular-nums"><CalendarClock className="h-4 w-4 text-zinc-500" aria-hidden="true"/>{subs.length?`in ${next} days`:"none"}</p></div></div></section>
  <section className={`${card} mt-6 p-4`}><h2 className="font-semibold">Add subscription</h2>
   <div className="mt-3 grid grid-cols-6 gap-2"><input value={name} onChange={e=>setName(e.target.value)} placeholder="Name" aria-label="Name" className={`${inp} col-span-6 sm:col-span-3`}/>
    <input value={price} onChange={e=>setPrice(e.target.value)} placeholder="Price (USD)" inputMode="decimal" aria-label="Price in USD" className={`${inp} col-span-3 sm:col-span-2 tabular-nums`}/>
    <input value={days} onChange={e=>setDays(e.target.value)} inputMode="numeric" aria-label="Days until renewal" className={`${inp} col-span-3 sm:col-span-1 tabular-nums`}/></div>
   <button onClick={add} className={`${btn} mt-3 w-full bg-lime text-black`}><Plus className="h-4 w-4"/>Add</button></section>
  <button onClick={()=>{if(confirm("Delete all your SubSnap data from this browser? This cannot be undone.")){save([]);try{localStorage.clear()}catch{}}}} className={`${btn} mt-6 w-full border border-rose-900/60 text-rose-300 hover:bg-rose-950/30`}><Trash2 className="h-4 w-4"/>Delete All My Data</button>
</div><div>
  <div className="-mx-4 mt-5 flex gap-2 overflow-x-auto px-4 pb-1">{cats.map(c=>
   <button key={c} onClick={()=>setF(c)} aria-pressed={f===c} className={`flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-sm ${f===c?"border-lime/60 bg-lime/10 text-lime":"border-zinc-800 text-zinc-400"}`}>{c!=="All"&&<CatIcon c={c} className="h-3.5 w-3.5"/>}{c}</button>)}</div>
  <section className="mt-3 space-y-2">{subs.filter(s=>f==="All"||s.c===f).sort((a,b)=>a.d-b.d).map(s=>{const g=SERVICES.find(x=>x.n===s.n);const soon=s.d<=7;return(
   <div key={s.id} className={`${card} flex items-center gap-3 p-3.5`}><ServiceBadge name={s.n} category={s.c}/>
    <div className="min-w-0 flex-1"><p className="truncate font-medium">{s.n}</p><p className="mt-0.5 flex items-center gap-2 text-xs"><span className="text-zinc-500">{s.c}</span><span className={`rounded-full px-2 py-0.5 tabular-nums ${soon?"bg-amber-500/10 text-amber-300":"bg-zinc-800 text-zinc-400"}`}>in {s.d} days</span></p></div>
    <p className="font-semibold tabular-nums">{fmt(s.p)}</p>
    {g?.u?<a href={g.u} target="_blank" rel="noopener noreferrer" aria-label={`Cancel ${s.n}`} className="rounded-lg border border-zinc-800 p-2 text-zinc-400 hover:text-white"><ExternalLink className="h-4 w-4"/></a>:<Link href="/cancel-guide" aria-label={`Cancel ${s.n}`} className="rounded-lg border border-zinc-800 p-2 text-zinc-400 hover:text-white"><ExternalLink className="h-4 w-4"/></Link>}
    <button onClick={()=>save(subs.filter(x=>x.id!==s.id))} aria-label={`Remove ${s.n}`} className="rounded-lg p-2 text-zinc-500 hover:text-rose-400"><X className="h-4 w-4"/></button></div>)})}
   {!subs.length&&<p className={`${card} p-6 text-center text-zinc-400`}>No subscriptions yet. <Link href="/scan" className="text-lime">Run the 60-second scan</Link></p>}</section>
</div></div>
 </main></>)}
