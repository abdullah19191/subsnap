import type {Cycle} from "./dates";
const esc=(s:string)=>s.replace(/\\/g,"\\\\").replace(/;/g,"\\;").replace(/,/g,"\\,").replace(/\n/g,"\\n");
/** Recurrence rule that matches how renewals roll forward in the app: a day the month lacks moves to that month's last day.
 * A plain FREQ=MONTHLY from the 29th-31st would skip shorter months (RFC 5545), so those days use BYMONTHDAY with BYSETPOS=-1. */
export function rrule(iso:string,repeat:Cycle){
 const [, m, d]=iso.split("-").map(Number);
 if(repeat==="yearly")return m===2&&d===29?"RRULE:FREQ=YEARLY;BYMONTH=2;BYMONTHDAY=28,29;BYSETPOS=-1":"RRULE:FREQ=YEARLY";
 if(d<=28)return"RRULE:FREQ=MONTHLY";
 const days=Array.from({length:d-27},(_,i)=>28+i).join(",");
 return`RRULE:FREQ=MONTHLY;BYMONTHDAY=${days};BYSETPOS=-1`}
export function buildICS(title:string,iso:string,note:string,repeat?:Cycle){
 const d=iso.replace(/-/g,"");const stamp=new Date().toISOString().replace(/[-:]/g,"").split(".")[0]+"Z";
 return["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//SubSnap//EN","CALSCALE:GREGORIAN","BEGIN:VEVENT",
  `UID:${d}-${title.replace(/\W/g,"")}@subsnap`,`DTSTAMP:${stamp}`,`DTSTART;VALUE=DATE:${d}`,
  ...(repeat?[rrule(iso,repeat)]:[]),
  `SUMMARY:${esc(title)}`,`DESCRIPTION:${esc(note)}`,"BEGIN:VALARM","TRIGGER:-P1D","ACTION:DISPLAY",`DESCRIPTION:${esc(title)}`,"END:VALARM","END:VEVENT","END:VCALENDAR"].join("\r\n")+"\r\n"}
export function downloadICS(file:string,title:string,iso:string,note:string,repeat?:Cycle){
 const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([buildICS(title,iso,note,repeat)],{type:"text/calendar"}));
 a.download=`subsnap-${file.replace(/\W+/g,"-").toLowerCase()}.ics`;a.click();URL.revokeObjectURL(a.href)}
