import Link from "next/link";
import {Check,Clock} from "lucide-react";
import {card,btn} from "@/lib/ui";
import {WAITLIST_MAILTO} from "@/lib/config";
export const metadata={title:"Pricing - SubSnap"};
const Row=({t,soon}:{t:string;soon?:boolean})=><li className={`flex items-start gap-2 ${soon?"text-zinc-500":"text-zinc-200"}`}>{soon?<Clock className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true"/>:<Check className="mt-0.5 h-4 w-4 shrink-0 text-lime" aria-hidden="true"/>}{t}</li>;
export default function P(){return(<main className="mx-auto max-w-4xl px-4 pt-10"><h1 className="text-3xl font-semibold tracking-tight">Simple pricing</h1>
 <p className="mt-2 text-zinc-400">Free stays free. Pro is not on sale yet, so nothing is charged today.</p>
 <div className="mt-6 grid gap-4 md:grid-cols-2">
  <div className={`${card} p-6`}><p className="text-zinc-400">Free, forever</p><p className="text-4xl font-semibold tabular-nums">$0</p>
   <ul className="my-6 space-y-3"><Row t="Up to 5 subscriptions"/><Row t="60-second scan flow"/><Row t="Real renewal dates and 7-day alerts"/><Row t="Calendar reminders (.ics)"/><Row t="Backup: export and import your data"/><Row t="Cancel guide"/></ul>
   <Link href="/scan" className={`${btn} w-full border border-zinc-700 hover:bg-zinc-800`}>Get started</Link></div>
  <div className="rounded-2xl border border-lime/50 bg-lime/5 p-6"><p className="text-lime">Pro <span className="text-xs text-zinc-400">launching soon</span></p>
   <p className="text-4xl font-semibold tabular-nums">$1.00<span className="text-lg font-normal text-zinc-400"> USD / month</span></p>
   <ul className="my-6 space-y-3"><Row t="Unlimited subscriptions"/><Row soon t="Planned: email renewal reminders"/><Row soon t="Planned: price increase alerts"/></ul>
   <a href={WAITLIST_MAILTO} className={`${btn} w-full bg-lime text-black`}>Join the Pro waitlist</a>
   <p className="mt-3 text-xs text-zinc-500">No payment is taken from the waitlist.</p></div></div>
 <section className={`${card} mt-6 p-6 text-sm leading-relaxed text-zinc-400`}><h2 className="text-base font-semibold text-white">Billing terms for Pro</h2>
  <ul className="mt-3 list-disc space-y-1 pl-5"><li>Price: $1.00 USD per month, billed monthly. Taxes may be added at checkout.</li><li>It renews automatically every month until you cancel.</li><li>Cancel anytime in one click from your account. You keep Pro until the end of the period you paid for.</li><li>Refund terms are in our <Link href="/terms#refunds" className="text-lime">Terms (Refunds)</Link> and will be shown again at checkout.</li></ul></section>
</main>)}
