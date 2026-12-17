import type {Cycle} from "./dates";
const esc=(s:string)=>s.replace(/\\/g,"\\\\").replace(/;/g,"\\;").replace(/,/g,"\\,").replace(/\n/g,"\\n");
export function buildICS(title:string,iso:string,note:string,repeat?:Cycle){
 const d=iso.replace(/-/g,"");const stamp=new Date().toISOString().replace(/[-:]/g,"").split(".")[0]+"Z";
 return["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//SubSnap//EN","CALSCALE:GREGORIAN","BEGIN:VEVENT",
  `UID:${d}-${title.replace(/\W/g,"")}@subsnap`,`DTSTAMP:${stamp}`,`DTSTART;VALUE=DATE:${d}`,
  ...(repeat?[`RRULE:FREQ=${repeat==="yearly"?"YEARLY":"MONTHLY"}`]:[]),
  `SUMMARY:${esc(title)}`,`DESCRIPTION:${esc(note)}`,"BEGIN:VALARM","TRIGGER:-P1D","ACTION:DISPLAY",`DESCRIPTION:${esc(title)}`,"END:VALARM","END:VEVENT","END:VCALENDAR"].join("\r\n")+"\r\n"}
export function downloadICS(file:string,title:string,iso:string,note:string,repeat?:Cycle){
 const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([buildICS(title,iso,note,repeat)],{type:"text/calendar"}));
 a.download=`subsnap-${file.replace(/\W+/g,"-").toLowerCase()}.ics`;a.click();URL.revokeObjectURL(a.href)}
