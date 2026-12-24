import Link from "next/link";
import {Check,Clock} from "lucide-react";
import {card,btn} from "@/lib/ui";
import {WAITLIST_MAILTO,PRO,PRO_YEARLY_SAVING,PRO_YEARLY_SAVING_PCT,REFUND_DAYS,FREE_LIMIT,SUPPORT_EMAIL} from "@/lib/config";
import ReminderPrompt from "@/lib/waitlist";
import {JsonLd,faqLd} from "@/lib/seo";
export const metadata={title:"Pricing: free for 5 subscriptions, Pro $3.99/month or $29/year",description:`SubSnap is free for up to ${FREE_LIMIT} subscriptions. Pro will be $${PRO.monthly}/month or $${PRO.yearly}/year with a ${REFUND_DAYS}-day full refund.`,alternates:{canonical:"/pricing"}};
const usd=(n:number)=>`$${n.toFixed(2).replace(/\.00$/,"")}`;
const FAQ:[string,string][]=[
 ["Is SubSnap really free?",`Yes. Free tracks up to ${FREE_LIMIT} subscriptions with renewal dates, 7-day alerts, calendar reminders, backup and every cancel guide. No card is needed.`],
 ["Do I need to connect my bank?","No. SubSnap never asks for bank logins or card numbers. You tap the services you pay for, and your list stays in your browser on your device."],
 ["What will Pro cost?",`$${PRO.monthly} a month, or $${PRO.yearly} a year (about $${(PRO.yearly/12).toFixed(2)} a month, ${PRO_YEARLY_SAVING_PCT}% less than paying monthly). Pro is not on sale yet, and nothing is charged today.`],
 ["Can I get a refund?",`Yes. You can ask for a full refund within ${REFUND_DAYS} days of any Pro charge, including a renewal. Email ${SUPPORT_EMAIL} from the address on your account.`],
 ["How do I cancel Pro?","When Pro launches you will be able to cancel at any time from the dashboard. You keep Pro until the end of the period you paid for, and you will not be charged again."]];
const Row=({t,soon}:{t:string;soon?:boolean})=><li className={`flex items-start gap-2 ${soon?"text-zinc-400":"text-zinc-200"}`}>{soon?<Clock className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true"/>:<Check className="mt-0.5 h-4 w-4 shrink-0 text-lime" aria-hidden="true"/>}{t}</li>;
export default function P(){return(<main className="mx-auto max-w-5xl px-4 pt-10"><JsonLd data={faqLd(FAQ)}/>
 <h1 className="text-3xl font-semibold tracking-tight">Simple pricing</h1>
 <p className="mt-2 text-zinc-400">Free stays free. Pro is not on sale yet, so nothing is charged today.</p>
 <div className="mt-6 grid gap-4 md:grid-cols-3">
  <div className={`${card} p-6`}><h2 className="text-zinc-300">Free, forever</h2><p className="text-4xl font-semibold tabular-nums">$0</p>
   <ul className="my-6 space-y-3"><Row t={`Up to ${FREE_LIMIT} subscriptions`}/><Row t="Real renewal dates and 7-day alerts"/><Row t="Free-trial tracker with calendar reminders"/><Row t="Calendar reminders (.ics)"/><Row t="Backup: export and import your data"/><Row t="Every cancel guide"/></ul>
   <Link href="/scan" className={`${btn} w-full border border-zinc-700 hover:bg-zinc-800`}>Get started</Link></div>
  <div className={`${card} p-6`}><h2 className="text-lime">Pro monthly <span className="text-xs text-zinc-400">launching soon</span></h2>
   <p className="text-4xl font-semibold tabular-nums">{usd(PRO.monthly)}<span className="text-lg font-normal text-zinc-400"> / month</span></p>
   <p className="mt-1 text-sm text-zinc-400">Billed monthly. Cancel any time.</p>
   <ul className="my-6 space-y-3"><Row t="Everything in Free"/><Row t="Unlimited subscriptions"/><Row t="CSV export for taxes and freelancers"/><Row soon t="Planned: email and trial-ending reminders"/><Row soon t="Planned: price increase alerts"/></ul>
   <a href={WAITLIST_MAILTO} className={`${btn} w-full border border-lime/60 text-lime`}>Join the Pro waitlist</a></div>
  <div className="rounded-2xl border border-lime/50 bg-lime/5 p-6"><h2 className="text-lime">Pro yearly <span className="rounded-full bg-lime px-2 py-0.5 text-xs font-semibold text-black">Save {PRO_YEARLY_SAVING_PCT}%</span></h2>
   <p className="text-4xl font-semibold tabular-nums">{usd(PRO.yearly)}<span className="text-lg font-normal text-zinc-400"> / year</span></p>
   <p className="mt-1 text-sm text-zinc-400">About ${(PRO.yearly/12).toFixed(2)} a month. Save ${PRO_YEARLY_SAVING.toFixed(2)} a year compared with monthly.</p>
   <ul className="my-6 space-y-3"><Row t="Everything in Pro monthly"/><Row t="One payment a year"/><Row soon t="Coming soon: shared household lists"/></ul>
   <a href={WAITLIST_MAILTO} className={`${btn} w-full bg-lime text-black`}>Join the Pro waitlist</a></div></div>
 <p className="mt-3 text-center text-xs text-zinc-400">No payment is taken from the waitlist. {REFUND_DAYS}-day full refund on every Pro charge once Pro launches.</p>
 <div className="mt-6"><ReminderPrompt/></div>
 <section className={`${card} mt-6 p-6 text-sm leading-relaxed text-zinc-300`} aria-labelledby="billing"><h2 id="billing" className="text-base font-semibold text-white">Billing terms for Pro</h2>
  <ul className="mt-3 list-disc space-y-1 pl-5"><li>Prices: ${PRO.monthly} USD per month, or ${PRO.yearly.toFixed(2)} USD per year billed once a year. Taxes may be added at checkout.</li><li>Your plan renews automatically at the end of each month or year until you cancel. For yearly plans we will email you before the renewal.</li><li>When Pro launches, you will be able to cancel anytime in one click and keep Pro until the end of the period you paid for.</li><li>Full refund if you ask within {REFUND_DAYS} days of any charge. Details are in our <Link href="/terms#refunds" className="text-lime underline">Terms (Refunds)</Link> and will be shown again at checkout.</li></ul></section>
 <section className="mt-8" aria-labelledby="faq"><h2 id="faq" className="text-xl font-semibold">Pricing questions</h2><div className="mt-3 space-y-2">{FAQ.map(([q,a])=><details key={q} className={`${card} p-4`}><summary className="cursor-pointer font-medium">{q}</summary><p className="mt-2 text-sm text-zinc-300">{a}</p></details>)}</div></section>
</main>)}
