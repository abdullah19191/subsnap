export type Cycle="monthly"|"yearly";
const pad=(n:number)=>String(n).padStart(2,"0");
export const toISO=(d:Date)=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
export function parseISO(s:string):Date|null{const m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(s||"");if(!m)return null;const d=new Date(+m[1],+m[2]-1,+m[3]);return d.getFullYear()===+m[1]&&d.getMonth()===+m[2]-1?d:null}
export const todayISO=()=>toISO(new Date());
export function addDays(iso:string,n:number){const d=parseISO(iso)||new Date();d.setDate(d.getDate()+n);return toISO(d)}
export function addMonths(iso:string,n:number){const d=parseISO(iso);if(!d)return iso;const day=d.getDate();d.setDate(1);d.setMonth(d.getMonth()+n);d.setDate(Math.min(day,new Date(d.getFullYear(),d.getMonth()+1,0).getDate()));return toISO(d)}
export function daysBetween(a:string,b:string){const x=parseISO(a),y=parseISO(b);return x&&y?Math.round((y.getTime()-x.getTime())/864e5):0}
export const daysUntil=(iso:string,today=todayISO())=>daysBetween(today,iso);
/** Years a renewal or trial date may use. Anything outside is a typo (e.g. a half-typed year such as 0006). */
export const yearRange=(today=todayISO())=>{const y=+today.slice(0,4);return{min:y-1,max:y+5}};
/** True for a real calendar date inside yearRange(). */
export function isSensibleDate(iso:string,today=todayISO()){const d=parseISO(iso);if(!d)return false;const {min,max}=yearRange(today);const y=d.getFullYear();return y>=min&&y<=max}
/** Subscriptions auto-renew, so a past date rolls forward by whole cycles, keeping the original day of month. Returns "" when no date is set. */
export function nextRenewal(iso:string,cycle:Cycle,today=todayISO()){if(!parseISO(iso))return"";const step=cycle==="yearly"?12:1;let k=0,d=iso;while(daysBetween(today,d)<0&&k<600){k++;d=addMonths(iso,k*step)}return d}
export function renewalLabel(days:number){if(days<0)return"Overdue";if(days===0)return"Renews today";if(days===1)return"Renews tomorrow";return`Renews in ${days} days`}
export const monthlyCost=(p:number,c:Cycle)=>c==="yearly"?p/12:p;
