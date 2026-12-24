import {daysUntil,nextRenewal,Cycle} from "../dates";
export type DueSub={is_free_trial:boolean;trial_end_date:string|null;next_renewal_date:string|null;billing_cycle:Cycle};
export type Due={type:"trial_ending"|"renewal_upcoming";target:string;days:number}|null;
/** Pure decision logic for the cron job. An active trial only gets trial reminders (within 2 days); renewals use the user's lead time. */
export function dueReminder(s:DueSub,daysBefore:number,today:string):Due{
 if(s.is_free_trial&&s.trial_end_date){const d=daysUntil(s.trial_end_date,today);if(d>=0)return d<=2?{type:"trial_ending",target:s.trial_end_date,days:d}:null}
 if(!s.next_renewal_date)return null; // renewal date not set yet: nothing to remind about
 const nr=nextRenewal(s.next_renewal_date,s.billing_cycle,today);if(!nr)return null;const d=daysUntil(nr,today);
 return d>=0&&d<=daysBefore?{type:"renewal_upcoming",target:nr,days:d}:null}
