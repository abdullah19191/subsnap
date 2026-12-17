import {SUPPORT_EMAIL} from "@/lib/config";
export const metadata={title:"Terms of Service - SubSnap"};
export default function Terms(){return(<main className="mx-auto max-w-2xl space-y-4 px-5 py-10 leading-relaxed text-zinc-300">
 <h1 className="text-3xl font-extrabold text-white">Terms of Service</h1><p className="text-zinc-500">Last updated: December 2026</p>
 <p><b>Using SubSnap.</b> SubSnap helps you track subscriptions you enter yourself. By using it you agree to these terms.</p>
 <p><b>No financial advice.</b> Prices, renewal dates and cancel steps are estimates and may be out of date. Always confirm with the provider. We are not responsible for charges, missed renewals or cancellation fees.</p>
 <p><b>Your data.</b> You own what you enter. Data is stored in your browser, so clearing it or changing devices removes it. See the Privacy Policy.</p>
 <p><b>Paid plans.</b> If Pro launches, pricing and billing terms will be shown at checkout, and you can cancel anytime.</p>
 <p><b>Availability.</b> The service is provided &quot;as is&quot;, without warranties, and may change or stop. To the extent the law allows, our liability is limited to the amount you paid us in the last 12 months.</p>
 <p><b>Third parties.</b> SubSnap is not affiliated with the services listed. Names and logos belong to their owners.</p>
 <p id="refunds"><b>Refunds.</b> Pro is not on sale yet and nothing is charged today. Before Pro launches, this section will state the refund terms, and checkout will show them before you pay.</p>
 <p><b>Contact.</b> <a className="text-lime" href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a></p>
</main>)}
