import Link from "next/link";
import {ArrowRight} from "lucide-react";
import {card,btn,Disclaimer} from "@/lib/ui";
import {JsonLd,crumbs,faqLd} from "@/lib/seo";
export const metadata={title:"How to find forgotten subscriptions (without linking your bank)",description:"Six places forgotten subscriptions hide, how to check each one in minutes, and how to stop the next surprise charge. No bank login needed.",alternates:{canonical:"/find-forgotten-subscriptions"},openGraph:{type:"article"}};
const STEPS:[string,string][]=[
 ["Check your phone's app store","On iPhone, open Settings, tap your name, then Subscriptions. On Android, open Google Play, tap your profile, then Payments & subscriptions, then Subscriptions. Many apps bill here, not on your card statement under their own name."],
 ["Read two months of card and bank statements","Look for small repeating amounts and names you do not recognise. Two months catches monthly plans; check last year's statement for the same month to catch yearly renewals."],
 ["Search your email","Search your inbox for \"receipt\", \"subscription\", \"renewal\", \"free trial\" and \"your plan\". Trial sign-up emails show the date the first charge starts."],
 ["Check PayPal and other wallets","In PayPal, open Settings, then Payments, then Manage automatic payments. Amazon and Apple Pay purchases can also hide recurring charges."],
 ["Look at bundles and add-ons","Streaming channels added through Amazon, Roku or YouTube, and bundles such as Apple One or Disney bundles, are billed by the platform, not the service."],
 ["Write down every renewal date","Once you have the list, note each price and renewal date so you can cancel before the next charge, not after."]];
const FAQ:[string,string][]=[
 ["How much do people spend on subscriptions they forgot?","It varies a lot from person to person. The quickest way to know your own number is to list what you pay for and add it up; SubSnap does that in about a minute."],
 ["Can I find subscriptions without giving an app my bank login?","Yes. Your app store, statements, email and PayPal show almost everything. SubSnap then totals it without connecting to your bank."],
 ["What is the fastest way to cancel a subscription?","Use the provider's own account page. Our cancel guides link to the official page for 130 services with the exact steps."]];
export default function Article(){return(<main className="mx-auto max-w-3xl px-4 pt-8">
 <JsonLd data={crumbs([["Home","/"],["Find forgotten subscriptions","/find-forgotten-subscriptions"]])}/><JsonLd data={faqLd(FAQ)}/>
 <JsonLd data={{"@context":"https://schema.org","@type":"Article",headline:"How to find forgotten subscriptions without linking your bank",dateModified:"2026-12-25",author:{"@type":"Organization",name:"SubSnap"},publisher:{"@type":"Organization",name:"SubSnap"},mainEntityOfPage:"/find-forgotten-subscriptions"}}/>
 <article><h1 className="text-3xl font-semibold tracking-tight">How to find forgotten subscriptions (without linking your bank)</h1>
  <p className="mt-2 text-sm text-zinc-400">Updated December 2026 · 4 minute read</p>
  <p className="mt-4 text-zinc-300">Free trials that rolled over, apps billed through your phone, yearly renewals you only see once: forgotten subscriptions hide in a few predictable places. Here is how to check each one in a few minutes, without handing any app your bank login.</p>
  <ol className="mt-6 space-y-4">{STEPS.map(([t,d],i)=><li key={t} className={`${card} p-5`}><h2 className="flex items-center gap-3 text-lg font-semibold"><span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-lime text-sm text-black" aria-hidden="true">{i+1}</span>{t}</h2><p className="mt-2 text-zinc-300">{d}</p></li>)}</ol>
  <section className="mt-6 rounded-2xl border border-lime/40 bg-lime/5 p-5"><h2 className="text-lg font-semibold">Do it in 60 seconds instead</h2><p className="mt-1 text-sm text-zinc-300">Tap the services you pay for and SubSnap adds up your monthly and yearly total, flags what you rarely use, and keeps renewal dates in one place.</p><Link href="/scan" className={`${btn} mt-4 bg-lime text-black`}>Find My Subs - Free <ArrowRight className="h-4 w-4"/></Link></section>
  <section className="mt-8"><h2 className="text-xl font-semibold">Then cancel what you do not use</h2><p className="mt-2 text-zinc-300">Our <Link href="/cancel-guide" className="text-lime underline">cancel guides</Link> cover 130 services, from <Link href="/cancel-guide/netflix" className="text-lime underline">Netflix</Link> and <Link href="/cancel-guide/amazon-prime" className="text-lime underline">Amazon Prime</Link> to <Link href="/cancel-guide/category/fitness" className="text-lime underline">gym memberships</Link>.</p></section>
  <section className="mt-8"><h2 className="text-xl font-semibold">Questions</h2><div className="mt-3 space-y-2">{FAQ.map(([q,a])=><details key={q} className={`${card} p-4`}><summary className="cursor-pointer font-medium">{q}</summary><p className="mt-2 text-sm text-zinc-300">{a}</p></details>)}</div></section></article>
 <Disclaimer/></main>)}
