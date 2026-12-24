"use client";
import Link from "next/link";
import {usePathname} from "next/navigation";
import {Zap} from "lucide-react";
import {useCurrency} from "./currency";
const LINKS=[["/scan","Scan"],["/app","Dashboard"],["/cancel-guide","Cancel guide"],["/pricing","Pricing"]] as const;
/** Site header, rendered once in the root layout so every page has it. The current section is highlighted and marked aria-current="page". */
export function Nav(){
 const path=usePathname()||"/";const {cur,chCur}=useCurrency();
 const isOn=(h:string)=>path===h||path.startsWith(h+"/");
 return(<header className="sticky top-0 z-40 border-b border-zinc-900 bg-[#0a0a0c]/90 backdrop-blur">
  <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-y-2 px-4 py-3">
   <Link href="/" aria-current={path==="/"?"page":undefined} className="flex items-center gap-2 text-lg font-semibold tracking-tight"><span className="flex h-8 w-8 items-center justify-center rounded-lg bg-lime text-black"><Zap className="h-4 w-4" aria-hidden="true"/></span>SubSnap</Link>
   <nav aria-label="Main" className="order-last flex w-full gap-4 whitespace-nowrap text-sm sm:order-none sm:w-auto sm:gap-5">{LINKS.map(([h,l])=>{const on=isOn(h);return(
    <Link key={h} href={h} aria-current={on?"page":undefined} className={`border-b-2 pb-0.5 ${on?"border-lime font-medium text-white":"border-transparent text-zinc-400 hover:text-white"}`}>{l}</Link>)})}</nav>
   <div className="flex rounded-lg border border-zinc-800 p-0.5" role="group" aria-label="Currency">{["USD","EUR","GBP"].map(c=>
    <button key={c} onClick={()=>chCur(c)} aria-pressed={cur===c} className={`rounded-md px-2.5 py-1 text-xs font-medium ${cur===c?"bg-zinc-800 text-white":"text-zinc-400 hover:text-zinc-200"}`}>{c}</button>)}</div>
  </div></header>)}
