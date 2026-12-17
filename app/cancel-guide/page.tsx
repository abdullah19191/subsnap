import Link from "next/link";
import {ExternalLink,Clock} from "lucide-react";
import {GUIDES,DIFF_STYLE} from "@/lib/guides";
import {ServiceBadge,Disclaimer,card} from "@/lib/ui";
import {LINKS_LAST_VERIFIED} from "@/lib/config";
export const metadata={title:"How to cancel subscriptions: step-by-step guides | SubSnap",description:"Step-by-step guides and official links to cancel Netflix, Spotify, Adobe, Amazon Prime, gym memberships and more.",alternates:{canonical:"/cancel-guide"}};
export default function C(){return(<main className="mx-auto max-w-5xl px-4 pt-8">
 <h1 className="text-3xl font-semibold tracking-tight">Cancel guide</h1><p className="mt-2 text-zinc-400">Steps can change. Always confirm on the provider&apos;s site. {LINKS_LAST_VERIFIED?`Last verified: ${LINKS_LAST_VERIFIED}.`:"Links have not been re-verified yet."}</p>
 <div className="mt-6 grid gap-3 md:grid-cols-2">{GUIDES.map(g=><div key={g.slug} className={`${card} flex items-start gap-3 p-4`}><ServiceBadge name={g.name} category={g.category}/>
  <div className="min-w-0 flex-1"><Link href={`/cancel-guide/${g.slug}`} className="font-semibold hover:text-lime">How to cancel {g.name}</Link>
   <p className="mt-1 flex flex-wrap items-center gap-2 text-xs"><span className="text-zinc-500">{g.category}</span><span className="inline-flex items-center gap-1 text-zinc-400"><Clock className="h-3 w-3" aria-hidden="true"/>~{g.minutes} min</span><span className={`rounded-full px-2 py-0.5 ${DIFF_STYLE[g.difficulty]}`}>{g.difficulty}</span></p>
   {g.url&&<a href={g.url} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-1.5 text-sm text-lime">Official page<ExternalLink className="h-3.5 w-3.5" aria-hidden="true"/></a>}</div></div>)}</div>
 <Disclaimer/></main>)}
