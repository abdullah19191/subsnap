import {SUPPORT_EMAIL} from "@/lib/config";
import "./globals.css";
import Link from "next/link";
import {Lock} from "lucide-react";
export const metadata={metadataBase:new URL(process.env.NEXT_PUBLIC_SITE_URL||(process.env.VERCEL_PROJECT_PRODUCTION_URL?"https://"+process.env.VERCEL_PROJECT_PRODUCTION_URL:"http://localhost:3000")),title:"SubSnap - Find Forgotten Subscriptions",description:"Find subscriptions you forgot to cancel. No bank login.",openGraph:{title:"SubSnap - Find Forgotten Subscriptions",description:"No bank login. No typing. Just tap what you pay for.",type:"website"},twitter:{card:"summary_large_image"}};
export const viewport={width:"device-width",initialScale:1};
export default function L({children}:{children:React.ReactNode}){return(<html lang="en"><body>{children}
 <footer className="mx-auto mt-16 max-w-6xl border-t border-zinc-900 px-4 pb-10 pt-8 text-sm text-zinc-500">
  <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-zinc-800 px-3 py-1.5 text-zinc-300"><Lock className="h-3.5 w-3.5 text-lime" aria-hidden="true"/>Your data stays on your device</p>
  <nav className="flex gap-5"><Link href="/privacy" className="hover:text-white">Privacy</Link><Link href="/terms" className="hover:text-white">Terms</Link><a href={`mailto:${SUPPORT_EMAIL}`} className="hover:text-white">Contact</a></nav>
  <p className="mt-4">© SubSnap</p></footer></body></html>)}
