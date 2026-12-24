"use client";
import {useEffect,useRef,useState} from "react";
import Link from "next/link";
import {Trash2,ExternalLink,Plus,X,CalendarPlus,Download,Upload,BellRing,CalendarClock,FileSpreadsheet,Timer,PiggyBank,Cloud,Info,FilterX} from "lucide-react";
import {useStore,Paywall,Confirm,sanitize,newId,Sub,Skipped} from "@/lib/store";
import {SERVICES,RATE,MAX_PRICE_USD} from "@/lib/data";
import {GUIDES,slugify} from "@/lib/guides";
import {ServiceBadge,CatIcon,Disclaimer,card,btn} from "@/lib/ui";
import {nextRenewal,daysUntil,renewalLabel,monthlyCost,addDays,isSensibleDate,yearRange,Cycle} from "@/lib/dates";
import {downloadICS} from "@/lib/ics";
import {track} from "@/lib/analytics";
import {FREE_LIMIT} from "@/lib/config";
import ReminderPrompt from "@/lib/waitlist";
import {useAccount} from "@/lib/account";
import {useCloud} from "@/lib/cloud";
const csvCell=(v:string|number)=>{let s=String(v);if(/^[=+\-@\t\r]/.test(s))s="'"+s;return /[",\n\r]/.test(s)?`"${s.replace(/"/g,'""')}"`:s};
const dupKey=(s:Sub)=>s.n.trim().toLowerCase()+"|"+s.billingCycle;
const skippedText=(sk:Skipped[])=>sk.length?` Skipped ${sk.length}: ${sk.slice(0,3).map(x=>`${x.name} (${x.reason})`).join("; ")}${sk.length>3?"; ...":""}.`:"";
/** Where the card's Cancel button goes: the provider's own page, else our guide for that service, else the guide index. */
const cancelHref=(n:string)=>{const g=SERVICES.find(x=>x.n===n);if(g?.u)return{href:g.u,ext:true};const slug=slugify(n);return{href:GUIDES.some(x=>x.slug===slug)?`/cancel-guide/${slug}`:"/cancel-guide",ext:false}};
/** Date field that saves only a complete date inside yearRange(). While a year is being typed the browser reports values such as 0002, 0020, 0202:
 * none of them is in range, so they are never saved. A valid date is saved once typing pauses (0.7 s) or the field is left; an out-of-range date shows an error then. */
function DateField({value,onCommit,label,className,today,allowEmpty=false}:{value:string;onCommit:(v:string)=>void;label:string;className:string;today:string;allowEmpty?:boolean}){
 const [v,setV]=useState(value);const [err,setErr]=useState("");const focused=useRef(false);const timer=useRef<ReturnType<typeof setTimeout>|null>(null);
 useEffect(()=>()=>{if(timer.current)clearTimeout(timer.current)},[]);
 useEffect(()=>{if(!focused.current){setV(value);setErr("")}},[value]);
 const {min,max}=yearRange(today);
 const commit=()=>{focused.current=false;if(timer.current)clearTimeout(timer.current);if(v===value){setErr("");return}
  if(!v){if(allowEmpty){setErr("");onCommit("")}else{setV(value);setErr("")}return}
  if(!isSensibleDate(v,today)){setErr(`Enter a date between ${min} and ${max}.`);return}
  setErr("");onCommit(v)};
 return(<span className="inline-flex flex-col"><input type="date" value={v} min={`${min}-01-01`} max={`${max}-12-31`} onFocus={()=>{focused.current=true}} onChange={e=>{const x=e.target.value;setV(x);if(timer.current)clearTimeout(timer.current);if(x&&x!==value&&isSensibleDate(x,today))timer.current=setTimeout(()=>{setErr("");onCommit(x)},700)}} onBlur={commit} onKeyDown={e=>{if(e.key==="Enter")(e.target as HTMLInputElement).blur()}}
  aria-label={label} aria-invalid={!!err||undefined} className={className}/>{err&&<span className="mt-1 text-xs text-rose-300" role="alert">{err}</span>}</span>)}
export default function Dash(){
 const {subs,real,sample,save,cur,chCur,fmt,pro,today,loaded}=useStore();
 const acct=useAccount();const cloud=useCloud(acct.user,real,save,loaded);
 const [f,setF]=useState("All");const [tf,setTf]=useState("All");const [pw,setPw]=useState(false);const [del,setDel]=useState(false);const [note,setNote]=useState("");
 const [name,setName]=useState("");const [price,setPrice]=useState("");const [date,setDate]=useState("");const [cycle,setCycle]=useState<Cycle>("monthly");const [errs,setErrs]=useState<{name?:string;price?:string;date?:string}>({});
 const [pending,setPending]=useState<{list:Sub[];skipped:Skipped[];currency?:string}|null>(null);
 const file=useRef<HTMLInputElement>(null);const nameRef=useRef<HTMLInputElement>(null);
 const rows=subs.map(s=>{const nr=nextRenewal(s.nextRenewalDate,s.billingCycle,today);const td=s.isFreeTrial&&s.trialEndDate?daysUntil(s.trialEndDate,today):-1;
  return{...s,nr,dated:!!nr,days:nr?daysUntil(nr,today):Infinity,trial:td>=0,td}});
 const billed=rows.filter(r=>!r.trial);const m=billed.reduce((a,r)=>a+monthlyCost(r.p,r.billingCycle),0);
 const live=billed.filter(r=>!r.sample&&r.dated);const next=live.length?Math.min(...live.map(r=>r.days)):null;
 // Alerts use only real subscriptions with a date the user set: never sample rows, never guessed dates.
 const soon=live.filter(r=>r.days<=7).sort((a,b)=>a.days-b.days);const trialsSoon=rows.filter(r=>!r.sample&&r.trial&&r.td<=3).sort((a,b)=>a.td-b.td);
 const undated=billed.filter(r=>!r.sample&&!r.dated).length;
 const unusedRows=billed.filter(r=>r.unused);const savings=unusedRows.reduce((a,r)=>a+monthlyCost(r.p,r.billingCycle)*12,0);
 const cats=["All",...Array.from(new Set(subs.map(s=>s.c)))];
 const shown=rows.filter(r=>(f==="All"||r.c===f)&&(tf==="All"||(r.tag||"Personal")===tf)).sort((a,b)=>(a.trial?a.td:a.days)-(b.trial?b.td:b.days));
 const upd=(id:string,p:Partial<Sub>)=>cloud.saveSync(real.map(s=>s.id===id?{...s,...p}:s));
 const goAdd=()=>{document.getElementById("add-subscription")?.scrollIntoView({behavior:"smooth",block:"center"});setTimeout(()=>nameRef.current?.focus({preventScroll:true}),300)};
 const add=()=>{const e:typeof errs={};const n=name.trim();const p=parseFloat(price.replace(",","."));
  if(!n)e.name="Enter a name.";
  if(!price.trim())e.price="Enter a price.";else if(!Number.isFinite(p)||p<=0)e.price="Price must be more than 0.";
  else if(p/RATE[cur]>MAX_PRICE_USD[cycle])e.price=`That looks too high. The limit is ${fmt(MAX_PRICE_USD[cycle])} per ${cycle==="yearly"?"year":"month"}.`;
  if(date&&!isSensibleDate(date,today)){const {min,max}=yearRange(today);e.date=`Enter a date between ${min} and ${max}, or leave it empty.`}
  setErrs(e);if(Object.keys(e).length)return;
  if(!pro&&real.length>=FREE_LIMIT){setPw(true);return}
  // The price is typed in the selected currency and stored in USD, the app's base currency.
  cloud.saveSync([...real,{id:newId(),n:n.slice(0,80),e:"",c:"Other",p:p/RATE[cur],nextRenewalDate:date,billingCycle:cycle,tag:"Personal"}]);track("subscription_added");
  setName("");setPrice("");setDate("");setCycle("monthly");setNote(`Added ${n}.`)};
 const dl=(blob:Blob,fn:string)=>{const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=fn;a.click();URL.revokeObjectURL(a.href)};
 const exportJSON=()=>{dl(new Blob([JSON.stringify({app:"subsnap",version:2,exportedAt:new Date().toISOString(),currency:cur,subscriptions:real},null,2)],{type:"application/json"}),`subsnap-backup-${today}.json`);track("export_clicked");setNote("Backup downloaded.")};
 const exportCSV=()=>{const head=["Name","Category","Price","Currency","Billing Cycle","Next Renewal Date","Free Trial","Notes/Status","Type"];
  const lines=rows.filter(r=>!r.sample).map(r=>[r.n,r.c,(r.p*RATE[cur]).toFixed(2),cur,r.billingCycle==="yearly"?"Yearly":"Monthly",r.trial?r.trialEndDate||r.nr:r.nr,r.trial?"Yes":"No",
   [r.notes,r.trial?`Trial ends ${r.trialEndDate}`:"",r.unused?"Rarely used":"",r.dated?"":"Renewal date not set"].filter(Boolean).join("; "),r.tag||"Personal"].map(csvCell).join(","));
  dl(new Blob(["\uFEFF"+[head.join(","),...lines].join("\r\n")],{type:"text/csv;charset=utf-8"}),`subsnap-${today}.csv`);track("csv_exported");setNote(`CSV downloaded in ${cur}.`)};
 const applyImport=(mode:"merge"|"replace")=>{if(!pending)return;const {list,skipped,currency}=pending;setPending(null);
  let base:Sub[]=mode==="replace"?[]:real;const have=new Set(base.map(dupKey));const ids=new Set(base.map(s=>s.id));
  const incoming:Sub[]=[];let dups=0;
  for(const s of list){if(mode==="merge"&&have.has(dupKey(s))){dups++;continue}incoming.push(ids.has(s.id)?{...s,id:newId()}:s);ids.add(s.id)}
  let extra="";let take=incoming;if(!pro&&base.length+incoming.length>FREE_LIMIT){take=incoming.slice(0,Math.max(0,FREE_LIMIT-base.length));extra=` ${incoming.length-take.length} not imported (free plan limit of ${FREE_LIMIT}).`}
  cloud.saveSync([...base,...take]);if(mode==="replace"&&currency)chCur(currency);
  setNote(`${take.length?`${mode==="replace"?"Replaced your list with":"Added"} ${take.length} subscription${take.length===1?"":"s"}.`:"Nothing new to add."}${dups?` ${dups} ${dups===1?"was":"were"} already in your list.`:""}${extra}${skippedText(skipped)}`)};
 const importJSON=(f0?:File)=>{if(file.current)file.current.value="";if(!f0)return;if(f0.size>1e6){setNote("That file is too large to be a SubSnap backup.");return}
  const r=new FileReader();r.onload=()=>{try{const j=JSON.parse(String(r.result));const {list,skipped}=sanitize(Array.isArray(j)?j:j?.subscriptions,today);
   if(!list.length){setNote(`No valid subscriptions found in that file. Nothing was changed.${skippedText(skipped)}`);return}
   const currency=j&&typeof j.currency==="string"&&RATE[j.currency]?j.currency:undefined;
   if(real.length){setPending({list,skipped,currency});return}
   // Nothing saved yet: import straight away, nothing can be lost.
   setPending(null);const take=!pro&&list.length>FREE_LIMIT?list.slice(0,FREE_LIMIT):list;cloud.saveSync(take);if(currency)chCur(currency);
   setNote(`Imported ${take.length} subscription${take.length===1?"":"s"}.${take.length<list.length?` ${list.length-take.length} not imported (free plan limit of ${FREE_LIMIT}).`:""}${skippedText(skipped)}`)}catch{setNote("That file could not be read. Nothing was changed.")}};
  r.readAsText(f0)};
 const wipe=()=>{cloud.saveSync([]);try{localStorage.clear();localStorage.setItem("ss","[]")}catch{}chCur("USD");setDel(false);setNote("All data deleted.")};
 const inp="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3 py-3 outline-none focus:border-lime/60 aria-[invalid=true]:border-rose-500/70";
 const sm="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 px-2.5 py-1.5 text-xs text-zinc-300 hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-50";
 const mini="rounded-lg border border-zinc-800 bg-zinc-950 px-2 py-1.5 text-xs aria-[invalid=true]:border-rose-500/70";
 const filtered=f!=="All"||tf!=="All";
 return(<>{pw&&<Paywall onClose={()=>setPw(false)}/>}
 {pending&&<Confirm title="Import this backup?" body={`The file has ${pending.list.length} subscription${pending.list.length===1?"":"s"}. You already have ${real.length}. Merge adds the new ones and keeps everything you have. Replace deletes your current list first.`} label="Merge" danger={false} onNo={()=>setPending(null)} onYes={()=>applyImport("merge")}>
  <button onClick={()=>applyImport("replace")} className="mt-4 text-sm text-rose-300 underline hover:text-rose-200">Replace my {real.length} subscription{real.length===1?"":"s"} instead</button></Confirm>}
 {del&&<Confirm title="Delete all your data?" body={acct.user?"This removes every subscription from this browser and from your synced account. It cannot be undone. Export a backup first if you might need it.":"This removes every subscription and setting from this browser. It cannot be undone. Export a backup first if you might need it."} label="Delete everything" onNo={()=>setDel(false)} onYes={wipe}/>}
 <main className="mx-auto max-w-6xl px-4 pb-6 pt-6">
  <div className="flex items-center justify-between"><h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1><button onClick={goAdd} className={`${btn} px-4 py-2 text-sm bg-lime text-black`}><Plus className="h-4 w-4"/>Add</button></div>
  {sample&&<section className={`${card} mt-5 border-sky-500/40 bg-sky-500/5 p-4`} role="status"><h2 className="flex items-center gap-2 font-semibold text-sky-200"><Info className="h-4 w-4" aria-hidden="true"/>Sample data</h2>
   <p className="mt-1 text-sm text-zinc-300">The 3 subscriptions below are examples so you can see how SubSnap works. They are not saved and never trigger alerts. They disappear as soon as you add your own.</p>
   <div className="mt-3 flex flex-wrap gap-2"><Link href="/scan" className={`${btn} bg-lime px-4 py-2 text-sm text-black`}>Run the 60-second scan</Link><button onClick={goAdd} className={`${btn} border border-zinc-700 px-4 py-2 text-sm`}>Add my own</button></div></section>}
  {cloud.prompt&&<section className={`${card} mt-5 border-lime/40 p-4`} role="status"><h2 className="flex items-center gap-2 font-semibold"><Cloud className="h-4 w-4 text-lime" aria-hidden="true"/>Merge this device into your account?</h2><p className="mt-1 text-sm text-zinc-400">You have {cloud.prompt.local} subscriptions on this device and {cloud.prompt.cloud} in your account. Merging adds the ones missing from your account. Nothing is deleted or duplicated.</p><div className="mt-3 flex gap-2"><button onClick={cloud.merge} className={`${btn} bg-lime px-4 py-2 text-sm text-black`}>Merge</button><button onClick={cloud.later} className={`${btn} border border-zinc-700 px-4 py-2 text-sm`}>Not now</button></div></section>}
  {cloud.status&&<p className="mt-3 text-xs text-zinc-400" role="status">{cloud.status}</p>}
  {trialsSoon.length>0&&<div role="status" className="mt-5 rounded-2xl border border-rose-500/40 bg-rose-500/5 p-4"><p className="flex items-center gap-2 font-semibold text-rose-200"><Timer className="h-4 w-4" aria-hidden="true"/>Trials ending soon: cancel before you are charged</p>
   <ul className="mt-2 space-y-2 text-sm">{trialsSoon.map(r=><li key={r.id} className="flex items-center justify-between gap-3"><span className="min-w-0 truncate text-zinc-200">{r.n} <span className="text-zinc-400">· {renewalLabel(r.td).replace("Renews","Trial ends")} · then {fmt(r.p)}</span></span>
    <button onClick={()=>downloadICS(`${r.n}-trial`,`Cancel ${r.n} free trial before charge`,r.trialEndDate!,`Your ${r.n} free trial ends on ${r.trialEndDate}. Cancel before you are charged.`)} className={sm}><CalendarPlus className="h-3.5 w-3.5"/>Remind me</button></li>)}</ul></div>}
  {soon.length>0&&<div role="status" className="mt-5 rounded-2xl border border-amber-500/30 bg-amber-500/5 p-4"><p className="flex items-center gap-2 font-semibold text-amber-200"><BellRing className="h-4 w-4" aria-hidden="true"/>Upcoming renewals (next 7 days)</p>
   <ul className="mt-2 space-y-1 text-sm">{soon.map(r=><li key={r.id} className="flex justify-between gap-3"><span className="min-w-0 truncate text-zinc-200">{r.n} <span className="text-zinc-400">· {renewalLabel(r.days)}</span></span><span className="tabular-nums text-zinc-300">{fmt(r.p)}</span></li>)}</ul></div>}
  {undated>0&&<p className="mt-5 flex items-start gap-2 rounded-2xl border border-zinc-800 bg-zinc-900/60 p-3 text-sm text-zinc-300"><CalendarClock className="mt-0.5 h-4 w-4 shrink-0 text-lime" aria-hidden="true"/>{undated} subscription{undated===1?" has":"s have"} no renewal date yet. Set the date on each card to get renewal alerts and calendar reminders.</p>}
  <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-[340px_minmax(0,1fr)] lg:items-start"><div className="contents lg:block lg:min-w-0 lg:space-y-5 lg:sticky lg:top-20">
   <section className={`${card} order-1 min-w-0 p-6 lg:order-none`}><p className="text-sm text-zinc-400">Monthly spend{sample?" (sample)":""}</p><p className="break-words text-5xl font-semibold tabular-nums tracking-tight text-lime">{fmt(m)}</p>
    <div className="mt-5 grid grid-cols-2 gap-4 border-t border-zinc-800 pt-4"><div className="min-w-0"><p className="text-xs text-zinc-400">Yearly</p><p className="break-words text-lg font-semibold tabular-nums">{fmt(m*12)}</p></div>
     <div><p className="text-xs text-zinc-400">Next renewal</p><p className="flex items-center gap-1.5 text-lg font-semibold"><CalendarClock className="h-4 w-4 text-zinc-400" aria-hidden="true"/><span className="tabular-nums">{next===null?(undated?"date not set":"none"):renewalLabel(next).replace("Renews ","")}</span></p></div></div></section>
   <section className={`${card} order-2 min-w-0 p-5 lg:order-none`}><p className="flex items-center gap-2 text-sm text-zinc-400"><PiggyBank className="h-4 w-4 text-lime" aria-hidden="true"/>Yearly savings if you cancel unused</p>
    <p className="mt-1 break-words text-3xl font-semibold tabular-nums">{fmt(savings)}</p>
    <p className="mt-1 text-xs text-zinc-400">{unusedRows.length?`${unusedRows.length} marked as rarely used.`:"Open Details on a subscription and tick Rarely used to see your savings."}</p></section>
   <section id="add-subscription" className={`${card} order-4 min-w-0 scroll-mt-24 p-4 lg:order-none`} aria-labelledby="add-title"><h2 id="add-title" className="font-semibold">Add subscription</h2>
    <div className="mt-3 grid grid-cols-6 gap-2">
     <div className="col-span-6"><input ref={nameRef} value={name} onChange={e=>{setName(e.target.value);setErrs({...errs,name:undefined})}} placeholder="Name" aria-label="Name" aria-invalid={!!errs.name||undefined} aria-describedby={errs.name?"err-name":undefined} className={inp}/>{errs.name&&<p id="err-name" className="mt-1 text-xs text-rose-300" role="alert">{errs.name}</p>}</div>
     <div className="col-span-3"><input value={price} onChange={e=>{setPrice(e.target.value);setErrs({...errs,price:undefined})}} placeholder={`Price (${cur})`} inputMode="decimal" aria-label={`Price in ${cur}`} aria-invalid={!!errs.price||undefined} aria-describedby={errs.price?"err-price":undefined} className={`${inp} tabular-nums`}/></div>
     <select value={cycle} onChange={e=>setCycle(e.target.value as Cycle)} aria-label="Billing cycle" className={`${inp} col-span-3`}><option value="monthly">Monthly</option><option value="yearly">Yearly</option></select>
     {errs.price&&<p id="err-price" className="col-span-6 -mt-1 text-xs text-rose-300" role="alert">{errs.price}</p>}
     <label className="col-span-6 text-xs text-zinc-400">Next renewal date (optional)<input type="date" value={date} min={`${yearRange(today).min}-01-01`} max={`${yearRange(today).max}-12-31`} onChange={e=>{setDate(e.target.value);setErrs({...errs,date:undefined})}} aria-invalid={!!errs.date||undefined} className={`${inp} mt-1 tabular-nums text-white`}/></label>
     {errs.date&&<p className="col-span-6 -mt-1 text-xs text-rose-300" role="alert">{errs.date}</p>}</div>
    <button onClick={add} className={`${btn} mt-3 w-full bg-lime text-black`}><Plus className="h-4 w-4"/>Add</button>
    <p className="mt-2 text-center text-xs text-zinc-400">Or <Link href="/scan" className="text-lime underline">pick from popular services</Link></p></section>
   <div className="order-5 min-w-0 lg:order-none"><ReminderPrompt/></div>
   <section className={`${card} order-6 min-w-0 p-4 lg:order-none`}><h2 className="font-semibold">Export and backup</h2><p className="mt-1 text-sm text-zinc-400">Your data lives only in this browser. Download a CSV for Excel, Sheets or tax prep, or a JSON backup to restore later.</p>
    <div className="mt-3 flex flex-wrap gap-2"><button onClick={exportCSV} disabled={!real.length} className={sm}><FileSpreadsheet className="h-3.5 w-3.5"/>Download CSV</button><button onClick={exportJSON} disabled={!real.length} className={sm}><Download className="h-3.5 w-3.5"/>Export JSON</button><button onClick={()=>file.current?.click()} className={sm}><Upload className="h-3.5 w-3.5"/>Import JSON</button>
     <button onClick={()=>setDel(true)} className={`${sm} border-rose-900/60 text-rose-300`}><Trash2 className="h-3.5 w-3.5"/>Delete All Data</button></div>
    <input ref={file} type="file" accept="application/json,.json" className="hidden" aria-label="Import backup file" onChange={e=>importJSON(e.target.files?.[0])}/>
    <p className="mt-2 min-h-[1rem] text-xs text-zinc-300" role="status">{note}</p></section>
  </div><div className="order-3 min-w-0 lg:order-none">
   <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 lg:mx-0 lg:px-0">{cats.map(c=>
    <button key={c} onClick={()=>setF(c)} aria-pressed={f===c} className={`flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-sm ${f===c?"border-lime/60 bg-lime/10 text-lime":"border-zinc-800 text-zinc-400"}`}>{c!=="All"&&<CatIcon c={c} className="h-3.5 w-3.5"/>}{c}</button>)}</div>
   <div className="mt-2 flex gap-2">{["All","Personal","Work"].map(t=><button key={t} onClick={()=>setTf(t)} aria-pressed={tf===t} className={`rounded-full border px-3 py-1 text-xs ${tf===t?"border-lime/60 bg-lime/10 text-lime":"border-zinc-800 text-zinc-400"}`}>{t==="All"?"All types":t}</button>)}</div>
   <section className="mt-3 space-y-2" aria-label="Subscriptions">{shown.map(r=>{const warn=r.trial?r.td<=3:r.dated&&r.days<=7;const c=cancelHref(r.n);return(
    <div key={r.id} className={`${card} p-3.5`}><div className="flex items-center gap-3"><ServiceBadge name={r.n} category={r.c}/>
     <div className="min-w-0 flex-1"><p className="truncate font-medium">{r.n}</p><p className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs"><span className="text-zinc-400">{r.c}{r.tag==="Work"?" · Work":""}</span>
      {r.sample?<span className="rounded-full bg-sky-500/10 px-2 py-0.5 text-sky-300">Sample</span>
       :<span className={`rounded-full px-2 py-0.5 ${warn&&!r.sample?"bg-amber-500/10 text-amber-300":"bg-zinc-800 text-zinc-300"}`}>{r.trial?renewalLabel(r.td).replace("Renews","Trial ends"):r.dated?renewalLabel(r.days):"Set renewal date"}</span>}
      {r.unused&&<span className="rounded-full bg-rose-500/10 px-2 py-0.5 text-rose-300">Rarely used</span>}</p></div>
     <p className="text-right font-semibold tabular-nums">{fmt(r.p)}<span className="block text-xs font-normal text-zinc-400">{r.trial?"after trial":r.billingCycle==="yearly"?"per year":"per month"}</span></p></div>
     {!r.sample&&<><div className="mt-3 flex flex-wrap items-center gap-2 border-t border-zinc-800 pt-3">
      <DateField value={r.nr} today={today} onCommit={v=>upd(r.id,{nextRenewalDate:v})} label={`Renewal date for ${r.n}`} className={`${mini} tabular-nums`}/>
      <button onClick={()=>downloadICS(r.n,`Renewal: ${r.n}`,r.nr,`${r.n} renews on ${r.nr}. Tracked in SubSnap.`,r.billingCycle)} disabled={!r.dated} title={r.dated?undefined:"Set a renewal date first"} className={sm}><CalendarPlus className="h-3.5 w-3.5"/>Calendar</button>
      {c.ext?<a href={c.href} target="_blank" rel="noopener noreferrer" onClick={()=>track("cancel_link_clicked")} className={sm}><ExternalLink className="h-3.5 w-3.5"/>Cancel</a>:<Link href={c.href} className={sm}><ExternalLink className="h-3.5 w-3.5"/>Cancel</Link>}
      <button onClick={()=>cloud.saveSync(real.filter(x=>x.id!==r.id))} aria-label={`Remove ${r.n}`} className={`${sm} ml-auto`}><X className="h-3.5 w-3.5"/>Remove</button></div>
     <details className="mt-3"><summary className="cursor-pointer text-xs text-zinc-400">Details: free trial, notes, work or personal</summary>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
       <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={!!r.isFreeTrial} onChange={e=>upd(r.id,{isFreeTrial:e.target.checked,trialEndDate:e.target.checked?(r.trialEndDate||addDays(today,7)):r.trialEndDate})}/>Free trial</label>
       {r.isFreeTrial?<DateField value={r.trialEndDate||""} today={today} onCommit={v=>upd(r.id,{trialEndDate:v})} label={`Trial end date for ${r.n}`} className={`${mini} tabular-nums`}/>:<span/>}
       <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={!!r.unused} onChange={e=>upd(r.id,{unused:e.target.checked})}/>Rarely used</label>
       <select value={r.tag||"Personal"} onChange={e=>upd(r.id,{tag:e.target.value as "Personal"|"Work"})} aria-label={`Type for ${r.n}`} className={mini}><option>Personal</option><option>Work</option></select>
       <input value={r.notes||""} maxLength={200} onChange={e=>upd(r.id,{notes:e.target.value})} placeholder="Notes (optional)" aria-label={`Notes for ${r.n}`} className={`${mini} sm:col-span-2`}/></div></details></>}</div>)})}
    {loaded&&subs.length>0&&!shown.length&&<div className={`${card} p-6 text-center text-zinc-300`} role="status"><p>No subscriptions match this filter.</p><button onClick={()=>{setF("All");setTf("All")}} className="mt-3 inline-flex items-center gap-1.5 text-sm text-lime underline"><FilterX className="h-4 w-4" aria-hidden="true"/>Clear filters</button></div>}
    {loaded&&!subs.length&&<p className={`${card} p-6 text-center text-zinc-300`}>No subscriptions yet. <Link href="/scan" className="text-lime underline">Run the 60-second scan</Link> or <button onClick={goAdd} className="text-lime underline">add one yourself</button>.</p>}
    {filtered&&shown.length>0&&<p className="sr-only" role="status">{shown.length} shown</p>}</section>
  </div></div><Disclaimer/>
 </main></>)}
