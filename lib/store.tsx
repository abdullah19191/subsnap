"use client";
import {useEffect,useState} from "react";
import {Lock,X} from "lucide-react";
import {CATEGORIES,MAX_PRICE_USD} from "./data";
import {Cycle,todayISO,addDays,parseISO} from "./dates";
import {FREE_ENTITLEMENTS} from "./entitlements";
import {WAITLIST_MAILTO,FREE_LIMIT,PRO} from "./config";
import {useCurrency} from "./currency";
import {Modal,useTitleId} from "./modal";
import {btn} from "./ui";
export type Sub={id:string;n:string;e:string;c:string;p:number;nextRenewalDate:string;billingCycle:Cycle;unused?:boolean;isFreeTrial?:boolean;trialEndDate?:string;notes?:string;tag?:"Personal"|"Work";
 /** Example row shown to first-time visitors. Never saved. */ sample?:boolean};
/** Local ids are never UUIDs: lib/cloud.ts treats UUID ids as rows that already exist in the account. */
export const newId=()=>`l-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`;
/** Renewal and trial dates further than this from today are typos (e.g. year 0006) and are treated as "not set". */
const keepDate=(s:unknown,today:string)=>{if(typeof s!=="string"||!parseISO(s))return"";const y=+s.slice(0,4),t=+today.slice(0,4);return y>=t-10&&y<=t+10?s:""};
export type Skipped={name:string;reason:string};
/** Validates rows from storage or an imported file. Never throws.
 * Rejects rows without a name, with a price of 0 or less, or above the limit; maps unknown categories to "Other";
 * gives every row a unique id; keeps an empty renewal date as "not set" instead of inventing one. */
export function sanitize(raw:unknown,today=todayISO()):{list:Sub[];skipped:Skipped[]}{
 const list:Sub[]=[],skipped:Skipped[]=[];if(!Array.isArray(raw))return{list,skipped};const ids=new Set<string>();
 raw.forEach((r:any,i:number)=>{try{
  const name=typeof r?.n==="string"?r.n.trim().slice(0,80):"";
  if(!name){skipped.push({name:`Row ${i+1}`,reason:"no name"});return}
  const cycle:Cycle=r.billingCycle==="yearly"?"yearly":"monthly";const p=+r.p;
  if(!Number.isFinite(p)||p<=0){skipped.push({name,reason:"price must be more than 0"});return}
  if(p>MAX_PRICE_USD[cycle]){skipped.push({name,reason:`price is above the ${cycle} limit`});return}
  let date=keepDate(r.nextRenewalDate,today);
  if(!date&&r.nextRenewalDate===undefined&&Number.isFinite(+r.d))date=addDays(today,Math.max(0,Math.round(+r.d))); // legacy format: days until renewal
  const trial=keepDate(r.trialEndDate,today);
  let id=typeof r.id==="string"||typeof r.id==="number"?String(r.id).slice(0,64):"";if(!id||ids.has(id))id=newId()+"-"+i;ids.add(id);
  list.push({id,n:name,e:typeof r.e==="string"?r.e:"",c:(CATEGORIES as readonly string[]).includes(r.c)?r.c:"Other",p,nextRenewalDate:date,billingCycle:cycle,unused:!!r.unused,
   isFreeTrial:!!r.isFreeTrial&&!!trial,trialEndDate:trial||undefined,notes:typeof r.notes==="string"?r.notes.slice(0,200):undefined,tag:r.tag==="Work"?"Work":"Personal"})}
  catch{skipped.push({name:`Row ${i+1}`,reason:"could not be read"})}});
 return{list,skipped}}
/** Accepts current data, legacy data (static day count `d`) or junk. Never throws. */
export const migrate=(raw:unknown)=>sanitize(raw).list;
/** Shown only to first-time visitors (no saved list yet), clearly labelled, never saved and never used for alerts. */
const sampleSubs=():Sub[]=>{const t=todayISO();return[{id:"sample-1",n:"Netflix",e:"",c:"Streaming",p:19.99,nextRenewalDate:addDays(t,3),billingCycle:"monthly",sample:true},{id:"sample-2",n:"Spotify",e:"",c:"Music",p:12.99,nextRenewalDate:addDays(t,12),billingCycle:"monthly",sample:true},{id:"sample-3",n:"ChatGPT Plus",e:"",c:"AI",p:20,nextRenewalDate:addDays(t,20),billingCycle:"monthly",sample:true}]};
const read=():{subs:Sub[];fresh:boolean}=>{const raw=localStorage.getItem("ss");if(raw===null)return{subs:[],fresh:true};
 const parsed=JSON.parse(raw);const m=migrate(parsed);if(JSON.stringify(parsed)!==JSON.stringify(m))localStorage.setItem("ss",JSON.stringify(m));return{subs:m,fresh:false}};
export function useStore(){
 const {cur,chCur,fmt}=useCurrency();
 const [subs,setSubs]=useState<Sub[]>([]);const [fresh,setFresh]=useState(false);const [today,setToday]=useState(todayISO());const [loaded,setLoaded]=useState(false);
 useEffect(()=>{
  try{const r=read();setSubs(r.subs);setFresh(r.fresh)}catch{setSubs([])}
  setLoaded(true);
  // Keep every open tab on the latest saved list, so a stale tab can never write old data back.
  const onStorage=(e:StorageEvent)=>{if(e.key!=="ss"&&e.key!==null)return;try{const r=read();setSubs(r.subs);setFresh(r.fresh)}catch{}};
  window.addEventListener("storage",onStorage);const t=setInterval(()=>setToday(todayISO()),60000);
  return()=>{window.removeEventListener("storage",onStorage);clearInterval(t)}},[]);
 const save=(x:Sub[])=>{const real=x.filter(s=>!s.sample);setSubs(real);setFresh(false);try{localStorage.setItem("ss",JSON.stringify(real))}catch{}};
 const sample=loaded&&fresh;
 return {subs:sample?sampleSubs():subs,real:subs,sample,save,cur,chCur,fmt,pro:FREE_ENTITLEMENTS.pro,today,loaded};
}
export function Confirm({title,body,label,onYes,onNo,danger=true,children}:{title:string;body:string;label:string;onYes:()=>void;onNo:()=>void;danger?:boolean;children?:React.ReactNode}){const id=useTitleId();return(
 <Modal onClose={onNo} role="alertdialog" titleId={id}>
  <h2 id={id} className="text-xl font-semibold">{title}</h2><p className="mt-2 text-zinc-400">{body}</p>{children}
  <div className="mt-5 flex gap-3"><button onClick={onNo} className={`${btn} flex-1 border border-zinc-700`}>Cancel</button><button onClick={onYes} className={`${btn} flex-1 ${danger?"bg-rose-500 text-white":"bg-lime text-black"}`}>{label}</button></div></Modal>)}
/** Free-plan limit dialog. `onContinue` adds a second way out (e.g. "Show my result") so the user is never stuck. */
export function Paywall({onClose,onContinue,continueLabel,body}:{onClose:()=>void;onContinue?:()=>void;continueLabel?:string;body?:string}){const id=useTitleId();return(
 <Modal onClose={onClose} titleId={id} panelClass="text-center">
  <button onClick={onClose} aria-label="Close" className="absolute right-4 top-4 text-zinc-400 hover:text-white"><X className="h-5 w-5"/></button>
  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-lime/10 text-lime"><Lock className="h-6 w-6" aria-hidden="true"/></div>
  <h2 id={id} className="mt-4 text-2xl font-semibold tracking-tight">Free plan limit reached</h2>
  <p className="mt-2 text-zinc-400">{body||`Free tracks ${FREE_LIMIT} subscriptions. Pro (unlimited) is coming soon.`}</p>
  <p className="mt-5 text-4xl font-semibold tabular-nums text-lime">${PRO.yearly}<span className="text-base font-normal text-zinc-400">/year</span></p>
  <p className="mb-5 text-sm text-zinc-400">or ${PRO.monthly}/month. Not on sale yet, nothing is charged.</p>
  <a href={WAITLIST_MAILTO} className={`${btn} mt-5 w-full bg-lime text-black hover:brightness-95`}>Join the Pro waitlist</a>
  {onContinue?<button onClick={onContinue} className={`${btn} mt-3 w-full border border-zinc-700`}>{continueLabel||"Continue"}</button>
   :<button onClick={onClose} className="mt-3 text-sm text-zinc-400 hover:text-zinc-200">Not now</button>}
 </Modal>)}
