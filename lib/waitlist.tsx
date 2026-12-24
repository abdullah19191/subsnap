"use client";
import {Mail} from "lucide-react";
import {REMINDER_WAITLIST_MAILTO} from "./config";
import {track} from "./analytics";
import {card} from "./ui";
import {supabaseConfigured} from "./supabase/env";
import {useAccount,SignInPrompt,AccountPanel} from "./account";
function Fallback(){return(<section className={`${card} p-4`}>
 <h2 className="flex items-center gap-2 font-semibold"><Mail className="h-4 w-4 text-lime" aria-hidden="true"/>Get email reminders before you are charged (Pro)</h2>
 <p className="mt-1 text-sm text-zinc-400">Email and trial-ending reminders are not live yet, and no emails are being sent today. Tell us you want them and we will write to you once when they launch.</p>
 <a href={REMINDER_WAITLIST_MAILTO} onClick={()=>track("waitlist_clicked")} className="mt-3 inline-flex items-center rounded-xl border border-zinc-700 px-4 py-2 text-sm font-semibold hover:bg-zinc-800">Notify me when it launches</a></section>)}
/** Feature-flagged: real sign-in and alerts when Supabase is configured, otherwise the honest waitlist. */
export default function ReminderPrompt(){
 const {user,loading}=useAccount();
 if(!supabaseConfigured)return<Fallback/>;
 if(loading)return null;
 return user?<AccountPanel user={user}/>:<SignInPrompt/>}
