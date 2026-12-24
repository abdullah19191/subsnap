"use client";
import {useEffect,useId,useRef} from "react";
const FOCUSABLE='a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';
/** Accessible modal shell: Esc closes, focus moves into the dialog and stays there (Tab / Shift+Tab wrap), focus returns on close, labelled by its title. */
export function Modal({onClose,role="dialog",titleId,children,panelClass="",initialFocus}:{onClose:()=>void;role?:"dialog"|"alertdialog";titleId:string;children:React.ReactNode;panelClass?:string;initialFocus?:string}){
 const panel=useRef<HTMLDivElement>(null);const close=useRef(onClose);close.current=onClose;
 useEffect(()=>{
  const prev=document.activeElement as HTMLElement|null;
  const items=()=>Array.from(panel.current?.querySelectorAll<HTMLElement>(FOCUSABLE)||[]);
  const first=(initialFocus&&panel.current?.querySelector<HTMLElement>(initialFocus))||items()[0]||panel.current;first?.focus();
  const onKey=(e:KeyboardEvent)=>{
   if(e.key==="Escape"){e.preventDefault();close.current();return}
   if(e.key!=="Tab")return;const f=items();if(!f.length){e.preventDefault();return}
   const a=f[0],z=f[f.length-1],cur=document.activeElement;
   if(e.shiftKey&&(cur===a||!panel.current?.contains(cur))){e.preventDefault();z.focus()}
   else if(!e.shiftKey&&(cur===z||!panel.current?.contains(cur))){e.preventDefault();a.focus()}};
  document.addEventListener("keydown",onKey);const ov=document.body.style.overflow;document.body.style.overflow="hidden";
  return()=>{document.removeEventListener("keydown",onKey);document.body.style.overflow=ov;prev?.focus?.()}},[]); // eslint-disable-line react-hooks/exhaustive-deps
 return(<div className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-4 backdrop-blur-sm sm:items-center" onClick={onClose}>
  <div ref={panel} tabIndex={-1} role={role} aria-modal="true" aria-labelledby={titleId} className={`relative w-full max-w-sm rounded-3xl border border-zinc-800 bg-zinc-900 p-6 outline-none ${panelClass}`} onClick={e=>e.stopPropagation()}>{children}</div></div>)}
export const useTitleId=()=>useId();
