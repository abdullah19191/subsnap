import Link from "next/link";
import {Compass} from "lucide-react";
import {btn} from "@/lib/ui";
export const metadata={title:"Page not found - SubSnap"};
export default function NotFound(){return(<main className="mx-auto flex min-h-[70vh] max-w-md flex-col items-center justify-center px-4 text-center">
 <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-lime/10 text-lime"><Compass className="h-6 w-6" aria-hidden="true"/></div>
 <h1 className="mt-5 text-3xl font-semibold tracking-tight">Page not found</h1><p className="mt-2 text-zinc-400">That page does not exist or has moved.</p>
 <div className="mt-6 flex w-full flex-col gap-3 sm:flex-row"><Link href="/" className={`${btn} flex-1 bg-lime text-black`}>Go home</Link><Link href="/app" className={`${btn} flex-1 border border-zinc-800`}>Open dashboard</Link></div></main>)}
