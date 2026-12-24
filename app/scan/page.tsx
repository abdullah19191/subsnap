"use client";
import {Suspense,useEffect,useRef,useState} from "react";
import {useRouter,useSearchParams} from "next/navigation";
import Link from "next/link";
import {Check,ArrowRight,ArrowLeft,TrendingDown,Info,CalendarClock} from "lucide-react";
import {SERVICES,PRICES_CHECKED} from "@/lib/data";
import {useStore,Paywall,Sub,newId} from "@/lib/store";
import {ServiceBadge,CatIcon,Disclaimer,card,btn} from "@/lib/ui";
import {track} from "@/lib/analytics";
import {FREE_LIMIT} from "@/lib/config";
type Step="select"|"review"|"result";
const STEPS:Step[]=["select","review","result"];
const urlFor=(s:Step)=>s==="select"?"/scan":`/scan?step=${s}`;
const key=(n:string)=>n.trim().toLowerCase();
/** Reads ?step= from the URL. Kept in its own Suspense boundary so the rest of the page is rendered on the server (search engines see the full scan page). */
function StepParam({onChange}:{onChange:(s:string|null)=>void}){const p=useSearchParams();const v=p.get("step");useEffect(()=>{onChange(v)},[v]);return null} // eslint-disable-line react-hooks/exhaustive-deps
export default function Scan(){
 const {real,save,fmt,pro,loaded}=useStore();const router=useRouter();const [want,setWant]=useState<string|null>(null);
 const [sel,setSel]=useState<string[]>([]);const [unused,setUnused]=useState<string[]>([]);
 const [pw,setPw]=useState(false);
 const [saved,setSaved]=useState<{added:string[];skipped:string[]}|null>(null);const done=useRef(false);
 const tracked=new Set(real.map(s=>key(s.n)));
 // The step lives in the URL (?step=review|result), so each step is its own history entry and Back / the phone back gesture moves one step back instead of leaving the scan.
 const step:Step=want==="result"&&done.current?"result":(want==="review"||want==="result")&&sel.length?"review":"select";
 useEffect(()=>{if(want&&!sel.length)router.replace("/scan",{scroll:false})},[want]); // eslint-disable-line react-hooks/exhaustive-deps
 useEffect(()=>{setPw(false);window.scrollTo(0,0)},[step]);
 const go=(s:Step)=>router.push(urlFor(s),{scroll:false});
 const chosen=sel.map(n=>SERVICES.find(s=>s.n===n)!).filter(Boolean);const total=chosen.reduce((a,s)=>a+s.p,0);
 const slots=pro?Infinity:Math.max(0,FREE_LIMIT-real.length);const over=chosen.length>slots;
 const toggle=(n:string)=>{if(!sel.length)track("scan_started");
  if(sel.includes(n)){setSel(sel.filter(x=>x!==n));setUnused(unused.filter(x=>x!==n))}else setSel([...sel,n])};
 const markUnused=(n:string)=>setUnused(unused.includes(n)?unused.filter(x=>x!==n):[...unused,n]);
 const unusedChosen=chosen.filter(s=>unused.includes(s.n));const waste=unusedChosen.reduce((a,s)=>a+s.p,0);
 // Adds to the saved list (never replaces it). Renewal dates stay empty until the user sets them, so no alert is based on a guess.
 const commit=()=>{const fresh=chosen.filter(s=>!tracked.has(key(s.n)));const room=pro?fresh.length:Math.max(0,FREE_LIMIT-real.length);
  const add=fresh.slice(0,room).map((s):Sub=>({id:newId(),n:s.n,e:s.e,c:s.c,p:s.p,nextRenewalDate:"",billingCycle:"monthly",unused:unused.includes(s.n),tag:"Personal"}));
  if(add.length)save([...real,...add]);if(!saved||add.length||fresh.length)setSaved({added:add.map(s=>s.n),skipped:fresh.slice(room).map(s=>s.n)});done.current=true;
  track("scan_completed",{count:chosen.length});setPw(false);go("result")};
 const finish=()=>{if(!pro&&over){setPw(true);return}commit()};
 const cats=Object.entries(chosen.reduce((m:Record<string,number>,s)=>(m[s.c]=(m[s.c]||0)+s.p,m),{}));const max=Math.max(1,...cats.map(c=>c[1]));
 const idx=STEPS.indexOf(step);
 const limitMsg=slots===0?`Your free list already has ${FREE_LIMIT} subscriptions. You will still see your full result, but new ones will not be saved.`:`Free tracks ${FREE_LIMIT} subscriptions. You will see your full result; the first ${slots} new ${slots===1?"one is":"ones are"} saved to your dashboard.`;
 return(<><Suspense fallback={null}><StepParam onChange={setWant}/></Suspense>{pw&&<Paywall onClose={()=>setPw(false)} onContinue={commit} continueLabel={slots>0?`Show my result and save the first ${slots}`:"Show my result"} body={limitMsg}/>}
 <main className="mx-auto max-w-5xl px-4 pb-32 pt-6">
  <ol className="mb-6 flex gap-2" aria-label="Progress">{["Select","Review","Result"].map((l,i)=>
   <li key={l} className="flex-1" aria-current={i===idx?"step":undefined}><div className={`h-1 rounded-full ${i<=idx?"bg-lime":"bg-zinc-800"}`}/><p className={`mt-1.5 text-xs ${i===idx?"text-white":"text-zinc-400"}`}>{l}</p></li>)}</ol>
  {step==="select"&&<>
   <h1 className="text-2xl font-semibold tracking-tight">Tap what you pay for</h1>
   <p className="mt-1 text-zinc-400">US list prices for the plan shown, checked {PRICES_CHECKED}. EUR and GBP are approximate conversions. You can edit prices and dates on the dashboard.</p>
   {loaded&&real.length>0&&<p className="mt-3 flex items-start gap-2 rounded-xl border border-zinc-800 bg-zinc-900/60 p-3 text-sm text-zinc-300"><Info className="mt-0.5 h-4 w-4 shrink-0 text-lime" aria-hidden="true"/>You already track {real.length} subscription{real.length===1?"":"s"}. New picks are added to your list; nothing you saved is removed.</p>}
   <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">{SERVICES.map(s=>{const on=sel.includes(s.n);const have=tracked.has(key(s.n));return(
    <button key={s.n} onClick={()=>!have&&toggle(s.n)} aria-pressed={have?undefined:on} aria-disabled={have||undefined} className={`relative rounded-2xl border p-4 text-left transition ${have?"cursor-default border-zinc-800 bg-zinc-900/30 opacity-70":"active:scale-[.98] "+(on?"border-lime/60 bg-lime/5":"border-zinc-800 bg-zinc-900/60 hover:border-zinc-700")}`}>
     {on&&<span className="absolute right-3 top-3 flex h-5 w-5 items-center justify-center rounded-full bg-lime text-black"><Check className="h-3 w-3" strokeWidth={3} aria-hidden="true"/></span>}
     {have&&<span className="absolute right-3 top-3 rounded-full bg-zinc-800 px-2 py-0.5 text-xs text-zinc-300">Tracked</span>}
     <ServiceBadge name={s.n} category={s.c}/><p className="mt-3 text-sm font-semibold">{s.n}</p><p className="text-xs text-zinc-400">{s.plan}</p><p className="mt-1 text-sm tabular-nums text-zinc-300">{fmt(s.p)}<span className="text-zinc-400">/mo</span></p></button>)})}</div>
   <div className="fixed inset-x-0 bottom-0 border-t border-zinc-900 bg-[#0a0a0c]/95 p-4 backdrop-blur" style={{paddingBottom:"max(1rem,env(safe-area-inset-bottom))"}}>
    <div className="mx-auto max-w-5xl">{!pro&&over&&<p className="mb-2 flex items-start gap-2 text-xs text-amber-200" role="status"><Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true"/>{limitMsg}</p>}
     <div className="flex items-center justify-between gap-4"><div><p className="text-xs text-zinc-400">{sel.length} selected{!pro&&` · free plan: ${FREE_LIMIT} max`}</p><p className="text-xl font-semibold tabular-nums">{fmt(total)}<span className="text-sm font-normal text-zinc-400">/month</span></p></div>
      <button disabled={!sel.length} onClick={()=>go("review")} className={`${btn} bg-lime text-black disabled:opacity-40`}>Continue <ArrowRight className="h-4 w-4"/></button></div></div></div></>}
  {step==="review"&&<>
   <h1 className="text-2xl font-semibold tracking-tight">Which do you rarely use?</h1><p className="mt-1 text-zinc-400">Tap to mark. We total what you could save.</p>
   <div className="mt-5 space-y-2">{chosen.map(s=>{const u=unused.includes(s.n);return(
    <button key={s.n} onClick={()=>markUnused(s.n)} aria-pressed={u} className={`flex w-full items-center gap-3 rounded-2xl border p-3.5 text-left ${u?"border-rose-500/40 bg-rose-500/5":"border-zinc-800 bg-zinc-900/60"}`}>
     <ServiceBadge name={s.n} category={s.c}/><span className="flex-1 font-medium">{s.n}</span><span className="tabular-nums text-zinc-300">{fmt(s.p)}</span>
     <span className={`flex h-5 w-5 items-center justify-center rounded-full border ${u?"border-rose-400 bg-rose-400 text-black":"border-zinc-700"}`}>{u&&<Check className="h-3 w-3" strokeWidth={3} aria-hidden="true"/>}</span></button>)})}</div>
   {!pro&&over&&<p className="mt-4 flex items-start gap-2 text-sm text-amber-200" role="status"><Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true"/>{limitMsg}</p>}
   <div className="mt-6 flex gap-3"><button onClick={()=>router.back()} className={`${btn} border border-zinc-800`}><ArrowLeft className="h-4 w-4"/>Back</button><button onClick={finish} className={`${btn} flex-1 bg-lime text-black`}>See my result</button></div></>}
  {step==="result"&&<>
   <div className={`${card} p-6`}><p className="text-sm text-zinc-400">You pay</p><p className="text-5xl font-semibold tabular-nums tracking-tight">{fmt(total)}<span className="text-lg font-normal text-zinc-400">/mo</span></p>
    <p className="mt-1 text-sm tabular-nums text-zinc-400">{fmt(total*12)} per year</p>
    {waste>0&&<div className="mt-5 flex items-start gap-3 rounded-xl border border-rose-500/30 bg-rose-500/5 p-4"><TrendingDown className="mt-0.5 h-5 w-5 shrink-0 text-rose-400" aria-hidden="true"/>
     <p className="text-sm text-rose-200"><span className="font-semibold tabular-nums">{fmt(waste)}/month</span> on {unusedChosen.length} rarely used {unusedChosen.length===1?"subscription":"subscriptions"}, or <span className="font-semibold tabular-nums">{fmt(waste*12)}</span> a year.</p></div>}</div>
   {saved&&<div className={`${card} mt-4 p-5 text-sm text-zinc-300`} role="status">
    <p>{saved.added.length?`Added ${saved.added.length} to your dashboard: ${saved.added.join(", ")}.`:"Nothing new was added to your dashboard."}{real.length>saved.added.length?" Your existing subscriptions were kept.":""}</p>
    {saved.skipped.length>0&&<p className="mt-2 text-amber-200">Not saved (free plan limit of {FREE_LIMIT}): {saved.skipped.join(", ")}. <Link href="/pricing" className="text-lime underline">See Pro</Link></p>}
    {saved.added.length>0&&<p className="mt-2 flex items-start gap-2 text-zinc-400"><CalendarClock className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true"/>Add each renewal date on the dashboard to get renewal alerts and calendar reminders.</p>}</div>}
   <div className={`${card} mt-4 space-y-4 p-5`}><h2 className="font-semibold">Spend by category</h2>{cats.map(([c,v])=>
    <div key={c}><div className="flex items-center justify-between text-sm"><span className="flex items-center gap-2 text-zinc-300"><CatIcon c={c}/>{c}</span><span className="tabular-nums">{fmt(v)}</span></div>
     <div className="mt-2 h-2 rounded-full bg-zinc-800"><div className="h-2 rounded-full bg-lime" style={{width:v/max*100+"%"}}/></div></div>)}</div>
   <div className="mt-5 grid gap-3 sm:grid-cols-2"><Link href="/cancel-guide" className={`${btn} bg-lime text-black`}>See cancel links</Link><Link href="/app" className={`${btn} border border-zinc-800`}>Open dashboard</Link></div></>}
 <Disclaimer/></main></>)}
