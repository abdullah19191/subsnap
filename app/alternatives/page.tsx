import Link from "next/link";
import {ArrowRight} from "lucide-react";
import {ALTS,CHECKED} from "@/lib/alternatives";
import {card,btn,Disclaimer} from "@/lib/ui";
import {JsonLd,crumbs} from "@/lib/seo";
export const metadata={title:"Subscription tracker alternatives with no bank login",description:"How SubSnap compares with Bobby, Rocket Money, Emma and Hiatus: bank access, platforms and price, checked December 2026.",alternates:{canonical:"/alternatives"}};
export default function A(){return(<main className="mx-auto max-w-4xl px-4 pt-8"><JsonLd data={crumbs([["Home","/"],["Alternatives","/alternatives"]])}/>
 <h1 className="text-3xl font-semibold tracking-tight">Subscription tracker alternatives with no bank login</h1>
 <p className="mt-2 text-zinc-400">Most subscription apps ask you to link your bank. SubSnap does not. Here is an honest comparison with popular apps, including when they are the better choice. Facts checked {CHECKED}.</p>
 <div className="mt-6 grid gap-3 sm:grid-cols-2">{ALTS.map(a=><Link key={a.slug} href={`/alternatives/${a.slug}`} className={`${card} p-5 transition hover:border-zinc-700`}><h2 className="font-semibold">SubSnap vs {a.name}</h2><p className="mt-1 text-sm text-zinc-400">Bank login: {a.bank}</p><span className="mt-3 inline-flex items-center gap-1 text-sm text-lime">Compare <ArrowRight className="h-4 w-4" aria-hidden="true"/></span></Link>)}</div>
 <Link href="/scan" className={`${btn} mt-8 bg-lime text-black`}>Try SubSnap free <ArrowRight className="h-4 w-4"/></Link>
 <Disclaimer/></main>)}
