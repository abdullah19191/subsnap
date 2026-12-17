"use client";
import {useEffect} from "react";
import Link from "next/link";
import {TriangleAlert} from "lucide-react";
import {btn} from "@/lib/ui";
export default function ErrorPage({error,reset}:{error:Error&{digest?:string};reset:()=>void}){
 useEffect(()=>{console.error(error)},[error]);
 return(<main className="mx-auto flex min-h-[70vh] max-w-md flex-col items-center justify-center px-4 text-center">
  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-500/10 text-amber-300"><TriangleAlert className="h-6 w-6" aria-hidden="true"/></div>
  <h1 className="mt-5 text-3xl font-semibold tracking-tight">Something went wrong</h1><p className="mt-2 text-zinc-400">Your saved data was not changed. Try again, or go back to the dashboard.</p>
  <div className="mt-6 flex w-full flex-col gap-3 sm:flex-row"><button onClick={reset} className={`${btn} flex-1 bg-lime text-black`}>Try again</button><Link href="/app" className={`${btn} flex-1 border border-zinc-800`}>Dashboard</Link></div></main>)}
