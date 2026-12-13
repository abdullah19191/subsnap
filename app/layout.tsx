import "./globals.css";
export const metadata={metadataBase:new URL(process.env.NEXT_PUBLIC_SITE_URL||"http://localhost:3000"),title:"SubSnap - Find Forgotten Subscriptions",description:"Find subscriptions you forgot to cancel. No bank login.",openGraph:{title:"SubSnap - Find Forgotten Subscriptions",description:"No bank login. No typing. Just tap what you pay for.",type:"website"},twitter:{card:"summary_large_image"}};
export const viewport={width:"device-width",initialScale:1};
export default function L({children}:{children:React.ReactNode}){return(<html lang="en"><body>{children}
 <footer className="mx-auto mt-16 max-w-2xl border-t border-zinc-900 px-5 py-8 text-sm text-zinc-500">
  <p className="mb-3 inline-block rounded-full border border-zinc-800 px-3 py-1 text-zinc-300">🔒 Your data stays on your device</p>
  <nav className="flex gap-5"><a href="/privacy">Privacy</a><a href="/terms">Terms</a><a href="mailto:hello@subsnap.app">Contact</a></nav>
  <p className="mt-3">© SubSnap</p></footer></body></html>)}
