const W="mailto:hello@subsnap.app?subject=SubSnap%20Pro%20waitlist";
export const metadata={title:"Pricing - SubSnap"};
export default function P(){return(<main className="mx-auto max-w-3xl px-5 py-12"><h1 className="text-center text-4xl font-extrabold">Simple pricing</h1>
 <p className="mt-2 text-center text-zinc-400">Less than a coffee. Cancel anytime.</p>
 <div className="mt-8 grid gap-4 md:grid-cols-2">
  <div className="rounded-2xl bg-zinc-900 p-6"><p className="text-xl font-bold">Free</p><p className="text-4xl font-extrabold">$0</p>
   <ul className="my-5 space-y-2 text-zinc-300"><li>✓ Up to 5 subscriptions</li><li>✓ 60-second scan flow</li><li>✓ Cancel guide</li></ul>
   <a href="/scan" className="block rounded-xl border border-zinc-700 py-3 text-center font-bold transition hover:bg-zinc-800">Get started</a></div>
  <div className="rounded-2xl border-2 border-lime p-6"><p className="text-xl font-bold text-lime">Pro <span className="text-xs font-normal text-zinc-400">coming soon</span></p><p className="text-4xl font-extrabold">$1<span className="text-lg font-normal text-zinc-400">/month</span></p>
   <ul className="my-5 space-y-2"><li>✓ Unlimited subscriptions</li><li className="text-zinc-400">Planned: email renewal reminders</li><li className="text-zinc-400">Planned: price increase alerts</li></ul>
   <a href={W} className="block rounded-xl bg-lime py-3 text-center font-bold text-black transition active:scale-95">Join the Pro waitlist</a></div></div></main>)}
