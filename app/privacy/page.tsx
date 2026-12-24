import {SUPPORT_EMAIL} from "@/lib/config";
import {ShieldCheck} from "lucide-react";
import {card} from "@/lib/ui";
export const metadata={title:"Privacy Policy",description:"SubSnap does not access your bank or sell your data. Guest mode keeps everything in your browser.",alternates:{canonical:"/privacy"}};
const S=({t,children}:{t:string;children:React.ReactNode})=><section className="mt-8"><h2 className="mb-2 text-lg font-semibold text-white">{t}</h2><div className="space-y-2">{children}</div></section>;
export default function Privacy(){return(<main className="mx-auto max-w-3xl px-4 py-10 leading-relaxed text-zinc-300">
 <h1 className="text-3xl font-semibold tracking-tight text-white">Privacy Policy</h1><p className="mt-2 text-zinc-400">Last updated: December 2026</p>
 <div className={`${card} mt-6 p-5`}><p className="mb-3 flex items-center gap-2 font-semibold text-white"><ShieldCheck className="h-5 w-5 text-lime" aria-hidden="true"/>The short version</p>
  <ul className="list-disc space-y-1 pl-5"><li>We do <b>not</b> access your bank or card accounts.</li><li>We do <b>not</b> sell your data or use advertising trackers.</li><li>In guest mode your data stays in your browser and we cannot see it.</li><li>If you sign in, we store only what is needed to sync your list and send the reminders you ask for.</li><li>You can delete everything at any time.</li></ul></div>
 <S t="What we store in guest mode"><p>The subscriptions you enter (name, price, billing cycle, renewal date, category, notes) and your currency setting are saved in your browser&apos;s local storage on your device. Nothing is sent to us. Clearing your browser data or using &quot;Delete All Data&quot; on the dashboard removes it.</p></S>
 <S t="What we store if you sign in"><p>Accounts are optional. If you sign in we store your email address, your reminder settings and the subscriptions you add, so they sync between your devices and so we can send reminders.</p>
  <p>We use these service providers to run SubSnap, and they process data only on our instructions:</p>
  <ul className="list-disc space-y-1 pl-5"><li><b>Supabase</b>: database and sign-in (your email address, settings and subscriptions).</li><li><b>Resend</b>: sends sign-in links and reminder emails (your email address and, in each reminder, the service name, date and price).</li><li><b>Vercel</b>: hosts the website; may process technical data such as your IP address in server logs to deliver and secure the site.</li></ul>
  <p>These providers may store data outside your country, including in the United States, with safeguards such as standard contractual clauses.</p>
  <p>Our legal basis is performing the service you asked for (GDPR Art. 6(1)(b)). When Pro launches, payment details will be handled by the payment provider shown at checkout; we will update this policy before then.</p></S>
 <S t="Cookies and analytics"><p>We do not use advertising or tracking cookies. If you sign in, a cookie keeps you signed in. We do not run analytics today; if we add privacy-friendly, cookie-free analytics we will list it here first.</p></S>
 <S t="How long we keep data"><p>Synced data is kept until you delete it or delete your account. Deleting your account removes your profile, synced subscriptions and reminder history from our database. Server logs kept by our host are deleted on their normal schedule.</p></S>
 <S t="Emails"><p>We only send sign-in links and the reminders you switch on. Every reminder has an unsubscribe link, and you can turn reminders off in the dashboard.</p></S>
 <S t="Your rights"><p>Under GDPR, UK GDPR and US state privacy laws you can ask to access, correct, export or delete your data, and you can object or complain to your data protection authority. You can export and delete your data yourself from the dashboard, or email us and we will reply within 30 days.</p></S>
 <S t="Children"><p>SubSnap is not intended for children under 16.</p></S>
 <S t="Changes"><p>If we change this policy we will update the date above, and tell signed-in users by email about important changes.</p></S>
 <S t="Contact"><p><a className="text-lime underline" href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a></p></S>
</main>)}
