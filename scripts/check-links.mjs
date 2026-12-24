// Checks every official link in the scan catalog and the cancel guides. Writes link-check.csv so you can tick each one off by hand.
// Many sites block scripts (403/405) or redirect to sign-in: that is normal. Open every link in a signed-in browser before setting LINKS_LAST_VERIFIED.
import {readFileSync,writeFileSync} from "node:fs";
const rows=[...readFileSync("lib/data.ts","utf8").matchAll(/\{n:"([^"]+)".*?u:"(https:\/\/[^"]*)"/g),...readFileSync("lib/guides-extra.ts","utf8").matchAll(/^\["([^"]+)","[^"]*","(https:\/\/[^"]*)"/gm)].map(m=>[m[1],m[2]]);
const out=[["Service","Link","Script status","Opened signed in? (Y/N)","Cancel steps match? (Y/N)","Notes"]];
for(const [n,u] of rows){let st;try{const r=await fetch(u,{redirect:"follow",signal:AbortSignal.timeout(15000),headers:{"user-agent":"Mozilla/5.0"}});st=`${r.status}${r.redirected?" -> "+new URL(r.url).host:""}`}catch(e){st="FAIL "+(e.cause?.code||e.name)}
 console.log(st.padEnd(28),n.padEnd(26),u);out.push([n,u,st,"","",""])}
writeFileSync("link-check.csv","\uFEFF"+out.map(r=>r.map(c=>/[",]/.test(c)?`"${c.replace(/"/g,'""')}"`:c).join(",")).join("\r\n"));
console.log(`\n${rows.length} links. Wrote link-check.csv. Open every link signed in, then set LINKS_LAST_VERIFIED in lib/config.ts.`);
