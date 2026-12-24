"use client";
import {createContext,useContext,useEffect,useState} from "react";
import {RATE} from "./data";
type Ctx={cur:string;chCur:(c:string)=>void;fmt:(usd:number)=>string};
const make=(cur:string):Ctx["fmt"]=>usd=>new Intl.NumberFormat("en-US",{style:"currency",currency:cur}).format(usd*RATE[cur]);
const C=createContext<Ctx>({cur:"USD",chCur:()=>{},fmt:make("USD")});
/** One currency for the whole site, saved in localStorage "ssc" and kept in step across open tabs. */
export function CurrencyProvider({children}:{children:React.ReactNode}){
 const [cur,setCur]=useState("USD");
 useEffect(()=>{try{const c=localStorage.getItem("ssc");if(c&&RATE[c])setCur(c)}catch{}
  const on=(e:StorageEvent)=>{if(e.key==="ssc"&&e.newValue&&RATE[e.newValue])setCur(e.newValue)};
  window.addEventListener("storage",on);return()=>window.removeEventListener("storage",on)},[]);
 const chCur=(c:string)=>{if(!RATE[c])return;setCur(c);try{localStorage.setItem("ssc",c)}catch{}};
 return <C.Provider value={{cur,chCur,fmt:make(cur)}}>{children}</C.Provider>}
export const useCurrency=()=>useContext(C);
