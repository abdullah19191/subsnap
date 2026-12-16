import Link from "next/link";
import {ShieldCheck,Lock,Trash2,MousePointerClick,BarChart3,Scissors,ArrowRight} from "lucide-react";
import {ServiceBadge,card,btn} from "@/lib/ui";
const steps=[[MousePointerClick,"Tap what you pay for","Pick from popular services. No typing, no logins."],[BarChart3,"See where the money goes","Monthly and yearly totals, plus what you rarely use."],[Scissors,"Cancel what you do not use","Direct links and exact steps for each service."]] as const;
const trust=[[ShieldCheck,"No bank access"],[Lock,"Data stays on your device"],[Trash2,"Delete everything in 1 click"]] as const;
export default function Home(){return(
<main className="mx-auto max-w-3xl px-4 pb-6 pt-12 sm:pt-20">
 <section>
  <p className="inline-block rounded-full border border-zinc-800 px-3 py-1 text-sm text-zinc-400">For US and Europe · USD, EUR, GBP</p>
  <h1 className="mt-5 text-4xl font-semibold leading-[1.08] tracking-tight sm:text-6xl">Find your forgotten subscriptions in 60 seconds</h1>
  <p className="mt-4 max-w-xl text-lg text-zinc-400">No bank login. No typing. Tap what you pay for and see what it really costs you each month and year.</p>
  <div className="mt-8 flex flex-col gap-3 sm:flex-row">
   <Link href="/scan" className={`${btn} bg-lime text-black hover:brightness-95`}>Find My Subs - Free <ArrowRight className="h-4 w-4"/></Link>
   <Link href="/app" className={`${btn} border border-zinc-800 hover:bg-zinc-900`}>View demo dashboard</Link></div>
  <ul className="mt-8 grid gap-3 sm:grid-cols-3">{trust.map(([I,t])=><li key={t} className="flex items-center gap-2 text-sm text-zinc-400"><I className="h-4 w-4 text-lime" aria-hidden="true"/>{t}</li>)}</ul>
 </section>
 <section className={`${card} mt-12 p-5`}>
  <p className="text-xs uppercase tracking-wider text-zinc-500">Example preview</p>
  <p className="mt-2 text-sm text-zinc-400">You pay</p><p className="text-4xl font-semibold tabular-nums">$47.47<span className="text-base font-normal text-zinc-500">/month</span></p>
  <div className="mt-4 divide-y divide-zinc-800">{[["Netflix","Streaming","$15.49"],["Spotify","Music","$11.99"],["ChatGPT Plus","AI","$20.00"]].map(([n,c,p])=>
   <div key={n} className="flex items-center gap-3 py-3"><ServiceBadge name={n} category={c}/><span className="flex-1 font-medium">{n}</span><span className="tabular-nums text-zinc-300">{p}</span></div>)}</div>
 </section>
 <section className="mt-12 grid gap-3 md:grid-cols-3">{steps.map(([I,t,d],i)=>
  <div key={t} className={`${card} p-5`}><div className="flex h-10 w-10 items-center justify-center rounded-xl bg-lime/10 text-lime"><I className="h-5 w-5" aria-hidden="true"/></div>
   <p className="mt-4 text-xs text-zinc-500">Step {i+1}</p><h3 className="font-semibold">{t}</h3><p className="mt-1 text-sm text-zinc-400">{d}</p></div>)}</section>
 <section className="mt-12 grid grid-cols-2 gap-3">
  <div className={`${card} p-5`}><p className="text-sm text-zinc-400">Free</p><p className="text-3xl font-semibold tabular-nums">$0</p><p className="mt-2 text-sm text-zinc-400">Up to 5 subscriptions</p></div>
  <div className="rounded-2xl border border-lime/50 bg-lime/5 p-5"><p className="text-sm text-lime">Pro <span className="text-zinc-400">(coming soon)</span></p><p className="text-3xl font-semibold tabular-nums">$1<span className="text-base font-normal text-zinc-400">/mo</span></p><p className="mt-2 text-sm text-zinc-400">Unlimited subscriptions</p></div></section>
 <section className={`${card} mt-12 p-6`}><h2 className="text-lg font-semibold">About SubSnap</h2>
  <p className="mt-2 text-zinc-400">Made by an indie maker. No bank access. No selling data. Your subscriptions stay on your device.</p>
  <Link href="/privacy" className="mt-3 inline-flex items-center gap-1 text-lime">Read the privacy policy <ArrowRight className="h-4 w-4"/></Link></section>
</main>)}
