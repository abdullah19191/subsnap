"use client";
import {useState} from "react";
import Link from "next/link";
import {Search} from "lucide-react";
import {SUPPORT_EMAIL} from "./config";
/** Client-side filter for the guide index. The full list is still in the HTML for search engines. */
export default function GuideSearch({items}:{items:{slug:string;name:string;category:string}[]}){
 const [q,setQ]=useState("");const t=q.trim().toLowerCase();
 // Everyday words people type, mapped to guide categories ("gym" should find Planet Fitness, not just "Gym").
 const SYN:Record<string,string>={gym:"Fitness",workout:"Fitness",fitness:"Fitness",tv:"Streaming",movie:"Streaming",video:"Streaming",song:"Music",podcast:"Music",audiobook:"Entertainment",book:"Entertainment",game:"Gaming",console:"Gaming",vpn:"Security",antivirus:"Security",password:"Security",newspaper:"News",dating:"Dating",language:"Education",course:"Education",meal:"Food",delivery:"Food",grocery:"Food",storage:"Cloud",backup:"Cloud",ai:"AI",chatbot:"AI",website:"Software"};
 const cat=Object.entries(SYN).find(([k])=>t.length>=2&&(k.startsWith(t)||t.startsWith(k)))?.[1];
 const hits=t?items.filter(i=>i.name.toLowerCase().includes(t)||i.category.toLowerCase().includes(t)||i.category===cat).sort((a,b)=>+b.name.toLowerCase().includes(t)-+a.name.toLowerCase().includes(t)).slice(0,12):[];
 return(<div className="relative mt-5"><label className="relative block"><span className="sr-only">Search cancel guides</span>
  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" aria-hidden="true"/>
  <input value={q} onChange={e=>setQ(e.target.value)} placeholder={`Search ${items.length} services, e.g. Netflix or gym`} className="w-full rounded-xl border border-zinc-800 bg-zinc-950 py-3 pl-10 pr-3 outline-none focus:border-lime/60" aria-describedby="guide-hits"/></label>
  {t&&<div id="guide-hits" role="status" className="mt-2 rounded-xl border border-zinc-800 bg-zinc-900 p-2">{hits.length?<ul>{hits.map(h=><li key={h.slug}><Link href={`/cancel-guide/${h.slug}`} className="flex justify-between rounded-lg px-3 py-2 text-sm hover:bg-zinc-800"><span>How to cancel {h.name}</span><span className="text-zinc-400">{h.category}</span></Link></li>)}</ul>
   :<p className="px-3 py-2 text-sm text-zinc-300">No guide for that yet. <a className="text-lime underline" href={`mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent("Cancel guide request: "+q)}`}>Ask us to add it</a>.</p>}</div>}</div>)}
