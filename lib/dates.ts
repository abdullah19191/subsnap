export type Cycle="monthly"|"yearly";
const pad=(n:number)=>String(n).padStart(2,"0");
export const toISO=(d:Date)=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
export function parseISO(s:string):Date|null{const m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(s||"");if(!m)return null;const d=new Date(+m[1],+m[2]-1,+m[3]);return d.getMonth()===+m[2]-1?d:null}
export const todayISO=()=>toISO(new Date());
export function addDays(iso:string,n:number){const d=parseISO(iso)||new Date();d.setDate(d.getDate()+n);return toISO(d)}
export function addMonths(iso:string,n:number){const d=parseISO(iso);if(!d)return iso;const day=d.getDate();d.setDate(1);d.setMonth(d.getMonth()+n);d.setDate(Math.min(day,new Date(d.getFullYear(),d.getMonth()+1,0).getDate()));return toISO(d)}
export function daysBetween(a:string,b:string){const x=parseISO(a),y=parseISO(b);return x&&y?Math.round((y.getTime()-x.getTime())/864e5):0}
export const daysUntil=(iso:string,today=todayISO())=>daysBetween(today,iso);
/** Subscriptions auto-renew, so a past date rolls forward by whole cycles, keeping the original day of month. */
export function nextRenewal(iso:string,cycle:Cycle,today=todayISO()){const step=cycle==="yearly"?12:1;let k=0,d=iso;while(daysBetween(today,d)<0&&k<600){k++;d=addMonths(iso,k*step)}return d}
export function renewalLabel(days:number){if(days<0)return"Overdue";if(days===0)return"Renews today";if(days===1)return"Renews tomorrow";return`Renews in ${days} days`}
export const monthlyCost=(p:number,c:Cycle)=>c==="yearly"?p/12:p;
