import Link from "next/link";
import {ExternalLink,Clock} from "lucide-react";
import {GUIDES,DIFF_STYLE,GUIDE_CATEGORIES,GUIDES_UPDATED} from "@/lib/guides";
import {ServiceBadge,Disclaimer,card} from "@/lib/ui";
import {LINKS_LAST_VERIFIED} from "@/lib/config";
import GuideSearch from "@/lib/guide-search";
import {JsonLd,crumbs} from "@/lib/seo";
export const metadata={title:`How to cancel subscriptions: ${GUIDES.length} step-by-step guides`,description:`Step-by-step guides and official links to cancel ${GUIDES.length} subscriptions, including Netflix, Spotify, Adobe, Amazon Prime, Xbox Game Pass, dating apps and gym memberships.`,alternates:{canonical:"/cancel-guide"}};
export default function C(){return(<main className="mx-auto max-w-5xl px-4 pt-8">
 <JsonLd data={crumbs([["Home","/"],["Cancel guide","/cancel-guide"]])}/>
 <JsonLd data={{"@context":"https://schema.org","@type":"ItemList",name:"Subscription cancel guides",numberOfItems:GUIDES.length,itemListElement:GUIDES.map((g,i)=>({"@type":"ListItem",position:i+1,name:`How to cancel ${g.name}`,url:`/cancel-guide/${g.slug}`}))}}/>
 <h1 className="text-3xl font-semibold tracking-tight">How to cancel any subscription</h1>
 <p className="mt-2 text-zinc-400">{GUIDES.length} step-by-step guides with the official cancel page for each service. Guides updated {GUIDES_UPDATED}. Steps can change, so always confirm on the provider&apos;s site. {LINKS_LAST_VERIFIED?`Links last verified: ${LINKS_LAST_VERIFIED}.`:"Links have not been re-verified yet."}</p>
 <GuideSearch items={GUIDES.map(g=>({slug:g.slug,name:g.name,category:g.category}))}/>
 <nav aria-label="Categories" className="mt-5 flex flex-wrap gap-2">{GUIDE_CATEGORIES.map(c=><Link key={c.slug} href={`/cancel-guide/category/${c.slug}`} className="rounded-full border border-zinc-800 px-3 py-1.5 text-sm text-zinc-300 hover:border-zinc-600">{c.name} <span className="text-zinc-400">({c.count})</span></Link>)}</nav>
 {GUIDE_CATEGORIES.map(c=><section key={c.slug} className="mt-10" aria-labelledby={`cat-${c.slug}`}>
  <h2 id={`cat-${c.slug}`} className="text-xl font-semibold"><Link href={`/cancel-guide/category/${c.slug}`} className="hover:text-lime">{c.name} subscriptions</Link></h2>
  <div className="mt-3 grid gap-3 md:grid-cols-2">{GUIDES.filter(g=>g.category===c.name).map(g=><div key={g.slug} className={`${card} flex items-start gap-3 p-4`}><ServiceBadge name={g.name} category={g.category}/>
   <div className="min-w-0 flex-1"><Link href={`/cancel-guide/${g.slug}`} className="font-semibold hover:text-lime">How to cancel {g.name}</Link>
    <p className="mt-1 flex flex-wrap items-center gap-2 text-xs"><span className="inline-flex items-center gap-1 text-zinc-400"><Clock className="h-3 w-3" aria-hidden="true"/>~{g.minutes} min</span><span className={`rounded-full px-2 py-0.5 ${DIFF_STYLE[g.difficulty]}`}>{g.difficulty}</span></p>
    {g.url&&<a href={g.url} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-1.5 text-sm text-lime">Official page<ExternalLink className="h-3.5 w-3.5" aria-hidden="true"/><span className="sr-only"> for {g.name} (opens in a new tab)</span></a>}</div></div>)}</div></section>)}
 <Disclaimer/></main>)}
