import Link from "next/link";
import {Check,Clock} from "lucide-react";
import {card,btn} from "@/lib/ui";
const W="mailto:hello@subsnap.app?subject=SubSnap%20Pro%20waitlist";
export const metadata={title:"Pricing - SubSnap"};
const Row=({t,soon}:{t:string;soon?:boolean})=><li className={`flex items-center gap-2 ${soon?"text-zinc-500":"text-zinc-200"}`}>{soon?<Clock className="h-4 w-4" aria-hidden="true"/>:<Check className="h-4 w-4 text-lime" aria-hidden="true"/>}{t}</li>;
export default function P(){return(<main className="mx-auto max-w-3xl px-4 pt-10"><h1 className="text-3xl font-semibold tracking-tight">Simple pricing</h1>
 <p className="mt-2 text-zinc-400">Less than a coffee. Cancel anytime.</p>
 <div className="mt-6 grid gap-4 md:grid-cols-2">
  <div className={`${card} p-6`}><p className="text-zinc-400">Free</p><p className="text-4xl font-semibold tabular-nums">$0</p>
   <ul className="my-6 space-y-3"><Row t="Up to 5 subscriptions"/><Row t="60-second scan flow"/><Row t="Cancel guide"/></ul>
   <Link href="/scan" className={`${btn} w-full border border-zinc-700 hover:bg-zinc-800`}>Get started</Link></div>
  <div className="rounded-2xl border border-lime/50 bg-lime/5 p-6"><p className="text-lime">Pro <span className="text-xs text-zinc-400">coming soon</span></p><p className="text-4xl font-semibold tabular-nums">$1<span className="text-lg font-normal text-zinc-400">/month</span></p>
   <ul className="my-6 space-y-3"><Row t="Unlimited subscriptions"/><Row soon t="Planned: email renewal reminders"/><Row soon t="Planned: price increase alerts"/></ul>
   <a href={W} className={`${btn} w-full bg-lime text-black`}>Join the Pro waitlist</a></div></div></main>)}
