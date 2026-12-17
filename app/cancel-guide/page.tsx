import {ExternalLink} from "lucide-react";
import {SERVICES} from "@/lib/data";
import {ServiceBadge,Disclaimer,card} from "@/lib/ui";
import {LINKS_LAST_VERIFIED} from "@/lib/config";
export const metadata={title:"How to cancel subscriptions - SubSnap"};
export default function C(){return(<main className="mx-auto max-w-5xl px-4 pt-8">
 <h1 className="text-3xl font-semibold tracking-tight">Cancel guide</h1><p className="mt-2 text-zinc-400">Steps can change. Always confirm on the provider&apos;s site. {LINKS_LAST_VERIFIED?`Last verified: ${LINKS_LAST_VERIFIED}.`:"Links have not been re-verified yet."}</p>
 <div className="mt-6 grid gap-3 md:grid-cols-2">{SERVICES.map(s=><div key={s.n} className={`${card} flex items-start gap-3 p-4`}><ServiceBadge name={s.n} category={s.c}/>
  <div className="min-w-0 flex-1"><div className="flex items-center justify-between gap-3"><div><h2 className="font-semibold">{s.n}</h2><p className="text-xs text-zinc-500">{s.c}</p></div>
   {s.u&&<a href={s.u} target="_blank" rel="noopener noreferrer" className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-zinc-700 px-3 py-1.5 text-sm text-lime hover:bg-zinc-800">Open<ExternalLink className="h-3.5 w-3.5" aria-hidden="true"/></a>}</div>
   <p className="mt-2 text-sm text-zinc-400">{s.s}</p></div></div>)}</div><Disclaimer/></main>)}