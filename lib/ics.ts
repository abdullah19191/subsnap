import type {Cycle} from "./dates";
const esc=(s:string)=>s.replace(/\\/g,"\\\\").replace(/;/g,"\\;").replace(/,/g,"\\,").replace(/\n/g,"\\n");
export function buildICS(name:string,iso:string,cycle:Cycle,note:string){
 const d=iso.replace(/-/g,"");const stamp=new Date().toISOString().replace(/[-:]/g,"").split(".")[0]+"Z";
 return["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//SubSnap//EN","CALSCALE:GREGORIAN","BEGIN:VEVENT",
  `UID:${d}-${name.replace(/\W/g,"")}@subsnap`,`DTSTAMP:${stamp}`,`DTSTART;VALUE=DATE:${d}`,`RRULE:FREQ=${cycle==="yearly"?"YEARLY":"MONTHLY"}`,
  `SUMMARY:${esc("Renewal: "+name)}`,`DESCRIPTION:${esc(note)}`,"BEGIN:VALARM","TRIGGER:-P1D","ACTION:DISPLAY","DESCRIPTION:Renews tomorrow","END:VALARM","END:VEVENT","END:VCALENDAR"].join("\r\n")+"\r\n"}
export function downloadICS(name:string,iso:string,cycle:Cycle,note:string){
 const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([buildICS(name,iso,cycle,note)],{type:"text/calendar"}));
 a.download=`subsnap-${name.replace(/\W+/g,"-").toLowerCase()}.ics`;a.click();URL.revokeObjectURL(a.href)}
