import {SUPPORT_EMAIL} from "@/lib/config";
import {ShieldCheck} from "lucide-react";
import {card} from "@/lib/ui";
export const metadata={title:"Privacy Policy - SubSnap"};
const S=({t,children}:{t:string;children:React.ReactNode})=><section className="mt-8"><h2 className="mb-2 text-lg font-semibold text-white">{t}</h2><div className="space-y-2">{children}</div></section>;
export default function Privacy(){return(<main className="mx-auto max-w-3xl px-4 py-10 leading-relaxed text-zinc-300">
 <h1 className="text-3xl font-semibold tracking-tight text-white">Privacy Policy</h1><p className="mt-2 text-zinc-500">Last updated: December 2026</p>
 <div className={`${card} mt-6 p-5`}><p className="mb-3 flex items-center gap-2 font-semibold text-white"><ShieldCheck className="h-5 w-5 text-lime" aria-hidden="true"/>The short version</p>
  <ul className="list-disc space-y-1 pl-5"><li>We do <b>not</b> access your bank.</li><li>We do <b>not</b> sell your data.</li><li>Your data stays in your browser until you create an account.</li><li>You can delete all your data in one click.</li></ul></div>
 <S t="What we store"><p>The subscriptions you enter (name, price, currency, renewal timing, category) and your currency and plan settings. Today these are saved only in your browser&apos;s local storage on your device. We cannot see them.</p></S>
 <S t="If you create an account (future)"><p>We will store your email and your subscriptions on our database provider so they sync between devices. We will update this policy before that launches. Our legal basis is performing the service you asked for (GDPR Art. 6(1)(b)).</p></S>
 <S t="Hosting and logs"><p>Our hosting provider may process technical data such as your IP address in server logs to deliver and secure the site. We do not use advertising trackers.</p></S>
 <S t="Your rights"><p>Under GDPR/UK GDPR and US state laws you can access, correct, export and delete your data. Delete everything in the browser with &quot;Delete All My Data&quot; on the dashboard. For anything held on our servers, email us.</p></S>
 <S t="Children"><p>SubSnap is not intended for children under 16.</p></S>
 <S t="Contact"><p><a className="text-lime" href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a></p></S>
</main>)}
