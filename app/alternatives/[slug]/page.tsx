import Link from "next/link";
import {notFound} from "next/navigation";
import type {Metadata} from "next";
import {ArrowRight,Check,ChevronRight} from "lucide-react";
import {ALTS,alt,SUBSNAP,CHECKED} from "@/lib/alternatives";
import {card,btn,Disclaimer} from "@/lib/ui";
import {JsonLd,crumbs,faqLd} from "@/lib/seo";
export const dynamicParams=false;
export function generateStaticParams(){return ALTS.map(a=>({slug:a.slug}))}
export function generateMetadata({params}:{params:{slug:string}}):Metadata{const a=alt(params.slug);if(!a)return{};
 return{title:a.title,description:`SubSnap vs ${a.name}: bank access, platforms and price compared. ${a.bank.startsWith("No")?"Both work without a bank login.":"SubSnap needs no bank login."} Facts checked ${CHECKED}.`,alternates:{canonical:`/alternatives/${a.slug}`}}}
export default function Page({params}:{params:{slug:string}}){const a=alt(params.slug);if(!a)notFound();
 const rows:[string,string,string][]=[["Needs a bank login?",SUBSNAP.bank,a.bank],["Where it works",SUBSNAP.platforms,a.platforms],["Price",SUBSNAP.price,a.price],["How subscriptions are found",SUBSNAP.finds,a.finds]];
 const faq:[string,string][]=[[`Is there a ${a.name} alternative without a bank login?`,`Yes. SubSnap shows your monthly and yearly subscription total without connecting a bank: you tap the services you pay for. It is free for up to 5 subscriptions.`],
  [`Is SubSnap better than ${a.name}?`,`It depends on what you need. ${a.better} SubSnap is the better pick if you want a quick, private overview in any browser without sharing bank access.`]];
 return(<main className="mx-auto max-w-4xl px-4 pt-6"><JsonLd data={crumbs([["Home","/"],["Alternatives","/alternatives"],[a.name,`/alternatives/${a.slug}`]])}/><JsonLd data={faqLd(faq)}/>
  <nav aria-label="Breadcrumb"><ol className="flex flex-wrap items-center gap-1 text-sm text-zinc-400"><li><Link href="/" className="hover:text-white">Home</Link></li><ChevronRight className="h-3.5 w-3.5" aria-hidden="true"/><li><Link href="/alternatives" className="hover:text-white">Alternatives</Link></li><ChevronRight className="h-3.5 w-3.5" aria-hidden="true"/><li aria-current="page" className="text-zinc-300">{a.name}</li></ol></nav>
  <h1 className="mt-5 text-3xl font-semibold tracking-tight">{a.title}</h1><p className="mt-3 text-zinc-300">{a.intro}</p>
  <div className="mt-6 space-y-3 sm:hidden">{rows.map(([k,sv,o])=><div key={k} className={`${card} p-4`}><p className="text-sm font-semibold text-zinc-300">{k}</p><dl className="mt-2 space-y-2 text-sm"><div><dt className="font-semibold text-lime">SubSnap</dt><dd className="text-zinc-200">{sv}</dd></div><div><dt className="font-semibold">{a.name}</dt><dd className="text-zinc-300">{o}</dd></div></dl></div>)}</div>
  <div className="mt-6 hidden overflow-x-auto sm:block"><table className="w-full min-w-[520px] border-collapse text-left text-sm"><caption className="sr-only">SubSnap compared with {a.name}</caption>
   <thead><tr className="border-b border-zinc-800"><th scope="col" className="py-3 pr-4 font-medium text-zinc-400"> </th><th scope="col" className="py-3 pr-4 font-semibold text-lime">SubSnap</th><th scope="col" className="py-3 font-semibold">{a.name}</th></tr></thead>
   <tbody>{rows.map(([k,s,o])=><tr key={k} className="border-b border-zinc-900 align-top"><th scope="row" className="py-3 pr-4 font-medium text-zinc-300">{k}</th><td className="py-3 pr-4 text-zinc-200">{s}</td><td className="py-3 text-zinc-300">{o}</td></tr>)}</tbody></table></div>
  <p className="mt-2 text-xs text-zinc-400">{a.name} facts checked {CHECKED} from the sources below. Prices and features change, so check {a.name}&apos;s own site.</p>
  <section className={`${card} mt-6 p-5`}><h2 className="text-lg font-semibold">Why people choose SubSnap</h2><ul className="mt-3 space-y-2">{a.why.map(w=><li key={w} className="flex gap-2 text-zinc-300"><Check className="mt-0.5 h-4 w-4 shrink-0 text-lime" aria-hidden="true"/>{w}</li>)}</ul></section>
  <section className={`${card} mt-4 p-5`}><h2 className="text-lg font-semibold">When {a.name} is the better choice</h2><p className="mt-2 text-zinc-300">{a.better}</p></section>
  <section className="mt-6 rounded-2xl border border-lime/40 bg-lime/5 p-5"><h2 className="text-lg font-semibold">See your subscription total in 60 seconds</h2><p className="mt-1 text-sm text-zinc-400">No bank login, no install, free for 5 subscriptions.</p><Link href="/scan" className={`${btn} mt-4 bg-lime text-black`}>Find My Subs - Free <ArrowRight className="h-4 w-4"/></Link></section>
  <section className="mt-8"><h2 className="text-lg font-semibold">Questions</h2><div className="mt-3 space-y-2">{faq.map(([q,x])=><details key={q} className={`${card} p-4`}><summary className="cursor-pointer font-medium">{q}</summary><p className="mt-2 text-sm text-zinc-300">{x}</p></details>)}</div></section>
  <section className="mt-8"><h2 className="text-sm font-semibold text-zinc-300">Sources</h2><ul className="mt-2 space-y-1 text-sm">{a.sources.map(([t,u])=><li key={u}><a href={u} target="_blank" rel="noopener noreferrer nofollow" className="text-lime underline">{t}</a></li>)}</ul>
   <p className="mt-4 text-sm text-zinc-400">Other comparisons: {ALTS.filter(x=>x.slug!==a.slug).map((x,i)=><span key={x.slug}>{i?", ":""}<Link href={`/alternatives/${x.slug}`} className="text-lime underline">{x.name}</Link></span>)}</p></section>
  <p className="mx-auto mt-10 max-w-2xl px-4 text-center text-xs leading-relaxed text-zinc-400">{a.name} is a trademark of its owner. SubSnap is not affiliated with {a.name}. Comparison based on public information.</p>
  <Disclaimer/></main>)}
