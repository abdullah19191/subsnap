"use client";
import {useRef,useState} from "react";
import Link from "next/link";
import {Trash2,ExternalLink,Plus,X,CalendarPlus,Download,Upload,BellRing,CalendarClock,FileSpreadsheet,Timer,PiggyBank} from "lucide-react";
import {useStore,Nav,Paywall,Confirm,migrate,Sub} from "@/lib/store";
import {SERVICES,RATE} from "@/lib/data";
import {ServiceBadge,CatIcon,Disclaimer,card,btn} from "@/lib/ui";
import {nextRenewal,daysUntil,renewalLabel,monthlyCost,addDays,Cycle} from "@/lib/dates";
import {downloadICS} from "@/lib/ics";
import {track} from "@/lib/analytics";
import {FREE_LIMIT} from "@/lib/config";
import ReminderPrompt from "@/lib/waitlist";
const csvCell=(v:string|number)=>{let s=String(v);if(/^[=+\-@\t\r]/.test(s))s="'"+s;return /[",\n\r]/.test(s)?`"${s.replace(/"/g,'""')}"`:s};
export default function Dash(){
 const {subs,save,cur,chCur,fmt,pro,today}=useStore();
 const [f,setF]=useState("All");const [tf,setTf]=useState("All");const [pw,setPw]=useState(false);const [del,setDel]=useState(false);const [note,setNote]=useState("");
 const [name,setName]=useState("");const [price,setPrice]=useState("");const [date,setDate]=useState("");const [cycle,setCycle]=useState<Cycle>("monthly");
 const file=useRef<HTMLInputElement>(null);
 const rows=subs.map(s=>{const nr=nextRenewal(s.nextRenewalDate,s.billingCycle,today);const td=s.isFreeTrial&&s.trialEndDate?daysUntil(s.trialEndDate,today):-1;
  return{...s,nr,days:daysUntil(nr,today),trial:td>=0,td}});
 const active=rows.filter(r=>!r.trial);const m=active.reduce((a,r)=>a+monthlyCost(r.p,r.billingCycle),0);
 const next=active.length?Math.min(...active.map(r=>r.days)):0;
 const soon=active.filter(r=>r.days<=7).sort((a,b)=>a.days-b.days);const trialsSoon=rows.filter(r=>r.trial&&r.td<=3).sort((a,b)=>a.td-b.td);
 const unusedRows=active.filter(r=>r.unused);const savings=unusedRows.reduce((a,r)=>a+monthlyCost(r.p,r.billingCycle)*12,0);
 const cats=["All",...Array.from(new Set(subs.map(s=>s.c)))];
 const upd=(id:string,p:Partial<Sub>)=>save(subs.map(s=>s.id===id?{...s,...p}:s));
 const add=()=>{const p=parseFloat(price);if(!name.trim()||!(p>0))return;if(!pro&&subs.length>=FREE_LIMIT){setPw(true);return}
  save([...subs,{id:Date.now()+"",n:name.trim().slice(0,80),e:"",c:"Other",p,nextRenewalDate:date||addDays(today,30),billingCycle:cycle,tag:"Personal"}]);track("subscription_added");setName("");setPrice("")};
 const dl=(blob:Blob,fn:string)=>{const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=fn;a.click();URL.revokeObjectURL(a.href)};
 const exportJSON=()=>{dl(new Blob([JSON.stringify({app:"subsnap",version:2,exportedAt:new Date().toISOString(),currency:cur,subscriptions:subs},null,2)],{type:"application/json"}),`subsnap-backup-${today}.json`);track("export_clicked");setNote("Backup downloaded.")};
 const exportCSV=()=>{const head=["Name","Category","Price","Currency","Billing Cycle","Next Renewal Date","Free Trial","Notes/Status","Type"];
  const lines=rows.map(r=>[r.n,r.c,(r.p*RATE[cur]).toFixed(2),cur,r.billingCycle==="yearly"?"Yearly":"Monthly",r.trial?r.trialEndDate||r.nr:r.nr,r.trial?"Yes":"No",
   [r.notes,r.trial?`Trial ends ${r.trialEndDate}`:"",r.unused?"Rarely used":""].filter(Boolean).join("; "),r.tag||"Personal"].map(csvCell).join(","));
  dl(new Blob(["\uFEFF"+[head.join(","),...lines].join("\r\n")],{type:"text/csv;charset=utf-8"}),`subsnap-${today}.csv`);track("csv_exported");setNote(`CSV downloaded in ${cur}.`)};
 const importJSON=(f0?:File)=>{if(!f0)return;if(f0.size>1e6){setNote("That file is too large to be a SubSnap backup.");return}
  const r=new FileReader();r.onload=()=>{try{const j=JSON.parse(String(r.result));let list=migrate(Array.isArray(j)?j:j?.subscriptions);
   if(!list.length){setNote("No subscriptions found in that file. Nothing was changed.");return}
   let msg=`Imported ${list.length} subscription${list.length===1?"":"s"}.`;
   if(!pro&&list.length>FREE_LIMIT){list=list.slice(0,FREE_LIMIT);msg=`Imported the first ${FREE_LIMIT} (free plan limit).`}
   save(list);if(j&&typeof j.currency==="string"&&RATE[j.currency])chCur(j.currency);setNote(msg)}catch{setNote("That file could not be read. Nothing was changed.")}};
  r.readAsText(f0);if(file.current)file.current.value=""};
 const inp="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3 py-3 outline-none focus:border-lime/60";
 const sm="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 px-2.5 py-1.5 text-xs text-zinc-300 hover:bg-zinc-800";
 const mini="rounded-lg border border-zinc-800 bg-zinc-950 px-2 py-1.5 text-xs";
 return(<><Nav cur={cur} chCur={chCur}/>{pw&&<Paywall onClose={()=>setPw(false)}/>}
 {del&&<Confirm title="Delete all your data?" body="This removes every subscription and setting from this browser. It cannot be undone. Export a backup first if you might need it." label="Delete everything" onNo={()=>setDel(false)} onYes={()=>{save([]);try{localStorage.clear()}catch{}setDel(false);setNote("All data deleted.")}}/>}
 <main className="mx-auto max-w-6xl px-4 pb-6 pt-6">
  <div className="flex items-center justify-between"><h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1><Link href="/scan" className={`${btn} px-4 py-2 text-sm bg-lime text-black`}><Plus className="h-4 w-4"/>Add</Link></div>
  {trialsSoon.length>0&&<div role="status" className="mt-5 rounded-2xl border border-rose-500/40 bg-rose-500/5 p-4"><p className="flex items-center gap-2 font-semibold text-rose-200"><Timer className="h-4 w-4" aria-hidden="true"/>Trials ending soon: cancel before you are charged</p>
   <ul className="mt-2 space-y-2 text-sm">{trialsSoon.map(r=><li key={r.id} className="flex items-center justify-between gap-3"><span className="min-w-0 truncate text-zinc-200">{r.n} <span className="text-zinc-500">· {renewalLabel(r.td).replace("Renews","Trial ends")} · then {fmt(r.p)}</span></span>
    <button onClick={()=>downloadICS(`${r.n}-trial`,`Cancel ${r.n} free trial before charge`,r.trialEndDate||r.nr,`Your ${r.n} free trial ends on ${r.trialEndDate}. Cancel before you are charged.`)} className={sm}><CalendarPlus className="h-3.5 w-3.5"/>Remind me</button></li>)}</ul></div>}
  {soon.length>0&&<div role="status" className="mt-5 rounded-2xl border border-amber-500/30 bg-amber-500/5 p-4"><p className="flex items-center gap-2 font-semibold text-amber-200"><BellRing className="h-4 w-4" aria-hidden="true"/>Upcoming renewals (next 7 days)</p>
   <ul className="mt-2 space-y-1 text-sm">{soon.map(r=><li key={r.id} className="flex justify-between gap-3"><span className="min-w-0 truncate text-zinc-200">{r.n} <span className="text-zinc-500">· {renewalLabel(r.days)}</span></span><span className="tabular-nums text-zinc-300">{fmt(r.p)}</span></li>)}</ul></div>}
  <div className="mt-5 grid gap-5 lg:grid-cols-[340px_1fr] lg:items-start"><div className="space-y-5 lg:sticky lg:top-20">
   <section className={`${card} p-6`}><p className="text-sm text-zinc-400">Monthly spend</p><p className="text-5xl font-semibold tabular-nums tracking-tight text-lime">{fmt(m)}</p>
    <div className="mt-5 grid grid-cols-2 gap-4 border-t border-zinc-800 pt-4"><div><p className="text-xs text-zinc-500">Yearly</p><p className="text-lg font-semibold tabular-nums">{fmt(m*12)}</p></div>
     <div><p className="text-xs text-zinc-500">Next renewal</p><p className="flex items-center gap-1.5 text-lg font-semibold"><CalendarClock className="h-4 w-4 text-zinc-500" aria-hidden="true"/><span className="tabular-nums">{active.length?renewalLabel(next).replace("Renews ",""):"none"}</span></p></div></div></section>
   <section className={`${card} p-5`}><p className="flex items-center gap-2 text-sm text-zinc-400"><PiggyBank className="h-4 w-4 text-lime" aria-hidden="true"/>Yearly savings if you cancel unused</p>
    <p className="mt-1 text-3xl font-semibold tabular-nums">{fmt(savings)}</p>
    <p className="mt-1 text-xs text-zinc-500">{unusedRows.length?`${unusedRows.length} marked as rarely used.`:"Open Details on a subscription and tick Rarely used to see your savings."}</p></section>
   <section className={`${card} p-4`}><h2 className="font-semibold">Add subscription</h2>
    <div className="mt-3 grid grid-cols-6 gap-2"><input value={name} onChange={e=>setName(e.target.value)} placeholder="Name" aria-label="Name" className={`${inp} col-span-6`}/>
     <input value={price} onChange={e=>setPrice(e.target.value)} placeholder="Price (USD)" inputMode="decimal" aria-label="Price in USD" className={`${inp} col-span-3 tabular-nums`}/>
     <select value={cycle} onChange={e=>setCycle(e.target.value as Cycle)} aria-label="Billing cycle" className={`${inp} col-span-3`}><option value="monthly">Monthly</option><option value="yearly">Yearly</option></select>
     <input type="date" value={date||addDays(today,30)} onChange={e=>setDate(e.target.value)} aria-label="Next renewal date" className={`${inp} col-span-6 tabular-nums`}/></div>
    <button onClick={add} className={`${btn} mt-3 w-full bg-lime text-black`}><Plus className="h-4 w-4"/>Add</button></section>
   <ReminderPrompt/>
   <section className={`${card} p-4`}><h2 className="font-semibold">Export and backup</h2><p className="mt-1 text-sm text-zinc-400">Your data lives only in this browser. Download a CSV for Excel, Sheets or tax prep, or a JSON backup to restore later.</p>
    <div className="mt-3 flex flex-wrap gap-2"><button onClick={exportCSV} className={sm}><FileSpreadsheet className="h-3.5 w-3.5"/>Download CSV</button><button onClick={exportJSON} className={sm}><Download className="h-3.5 w-3.5"/>Export JSON</button><button onClick={()=>file.current?.click()} className={sm}><Upload className="h-3.5 w-3.5"/>Import JSON</button>
     <button onClick={()=>setDel(true)} className={`${sm} border-rose-900/60 text-rose-300`}><Trash2 className="h-3.5 w-3.5"/>Delete All Data</button></div>
    <input ref={file} type="file" accept="application/json,.json" className="hidden" aria-label="Import backup file" onChange={e=>importJSON(e.target.files?.[0])}/>
    <p className="mt-2 min-h-[1rem] text-xs text-zinc-400" role="status">{note}</p></section>
  </div><div>
   <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 lg:mx-0 lg:px-0">{cats.map(c=>
    <button key={c} onClick={()=>setF(c)} aria-pressed={f===c} className={`flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-sm ${f===c?"border-lime/60 bg-lime/10 text-lime":"border-zinc-800 text-zinc-400"}`}>{c!=="All"&&<CatIcon c={c} className="h-3.5 w-3.5"/>}{c}</button>)}</div>
   <div className="mt-2 flex gap-2">{["All","Personal","Work"].map(t=><button key={t} onClick={()=>setTf(t)} aria-pressed={tf===t} className={`rounded-full border px-3 py-1 text-xs ${tf===t?"border-lime/60 bg-lime/10 text-lime":"border-zinc-800 text-zinc-500"}`}>{t==="All"?"All types":t}</button>)}</div>
   <section className="mt-3 space-y-2">{rows.filter(r=>(f==="All"||r.c===f)&&(tf==="All"||(r.tag||"Personal")===tf)).sort((a,b)=>(a.trial?a.td:a.days)-(b.trial?b.td:b.days)).map(r=>{const g=SERVICES.find(x=>x.n===r.n);const warn=r.trial?r.td<=3:r.days<=7;return(
    <div key={r.id} className={`${card} p-3.5`}><div className="flex items-center gap-3"><ServiceBadge name={r.n} category={r.c}/>
     <div className="min-w-0 flex-1"><p className="truncate font-medium">{r.n}</p><p className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs"><span className="text-zinc-500">{r.c}{r.tag==="Work"?" · Work":""}</span>
      <span className={`rounded-full px-2 py-0.5 ${warn?"bg-amber-500/10 text-amber-300":"bg-zinc-800 text-zinc-400"}`}>{r.trial?renewalLabel(r.td).replace("Renews","Trial ends"):renewalLabel(r.days)}</span>
      {r.unused&&<span className="rounded-full bg-rose-500/10 px-2 py-0.5 text-rose-300">Rarely used</span>}</p></div>
     <p className="text-right font-semibold tabular-nums">{fmt(r.p)}<span className="block text-xs font-normal text-zinc-500">{r.trial?"after trial":r.billingCycle==="yearly"?"per year":"per month"}</span></p></div>
     <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-zinc-800 pt-3">
      <input type="date" value={r.nr} onChange={e=>e.target.value&&upd(r.id,{nextRenewalDate:e.target.value})} aria-label={`Renewal date for ${r.n}`} className={`${mini} tabular-nums`}/>
      <button onClick={()=>downloadICS(r.n,`Renewal: ${r.n}`,r.nr,`${r.n} renews on ${r.nr}. Tracked in SubSnap.`,r.billingCycle)} className={sm}><CalendarPlus className="h-3.5 w-3.5"/>Calendar</button>
      {g?.u?<a href={g.u} target="_blank" rel="noopener noreferrer" onClick={()=>track("cancel_link_clicked")} className={sm}><ExternalLink className="h-3.5 w-3.5"/>Cancel</a>:<Link href="/cancel-guide" className={sm}><ExternalLink className="h-3.5 w-3.5"/>Cancel</Link>}
      <button onClick={()=>save(subs.filter(x=>x.id!==r.id))} aria-label={`Remove ${r.n}`} className={`${sm} ml-auto`}><X className="h-3.5 w-3.5"/>Remove</button></div>
     <details className="mt-3"><summary className="cursor-pointer text-xs text-zinc-400">Details: free trial, notes, work or personal</summary>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
       <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={!!r.isFreeTrial} onChange={e=>upd(r.id,{isFreeTrial:e.target.checked,trialEndDate:e.target.checked?(r.trialEndDate||addDays(today,7)):r.trialEndDate})}/>Free trial</label>
       {r.isFreeTrial?<input type="date" value={r.trialEndDate||""} onChange={e=>e.target.value&&upd(r.id,{trialEndDate:e.target.value})} aria-label={`Trial end date for ${r.n}`} className={`${mini} tabular-nums`}/>:<span/>}
       <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={!!r.unused} onChange={e=>upd(r.id,{unused:e.target.checked})}/>Rarely used</label>
       <select value={r.tag||"Personal"} onChange={e=>upd(r.id,{tag:e.target.value as "Personal"|"Work"})} aria-label={`Type for ${r.n}`} className={mini}><option>Personal</option><option>Work</option></select>
       <input value={r.notes||""} maxLength={200} onChange={e=>upd(r.id,{notes:e.target.value})} placeholder="Notes (optional)" aria-label={`Notes for ${r.n}`} className={`${mini} sm:col-span-2`}/></div></details></div>)})}
    {!subs.length&&<p className={`${card} p-6 text-center text-zinc-400`}>No subscriptions yet. <Link href="/scan" className="text-lime">Run the 60-second scan</Link></p>}</section>
  </div></div><Disclaimer/>
 </main></>)}
