import {siteUrl,SITE_NAME,SUPPORT_EMAIL} from "./config";
/** Renders JSON-LD structured data. Relative "url"/"item" values are made absolute. */
export function JsonLd({data}:{data:object}){const base=siteUrl();
 const abs=(v:any):any=>Array.isArray(v)?v.map(abs):v&&typeof v==="object"?Object.fromEntries(Object.entries(v).map(([k,x])=>[k,(k==="url"||k==="item")&&typeof x==="string"&&x.startsWith("/")?base+(x==="/"?"":x):abs(x)])):v;
 return <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(abs(data)).replace(/</g,"\\u003c")}}/>}
export const crumbs=(items:[string,string][])=>({"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:items.map(([name,item],i)=>({"@type":"ListItem",position:i+1,name,item}))});
export const faqLd=(qa:[string,string][])=>({"@context":"https://schema.org","@type":"FAQPage",mainEntity:qa.map(([q,a])=>({"@type":"Question",name:q,acceptedAnswer:{"@type":"Answer",text:a}}))});
export const siteLd=()=>[{"@context":"https://schema.org","@type":"Organization",name:SITE_NAME,url:"/",logo:"/icon.svg",email:SUPPORT_EMAIL},
 {"@context":"https://schema.org","@type":"WebSite",name:SITE_NAME,url:"/"}];
