import Link from "next/link";
import {notFound} from "next/navigation";
import type {Metadata} from "next";
import {ExternalLink,Clock,ChevronRight,ArrowRight} from "lucide-react";
import {GUIDES,guide,related,DIFF_STYLE,faqFor,slugify,GUIDES_UPDATED} from "@/lib/guides";
import {RATE} from "@/lib/data";
import {ServiceBadge,Disclaimer,card,btn} from "@/lib/ui";
import {LINKS_LAST_VERIFIED,SUPPORT_EMAIL} from "@/lib/config";
import {JsonLd,crumbs,faqLd} from "@/lib/seo";
export const dynamicParams=false;
export function generateStaticParams(){return GUIDES.map(g=>({slug:g.slug}))}
export function generateMetadata({params}:{params:{slug:string}}):Metadata{
 const g=guide(params.slug);if(!g)return{};
 const title=`How to cancel ${g.name}: steps and official link`;
 const description=`How to cancel ${g.name} in about ${g.minutes} minutes: step-by-step instructions${g.url?", the official cancel page":""} and what to check before you cancel. Not affiliated with ${g.name}.`;
 return{title,description,alternates:{canonical:`/cancel-guide/${g.slug}`},openGraph:{title,description,type:"article",url:`/cancel-guide/${g.slug}`}}}
const nf=(c:string)=>new Intl.NumberFormat("en-US",{style:"currency",currency:c});
export default function Page({params}:{params:{slug:string}}){
 const g=guide(params.slug);if(!g)notFound();const faq=faqFor(g);const cat=slugify(g.category);
 const howto={"@context":"https://schema.org","@type":"HowTo",name:`How to cancel ${g.name}`,totalTime:`PT${g.minutes}M`,step:g.steps.map((t,i)=>({"@type":"HowToStep",position:i+1,text:t}))};
 return(<main className="mx-auto max-w-3xl px-4 pt-6">
  <JsonLd data={howto}/><JsonLd data={faqLd(faq)}/><JsonLd data={crumbs([["Home","/"],["Cancel guide","/cancel-guide"],[g.category,`/cancel-guide/category/${cat}`],[g.name,`/cancel-guide/${g.slug}`]])}/>
  <nav aria-label="Breadcrumb"><ol className="flex flex-wrap items-center gap-1 text-sm text-zinc-400"><li><Link href="/" className="hover:text-white">Home</Link></li><ChevronRight className="h-3.5 w-3.5" aria-hidden="true"/><li><Link href="/cancel-guide" className="hover:text-white">Cancel guide</Link></li><ChevronRight className="h-3.5 w-3.5" aria-hidden="true"/><li><Link href={`/cancel-guide/category/${cat}`} className="hover:text-white">{g.category}</Link></li><ChevronRight className="h-3.5 w-3.5" aria-hidden="true"/><li aria-current="page" className="text-zinc-300">{g.name}</li></ol></nav>
  <div className="mt-5 flex items-center gap-3"><ServiceBadge name={g.name} category={g.category} className="h-12 w-12"/><div><h1 className="text-3xl font-semibold tracking-tight">How to cancel {g.name}</h1><p className="text-sm text-zinc-400">{g.category} · Guide updated {GUIDES_UPDATED}</p></div></div>
  <div className="mt-5 flex flex-wrap items-center gap-2 text-sm"><span className="inline-flex items-center gap-1.5 rounded-full bg-zinc-800 px-3 py-1 text-zinc-300"><Clock className="h-3.5 w-3.5" aria-hidden="true"/>About {g.minutes} min (estimate)</span><span className={`rounded-full px-3 py-1 ${DIFF_STYLE[g.difficulty]}`}>{g.difficulty}</span></div>
  {g.url?<a href={g.url} target="_blank" rel="noopener noreferrer" className={`${btn} mt-5 w-full bg-lime text-black sm:w-auto`}>Open the official {g.name} page<ExternalLink className="h-4 w-4" aria-hidden="true"/><span className="sr-only"> (opens in a new tab)</span></a>:<p className="mt-5 text-sm text-zinc-400">There is no single online cancel page. Follow the steps below.</p>}
  <section className={`${card} mt-6 p-5`} aria-labelledby="steps"><h2 id="steps" className="text-lg font-semibold">Steps to cancel {g.name}</h2><ol className="mt-3 space-y-3">{g.steps.map((t,i)=><li key={i} className="flex gap-3"><span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-zinc-800 text-xs tabular-nums" aria-hidden="true">{i+1}</span><span className="text-zinc-300">{t}</span></li>)}</ol>
   <p className="mt-4 border-t border-zinc-800 pt-4 text-sm text-zinc-300"><span className="font-semibold text-white">Before you cancel: </span>{g.tip}</p>
   <p className="mt-2 text-xs text-zinc-400">{LINKS_LAST_VERIFIED?`Link last verified: ${LINKS_LAST_VERIFIED}. `:"Link not yet re-verified. "}Menus change, so confirm on {g.name}&apos;s site. Spotted a mistake? <a className="text-lime underline" href={`mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent("Correction: "+g.name+" cancel guide")}`}>Tell us</a>.</p></section>
  {g.usd!==undefined&&<section className={`${card} mt-4 p-5`} aria-labelledby="price"><h2 id="price" className="text-lg font-semibold">Typical {g.name} price</h2><p className="text-sm text-zinc-400">{g.plan}</p><div className="mt-3 grid grid-cols-3 gap-3">{(["USD","EUR","GBP"] as const).map(c=><div key={c}><p className="text-xs text-zinc-400">{c}</p><p className="text-lg font-semibold tabular-nums">{nf(c).format(g.usd!*RATE[c])}</p></div>)}</div>
   <p className="mt-2 text-xs text-zinc-400">US list price per month. EUR and GBP are conversions of the US price, not local prices.</p></section>}
  <section className="mt-4 rounded-2xl border border-lime/40 bg-lime/5 p-5"><h2 className="text-lg font-semibold">Keeping {g.name}? Get a reminder before the next charge</h2>
   <p className="mt-1 text-sm text-zinc-400">Track {g.name} in SubSnap with its renewal date, see your real monthly total and add a calendar reminder. No bank login.</p>
   <div className="mt-4 flex flex-col gap-3 sm:flex-row"><Link href="/scan" className={`${btn} bg-lime text-black`}>Find My Subs - Free <ArrowRight className="h-4 w-4"/></Link><Link href="/app" className={`${btn} border border-zinc-700`}>Open dashboard</Link></div></section>
  <section className="mt-8" aria-labelledby="faq"><h2 id="faq" className="text-lg font-semibold">{g.name} cancellation FAQ</h2><div className="mt-3 space-y-2">{faq.map(([q,a])=><details key={q} className={`${card} p-4`}><summary className="cursor-pointer font-medium">{q}</summary><p className="mt-2 text-sm text-zinc-300">{a}</p></details>)}</div></section>
  <section className="mt-8"><h2 className="text-lg font-semibold">Related guides</h2><div className="mt-3 grid gap-3 sm:grid-cols-3">{related(g).map(r=>
   <Link key={r.slug} href={`/cancel-guide/${r.slug}`} className={`${card} flex items-center gap-3 p-3 transition hover:border-zinc-700`}><ServiceBadge name={r.name} category={r.category}/><span className="text-sm font-medium">Cancel {r.name}</span></Link>)}</div>
   <p className="mt-3 text-sm"><Link href={`/cancel-guide/category/${cat}`} className="text-lime underline">All {g.category.toLowerCase()} cancel guides</Link></p></section>
  <Disclaimer/></main>)}
