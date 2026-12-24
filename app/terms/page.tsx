import Link from "next/link";
import {SUPPORT_EMAIL,PRO,REFUND_DAYS,FREE_LIMIT} from "@/lib/config";
export const metadata={title:"Terms of Service",description:"The terms for using SubSnap, including Pro billing, cancellation and the 14-day refund policy.",alternates:{canonical:"/terms"}};
const S=({id,t,children}:{id?:string;t:string;children:React.ReactNode})=><section id={id} className="mt-8 scroll-mt-24"><h2 className="mb-2 text-lg font-semibold text-white">{t}</h2><div className="space-y-2">{children}</div></section>;
export default function Terms(){return(<main className="mx-auto max-w-3xl px-4 py-10 leading-relaxed text-zinc-300">
 <h1 className="text-3xl font-semibold tracking-tight text-white">Terms of Service</h1><p className="mt-2 text-zinc-400">Last updated: December 2026</p>
 <S t="1. Using SubSnap"><p>SubSnap helps you track subscriptions you enter yourself. By using the site you agree to these terms. If you do not agree, please do not use SubSnap.</p></S>
 <S t="2. Not financial advice"><p>Prices, renewal dates and cancel steps are estimates and may be out of date. Always confirm with the provider. SubSnap does not cancel subscriptions for you, and we are not responsible for charges, missed renewals or cancellation fees from other companies.</p></S>
 <S t="3. Your data"><p>You own what you enter. In guest mode your data is stored only in your browser, so clearing your browser or changing device removes it unless you exported a backup. If you create an account, your data is stored as described in the <Link href="/privacy" className="text-lime underline">Privacy Policy</Link>.</p></S>
 <S t="4. Accounts"><p>Accounts are optional. You are responsible for keeping access to the email address you sign in with. You can delete your account and synced data at any time from the dashboard.</p></S>
 <S id="pro" t="5. Free plan and Pro"><p>The Free plan tracks up to {FREE_LIMIT} subscriptions at no cost. Pro is not on sale yet and nothing is charged today. When Pro launches it will cost ${PRO.monthly} USD per month or ${PRO.yearly} USD per year, plus any tax shown at checkout. The price and these terms will be shown again before you pay.</p>
  <p><b>Automatic renewal.</b> Pro renews automatically at the end of each month or year, at the price you agreed to, until you cancel. We will email you before a yearly plan renews. If the price changes we will tell you at least 30 days before it applies to you, and you can cancel before then.</p>
  <p><b>Cancelling.</b> You can cancel at any time from the dashboard. Cancelling stops the next charge; you keep Pro until the end of the period you already paid for.</p></S>
 <S id="refunds" t="6. Refunds"><p>If you are not happy with Pro, email <a className="text-lime underline" href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a> within {REFUND_DAYS} days of any Pro charge (your first payment or a renewal) and we will refund that charge in full to the original payment method. Pro then ends straight away. Refunds normally arrive within 5 to 10 business days, depending on your bank.</p>
  <p>After {REFUND_DAYS} days, charges are not refundable, except where the law where you live gives you more rights. Nothing in these terms limits rights you have under consumer law.</p></S>
 <S t="7. Acceptable use"><p>Do not misuse the service, for example by trying to break its security, overload it or access other people&apos;s data.</p></S>
 <S t="8. Availability and liability"><p>The service is provided &quot;as is&quot;, without warranties, and may change or stop. To the extent the law allows, our total liability is limited to the amount you paid us in the 12 months before the claim.</p></S>
 <S t="9. Third parties"><p>SubSnap is not affiliated with, endorsed by or sponsored by the services listed. Names are used only to identify them and belong to their owners.</p></S>
 <S t="10. Changes"><p>We may update these terms. We will change the date above and, for important changes, tell signed-in users by email before they apply.</p></S>
 <S t="11. Contact"><p><a className="text-lime underline" href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a></p></S>
</main>)}
