import {SERVICES} from "./data";
import {EXTRA} from "./guides-extra";
export type Guide={slug:string;name:string;category:string;usd?:number;plan?:string;url:string;minutes:number;difficulty:"Easy"|"Medium"|"Hard";tip:string;steps:string[];inScan:boolean};
export const slugify=(n:string)=>n.toLowerCase().replace(/\+/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
/** Month the guide text was last edited. */
export const GUIDES_UPDATED="December 2026";
// Editorial estimates, not guarantees. Review with the cancel links before relying on them.
const M:Record<string,[number,Guide["difficulty"],string]>={
 Netflix:[2,"Easy","You normally keep access until the end of the period you already paid for."],
 "Disney+":[3,"Easy","If you subscribed through Apple, Google or a bundle, cancel with that provider instead."],
 Hulu:[3,"Easy","If you pay through a partner such as a bundle, Apple or Roku, cancel with that partner."],
 "HBO Max":[3,"Easy","If you are billed by Apple, Google or a TV provider, cancel there."],
 "YouTube Premium":[2,"Easy","If you pay through Apple, cancel in iPhone Settings under Subscriptions."],
 Peacock:[3,"Easy","If billed through a partner or app store, cancel with them."],
 Spotify:[2,"Easy","If you are billed by Apple or a mobile carrier, cancel with them."],
 "Apple Music":[2,"Easy","Cancel in Settings, your name, then Subscriptions on iPhone, or in the Music app on Mac."],
 "iCloud+":[2,"Easy","Downgrading may remove extra storage, so back up your files first."],
 "Google One":[2,"Easy","Back up files above the free storage limit before you downgrade."],
 Dropbox:[3,"Easy","Export or move files above the free storage limit first."],
 "ChatGPT Plus":[2,"Easy","If you subscribed inside a mobile app, cancel in your app store subscriptions."],
 Midjourney:[2,"Easy","Download images you want to keep before your plan ends."],
 "Claude Pro":[2,"Easy","If you subscribed through a mobile app store, cancel there."],
 Gym:[15,"Hard","Many gyms require written notice or an in-person visit. Check your contract for notice periods and fees."],
 Peloton:[10,"Medium","Check for a minimum commitment or equipment financing before cancelling."],
 "Amazon Prime":[5,"Medium","Amazon may offer to pause or change your plan. Decline to continue cancelling."],
 "Walmart+":[3,"Easy","Cancel before your next billing date to avoid another charge."],
 Adobe:[8,"Medium","Some annual plans billed monthly carry an early cancellation fee. Check your plan first."],
 "Canva Pro":[3,"Easy","If you subscribed through an app store, cancel there."],
 Audible:[5,"Medium","Use any remaining credits before you cancel."],
 "Microsoft 365":[4,"Easy","Turning off recurring billing usually keeps access until the end of the period."]};
const stepsFor=(n:string,u:string,path:string)=>{
 if(!path.includes(">"))return[`${path.replace(/\.$/,"")}.`,"Check your agreement for the notice period, any annual fee and how cancellation must be sent.","Keep proof of your cancellation (a confirmation number, email or tracked letter).","Check your next bank statement to confirm the charges stopped."];
 const parts=path.split(">").map(x=>x.trim());
 return[`Sign in to your ${n} account${u?" using the official link above":""}.`,...parts.map(p=>`Go to: ${p}.`),"Confirm the cancellation and save the confirmation email or a screenshot.","Check your next statement to make sure the charge stopped."]};
const fromCatalog:Guide[]=SERVICES.map(s=>{const m=M[s.n]||[5,"Medium","Check the provider's own help page for current steps."];
 return{slug:slugify(s.n),name:s.n,category:s.c,usd:s.p,plan:s.plan,url:s.u,minutes:m[0],difficulty:m[1],tip:m[2],steps:stepsFor(s.n,s.u,s.s),inScan:true}});
const fromExtra:Guide[]=EXTRA.map(([n,c,u,path,min,d,tip])=>({slug:slugify(n),name:n,category:c,url:u,minutes:min,difficulty:d,tip,steps:stepsFor(n,u,path),inScan:false}));
export const GUIDES:Guide[]=[...fromCatalog,...fromExtra.filter(g=>!fromCatalog.some(c=>c.slug===g.slug))];
export const guide=(slug:string)=>GUIDES.find(g=>g.slug===slug);
export const related=(g:Guide,n=3)=>[...GUIDES.filter(x=>x.slug!==g.slug&&x.category===g.category),...GUIDES.filter(x=>x.slug!==g.slug&&x.category!==g.category)].slice(0,n);
export const DIFF_STYLE={Easy:"bg-emerald-500/10 text-emerald-300",Medium:"bg-amber-500/10 text-amber-300",Hard:"bg-rose-500/10 text-rose-300"} as const;
/** Category hubs, e.g. /cancel-guide/category/streaming. */
export const GUIDE_CATEGORIES=Array.from(new Set(GUIDES.map(g=>g.category))).map(c=>({name:c,slug:slugify(c),count:GUIDES.filter(g=>g.category===c).length}));
export const categoryBySlug=(s:string)=>GUIDE_CATEGORIES.find(c=>c.slug===s);
/** Plain, service-agnostic answers people search for, shown on each guide and marked up as FAQPage. */
export const faqFor=(g:Guide)=>[
 [`Can I cancel ${g.name} at any time?`,g.url?`Usually yes. Follow the steps above on the official ${g.name} page. Most plans stay active until the end of the period you already paid for.`:`It depends on your agreement. ${g.name} usually needs notice in writing or in person, so check your contract for the notice period and any fees.`],
 [`Will I get a refund when I cancel ${g.name}?`,`Refunds depend on ${g.name}'s own terms and the law where you live. Cancelling normally stops the next charge but does not refund the current one. Contact ${g.name} if you were charged by mistake.`],
 [`I subscribed to ${g.name} through Apple or Google. Where do I cancel?`,`Cancel in the app store that bills you: on iPhone, open Settings, tap your name, then Subscriptions; on Android, open Google Play, then Payments & subscriptions. Deleting the app does not cancel the subscription.`],
 [`How do I make sure I am not charged again?`,`Save the confirmation email or a screenshot, then check your next bank or card statement. You can also track ${g.name} in SubSnap with its renewal date so you get a reminder before the next charge.`]] as [string,string][];
