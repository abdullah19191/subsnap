import Link from "next/link";
import {ShieldCheck,Lock,Trash2,MousePointerClick,BarChart3,Scissors,ArrowRight} from "lucide-react";
import {card,btn,Disclaimer} from "@/lib/ui";
import Demo from "@/lib/demo";
import {JsonLd,faqLd} from "@/lib/seo";
import {GUIDES} from "@/lib/guides";
import {supabaseConfigured} from "@/lib/supabase/env";
export const metadata={title:{absolute:"SubSnap: find forgotten subscriptions in 60 seconds, no bank login"},description:"Tap the subscriptions you pay for and see your real monthly and yearly cost. No bank login, no install. Free for 5 subscriptions, plus 130 cancel guides.",alternates:{canonical:"/"}};
const POPULAR=["netflix","amazon-prime","spotify","disney","hulu","planet-fitness","xbox-game-pass","adobe"];
const FAQ:[string,string][]=[
 ["Do I need to connect my bank?","No. SubSnap never asks for bank logins or card numbers. You tap the services you pay for and it adds up your monthly and yearly cost."],
 ["Is SubSnap free?","Yes, for up to 5 subscriptions, including renewal dates, 7-day alerts, calendar reminders and every cancel guide. Pro will be $3.99 a month or $29 a year."],
 ["Where is my data stored?",supabaseConfigured?"In guest mode, only in your browser on your device. If you choose to sign in, your list syncs to your account so you can use it on other devices.":"Only in your browser on your device. Nothing is sent to us. Use Export to keep a backup or move your list to another device."],
 ["Can SubSnap cancel subscriptions for me?","No. SubSnap shows you the official cancel page and the exact steps for 130 services, so you cancel directly with the provider and stay in control."]];
const APP_LD={"@context":"https://schema.org","@type":"WebApplication",name:"SubSnap",url:"/",applicationCategory:"FinanceApplication",operatingSystem:"Any (web browser)",browserRequirements:"Requires JavaScript",description:"Subscription tracker that works without a bank login.",offers:{"@type":"Offer",price:"0",priceCurrency:"USD",description:"Free for up to 5 subscriptions"}};
const steps=[[MousePointerClick,"Tap what you pay for","Pick from popular services. No typing, no logins."],[BarChart3,"See where the money goes","Monthly and yearly totals, plus what you rarely use."],[Scissors,"Cancel what you do not use","Direct links and exact steps for each service."]] as const;
const trust=[[ShieldCheck,"No bank access"],[Lock,"Data stays on your device"],[Trash2,"Delete everything in 1 click"]] as const;
export default function Home(){return(
<main className="mx-auto max-w-6xl px-4 pb-6 pt-10 sm:pt-16"><JsonLd data={APP_LD}/>
 <section className="grid items-center gap-10 lg:grid-cols-2"><div className="rise">
  <p className="inline-block rounded-full border border-zinc-800 px-3 py-1 text-sm text-zinc-400">For US and Europe · USD, EUR, GBP</p>
  <h1 className="mt-5 text-4xl font-semibold leading-[1.08] tracking-tight sm:text-6xl">Find your forgotten subscriptions in 60 seconds</h1>
  <p className="mt-4 max-w-xl text-lg text-zinc-400">No bank login. No typing. Tap what you pay for and see what it really costs you each month and year.</p>
  <div className="mt-8 flex flex-col gap-3 sm:flex-row">
   <Link href="/scan" className={`${btn} bg-lime text-black hover:brightness-95`}>Find My Subs - Free <ArrowRight className="h-4 w-4"/></Link>
   <Link href="/app" className={`${btn} border border-zinc-800 hover:bg-zinc-900`}>View demo dashboard</Link></div>
  <ul className="mt-8 grid gap-3 sm:grid-cols-3">{trust.map(([I,t])=><li key={t} className="flex items-center gap-2 text-sm text-zinc-400"><I className="h-4 w-4 text-lime" aria-hidden="true"/>{t}</li>)}</ul></div><Demo/>
 </section>
 <section className="mt-12" aria-labelledby="how-it-works"><h2 id="how-it-works" className="text-lg font-semibold">How it works</h2><div className="mt-3 grid gap-3 md:grid-cols-3">{steps.map(([I,t,d],i)=>
  <div key={t} className={`${card} rise p-5 transition hover:-translate-y-0.5 hover:border-zinc-700`}><div className="flex h-10 w-10 items-center justify-center rounded-xl bg-lime/10 text-lime"><I className="h-5 w-5" aria-hidden="true"/></div>
   <p className="mt-4 text-xs text-zinc-400">Step {i+1}</p><h3 className="font-semibold">{t}</h3><p className="mt-1 text-sm text-zinc-400">{d}</p></div>)}</div></section>
 <section className="mt-12" aria-labelledby="pricing-h"><h2 id="pricing-h" className="text-lg font-semibold">Pricing</h2><div className="mt-3 grid gap-3 sm:grid-cols-2">
  <div className={`${card} p-5`}><p className="text-sm text-zinc-400">Free</p><p className="text-3xl font-semibold tabular-nums">$0</p><p className="mt-2 text-sm text-zinc-400">Up to 5 subscriptions</p></div>
  <div className="rounded-2xl border border-lime/50 bg-lime/5 p-5"><p className="text-sm text-lime">Pro <span className="text-zinc-400">(coming soon)</span></p><p className="text-3xl font-semibold tabular-nums">$3.99<span className="text-base font-normal text-zinc-400">/month</span></p><p className="text-sm text-zinc-400">or $29/year (save 39%)</p><p className="mt-2 text-sm text-zinc-400">Unlimited subscriptions</p></div></div><p className="mt-2 text-sm"><Link href="/pricing" className="text-lime underline">Pricing details and 14-day refund</Link></p></section>
 <section className="mt-12" aria-labelledby="popular"><h2 id="popular" className="text-lg font-semibold">Popular cancel guides</h2>
  <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">{POPULAR.map(s=>GUIDES.find(g=>g.slug===s)).filter(Boolean).map(g=><Link key={g!.slug} href={`/cancel-guide/${g!.slug}`} className={`${card} px-4 py-3 text-sm hover:border-zinc-700`}>How to cancel {g!.name}</Link>)}</div>
  <p className="mt-3 text-sm"><Link href="/cancel-guide" className="text-lime underline">See all {GUIDES.length} cancel guides</Link> · <Link href="/alternatives" className="text-lime underline">Compare with Rocket Money, Bobby and others</Link></p></section>
 <section className="mt-12" aria-labelledby="faq"><JsonLd data={faqLd(FAQ)}/><h2 id="faq" className="text-lg font-semibold">Questions</h2><div className="mt-3 space-y-2">{FAQ.map(([q,a])=><details key={q} className={`${card} p-4`}><summary className="cursor-pointer font-medium">{q}</summary><p className="mt-2 text-sm text-zinc-300">{a}</p></details>)}</div></section>
 <section className={`${card} mt-12 p-6`}><h2 className="text-lg font-semibold">About SubSnap</h2>
  <p className="mt-2 text-zinc-400">Made by an indie maker. No bank access. No selling data. Your subscriptions stay on your device.</p>
  <Link href="/privacy" className="mt-3 inline-flex items-center gap-1 text-lime">Read the privacy policy <ArrowRight className="h-4 w-4"/></Link></section>
<Disclaimer/></main>)}