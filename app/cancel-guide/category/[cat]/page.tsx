import Link from "next/link";
import {notFound} from "next/navigation";
import type {Metadata} from "next";
import {ChevronRight,Clock,ArrowRight} from "lucide-react";
import {GUIDES,GUIDE_CATEGORIES,categoryBySlug,DIFF_STYLE} from "@/lib/guides";
import {ServiceBadge,Disclaimer,card,btn} from "@/lib/ui";
import {JsonLd,crumbs} from "@/lib/seo";
export const dynamicParams=false;
export function generateStaticParams(){return GUIDE_CATEGORIES.map(c=>({cat:c.slug}))}
export function generateMetadata({params}:{params:{cat:string}}):Metadata{const c=categoryBySlug(params.cat);if(!c)return{};
 const list=GUIDES.filter(g=>g.category===c.name).slice(0,4).map(g=>g.name).join(", ");
 return{title:`How to cancel ${c.name.toLowerCase()} subscriptions (${c.count} guides)`,description:`Step-by-step cancel guides and official links for ${c.count} ${c.name.toLowerCase()} subscriptions, including ${list}.`,alternates:{canonical:`/cancel-guide/category/${c.slug}`}}}
export default function Cat({params}:{params:{cat:string}}){const c=categoryBySlug(params.cat);if(!c)notFound();const list=GUIDES.filter(g=>g.category===c.name);
 return(<main className="mx-auto max-w-5xl px-4 pt-6">
  <JsonLd data={crumbs([["Home","/"],["Cancel guide","/cancel-guide"],[c.name,`/cancel-guide/category/${c.slug}`]])}/>
  <nav aria-label="Breadcrumb"><ol className="flex flex-wrap items-center gap-1 text-sm text-zinc-400"><li><Link href="/" className="hover:text-white">Home</Link></li><ChevronRight className="h-3.5 w-3.5" aria-hidden="true"/><li><Link href="/cancel-guide" className="hover:text-white">Cancel guide</Link></li><ChevronRight className="h-3.5 w-3.5" aria-hidden="true"/><li aria-current="page" className="text-zinc-300">{c.name}</li></ol></nav>
  <h1 className="mt-5 text-3xl font-semibold tracking-tight">How to cancel {c.name.toLowerCase()} subscriptions</h1>
  <p className="mt-2 text-zinc-400">{c.count} guides with the official page and exact steps for each service. Not sure which {c.name.toLowerCase()} subscriptions you still pay for? Run the free 60-second scan.</p>
  <div className="mt-6 grid gap-3 md:grid-cols-2">{list.map(g=><Link key={g.slug} href={`/cancel-guide/${g.slug}`} className={`${card} flex items-center gap-3 p-4 transition hover:border-zinc-700`}><ServiceBadge name={g.name} category={g.category}/>
   <span className="min-w-0 flex-1"><span className="block font-semibold">How to cancel {g.name}</span><span className="mt-1 flex items-center gap-2 text-xs"><span className="inline-flex items-center gap-1 text-zinc-400"><Clock className="h-3 w-3" aria-hidden="true"/>~{g.minutes} min</span><span className={`rounded-full px-2 py-0.5 ${DIFF_STYLE[g.difficulty]}`}>{g.difficulty}</span></span></span></Link>)}</div>
  <section className="mt-8 rounded-2xl border border-lime/40 bg-lime/5 p-5"><h2 className="text-lg font-semibold">See what all your subscriptions cost</h2><p className="mt-1 text-sm text-zinc-400">Tap what you pay for and get your monthly and yearly total. No bank login.</p><Link href="/scan" className={`${btn} mt-4 bg-lime text-black`}>Find My Subs - Free <ArrowRight className="h-4 w-4"/></Link></section>
  <nav aria-label="Other categories" className="mt-8"><h2 className="text-lg font-semibold">Other categories</h2><div className="mt-3 flex flex-wrap gap-2">{GUIDE_CATEGORIES.filter(x=>x.slug!==c.slug).map(x=><Link key={x.slug} href={`/cancel-guide/category/${x.slug}`} className="rounded-full border border-zinc-800 px-3 py-1.5 text-sm text-zinc-300 hover:border-zinc-600">{x.name}</Link>)}</div></nav>
  <Disclaimer/></main>)}
