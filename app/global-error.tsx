"use client";
import "./globals.css";
export default function GlobalError({reset}:{error:Error&{digest?:string};reset:()=>void}){
 return(<html lang="en"><body><main className="mx-auto flex min-h-screen max-w-md flex-col items-center justify-center px-4 text-center">
  <h1 className="text-3xl font-semibold tracking-tight">SubSnap hit a problem</h1><p className="mt-2 text-zinc-400">Your saved data was not changed. Please try again.</p>
  <div className="mt-6 flex gap-3"><button onClick={reset} className="rounded-xl bg-lime px-5 py-3 font-semibold text-black">Try again</button><a href="/" className="rounded-xl border border-zinc-800 px-5 py-3 font-semibold">Home</a></div></main></body></html>)}
