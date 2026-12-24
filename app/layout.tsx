import {SUPPORT_EMAIL,siteUrl} from "@/lib/config";
import "./globals.css";
import Link from "next/link";
import type {Metadata} from "next";
import {Lock} from "lucide-react";
import {CurrencyProvider} from "@/lib/currency";
import {Nav} from "@/lib/nav";
import {JsonLd,siteLd} from "@/lib/seo";
export const metadata:Metadata={metadataBase:new URL(siteUrl()),title:{default:"SubSnap - Find Forgotten Subscriptions",template:"%s | SubSnap"},description:"Find subscriptions you forgot to cancel. No bank login.",openGraph:{title:"SubSnap - Find Forgotten Subscriptions",description:"No bank login. No typing. Just tap what you pay for.",type:"website"},twitter:{card:"summary_large_image"},
 verification:{google:process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION||undefined,other:process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION?{"msvalidate.01":process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION}:undefined}};
export const viewport={width:"device-width",initialScale:1};
export default function L({children}:{children:React.ReactNode}){return(<html lang="en"><body>{siteLd().map((d,i)=><JsonLd key={i} data={d}/>)}<CurrencyProvider><Nav/>{children}
 <footer className="mx-auto mt-16 max-w-6xl border-t border-zinc-900 px-4 pb-10 pt-8 text-sm text-zinc-400">
  <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-zinc-800 px-3 py-1.5 text-zinc-300"><Lock className="h-3.5 w-3.5 text-lime" aria-hidden="true"/>Your data stays on your device</p>
  <nav aria-label="Footer" className="grid grid-cols-2 gap-x-5 gap-y-2 sm:flex sm:flex-wrap"><Link href="/cancel-guide" className="hover:text-white">Cancel guides</Link><Link href="/find-forgotten-subscriptions" className="hover:text-white">Find forgotten subscriptions</Link><Link href="/alternatives" className="hover:text-white">Alternatives</Link><Link href="/pricing" className="hover:text-white">Pricing</Link><Link href="/privacy" className="hover:text-white">Privacy</Link><Link href="/terms" className="hover:text-white">Terms</Link><a href={`mailto:${SUPPORT_EMAIL}`} className="hover:text-white">Contact</a></nav>
  <p className="mt-4 text-xs">Popular: <Link href="/cancel-guide/netflix" className="hover:text-white">Cancel Netflix</Link> · <Link href="/cancel-guide/amazon-prime" className="hover:text-white">Cancel Amazon Prime</Link> · <Link href="/cancel-guide/spotify" className="hover:text-white">Cancel Spotify</Link> · <Link href="/cancel-guide/planet-fitness" className="hover:text-white">Cancel Planet Fitness</Link> · <Link href="/alternatives/rocket-money" className="hover:text-white">Rocket Money alternative</Link></p>
  <p className="mt-4">© SubSnap</p></footer></CurrencyProvider></body></html>)}
