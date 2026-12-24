import {Tv,Music,Cloud,Sparkles,Dumbbell,ShoppingBag,Laptop,Headphones,CreditCard,Gamepad2,Newspaper,Heart,GraduationCap,ShieldCheck,UtensilsCrossed,Activity} from "lucide-react";
const CAT:Record<string,{i:any;c:string}>={
 Streaming:{i:Tv,c:"bg-rose-500/10 text-rose-300"},Music:{i:Music,c:"bg-violet-500/10 text-violet-300"},
 Cloud:{i:Cloud,c:"bg-sky-500/10 text-sky-300"},AI:{i:Sparkles,c:"bg-emerald-500/10 text-emerald-300"},
 Fitness:{i:Dumbbell,c:"bg-orange-500/10 text-orange-300"},Shopping:{i:ShoppingBag,c:"bg-amber-500/10 text-amber-300"},
 Software:{i:Laptop,c:"bg-indigo-500/10 text-indigo-300"},Entertainment:{i:Headphones,c:"bg-pink-500/10 text-pink-300"},
 Gaming:{i:Gamepad2,c:"bg-fuchsia-500/10 text-fuchsia-300"},News:{i:Newspaper,c:"bg-stone-500/10 text-stone-300"},Dating:{i:Heart,c:"bg-red-500/10 text-red-300"},
 Education:{i:GraduationCap,c:"bg-teal-500/10 text-teal-300"},Security:{i:ShieldCheck,c:"bg-cyan-500/10 text-cyan-300"},Food:{i:UtensilsCrossed,c:"bg-yellow-500/10 text-yellow-300"},Health:{i:Activity,c:"bg-lime-500/10 text-lime-300"}};
const meta=(c:string)=>CAT[c]||{i:CreditCard,c:"bg-zinc-500/10 text-zinc-300"};
export function CatIcon({c,className="h-4 w-4"}:{c:string;className?:string}){const I=meta(c).i;return <I className={className} aria-hidden="true"/>}
export function ServiceBadge({name,category,className=""}:{name:string;category:string;className?:string}){
 const mono=name.replace(/[^A-Za-z0-9 ]/g,"").split(" ").filter(Boolean).slice(0,2).map(w=>w[0]).join("").toUpperCase()||"?";
 return <div aria-hidden="true" className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/5 text-sm font-semibold tracking-tight ${meta(category).c} ${className}`}>{mono}</div>}
export const card="rounded-2xl border border-zinc-800 bg-zinc-900/60";
export const btn="inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 font-semibold transition active:scale-[.98]";
export function Disclaimer(){return <p className="mx-auto mt-10 max-w-2xl px-4 text-center text-xs leading-relaxed text-zinc-400">SubSnap is not affiliated with, endorsed by, or sponsored by any of the companies or services listed. Names are used only to identify services.</p>}
