import {readFileSync} from "node:fs";
const rows=[...readFileSync("lib/data.ts","utf8").matchAll(/n:"([^"]+)".*?u:"(https:\/\/[^"]*)"/g)];
for(const [,n,u] of rows){try{const r=await fetch(u,{redirect:"follow",signal:AbortSignal.timeout(15000),headers:{"user-agent":"Mozilla/5.0"}});console.log(r.ok?"OK  ":"CHECK",r.status,n,u)}catch(e){console.log("FAIL ",n,u,String(e.message||e))}}
console.log("\nSome sites block bots (403/405). Always open each link in a browser before setting LINKS_LAST_VERIFIED.");
