const steps=[["👆","Tap what you pay for","Pick from popular services. No typing, no logins."],["📊","See where the money goes","Monthly and yearly totals, plus what you rarely use."],["✂️","Cancel it","Direct links and exact steps for each service."]];
export default function Home(){return(
<main className="mx-auto max-w-4xl px-5 py-14">
 <section className="text-center">
  <p className="inline-block rounded-full border border-lime/30 bg-lime/10 px-3 py-1 text-sm text-lime">For US and Europe · No bank login</p>
  <h1 className="mx-auto mt-6 max-w-3xl text-5xl font-extrabold leading-[1.05] tracking-tight md:text-7xl">Find your forgotten subscriptions in 60 seconds</h1>
  <p className="mx-auto mt-5 max-w-xl text-lg text-zinc-400">No bank login. No typing. Just tap what you pay for and see what it really costs you.</p>
  <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
   <a href="/scan" className="rounded-2xl bg-lime px-8 py-4 text-lg font-bold text-black transition active:scale-95 hover:brightness-90">Find My Subs - Free</a>
   <a href="/app" className="rounded-2xl border border-zinc-800 bg-zinc-900 px-8 py-4 text-lg font-semibold transition hover:bg-zinc-800">View demo dashboard</a></div>
 </section>
 <section className="mt-16 grid gap-4 md:grid-cols-3">{steps.map(([i,t,d])=>
  <div key={t} className="rounded-2xl border border-zinc-900 bg-zinc-950 p-6 transition hover:border-lime/40"><div className="text-3xl">{i}</div><h3 className="mt-3 text-lg font-bold">{t}</h3><p className="mt-1 text-zinc-400">{d}</p></div>)}</section>
 <section className="mt-12 grid grid-cols-2 gap-3">
  <div className="rounded-2xl border border-zinc-800 p-5"><p className="font-bold">Free</p><p className="text-3xl font-bold">$0</p><p className="mt-2 text-sm text-zinc-400">Up to 5 subscriptions</p></div>
  <div className="rounded-2xl border border-lime p-5"><p className="font-bold">Pro <span className="text-xs font-normal text-zinc-400">(coming soon)</span></p><p className="text-3xl font-bold text-lime">$1/mo</p><p className="mt-2 text-sm text-zinc-400">Unlimited subscriptions</p></div></section>
 <section className="mt-12 rounded-2xl bg-zinc-900 p-6"><h2 className="text-xl font-bold">About SubSnap</h2>
  <p className="mt-2 text-zinc-400">Made by an indie maker. No bank access. No selling data. Your subscriptions stay on your device.</p>
  <a href="/privacy" className="mt-3 inline-block text-lime">Read the privacy policy</a></section>
</main>)}
