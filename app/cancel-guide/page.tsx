import {SERVICES} from "@/lib/data";
export const metadata={title:"How to cancel subscriptions - SubSnap"};
export default function C(){return(<main className="mx-auto max-w-2xl px-5 py-10"><h1 className="mb-6 text-3xl font-extrabold">Cancel guide</h1>
 {SERVICES.map(s=><div key={s.n} className="mb-3 rounded-2xl bg-zinc-900 p-4"><p className="font-semibold">{s.e} {s.n}</p><p className="text-sm text-zinc-400">{s.s}</p>
  {s.u&&<a href={s.u} target="_blank" rel="noopener" className="mt-2 inline-block text-sm text-lime">Open cancel page</a>}</div>)}</main>)}
