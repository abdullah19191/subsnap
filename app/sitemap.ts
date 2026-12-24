import type {MetadataRoute} from "next";
import {GUIDES,GUIDE_CATEGORIES} from "@/lib/guides";
import {ALTS} from "@/lib/alternatives";
import {siteUrl} from "@/lib/config";
/** Date the content last changed. Bump it when you edit guides or pages, so search engines re-crawl. */
const UPDATED=new Date("2026-12-25");
export default function sitemap():MetadataRoute.Sitemap{const b=siteUrl();const e=(p:string,priority:number)=>({url:b+p,lastModified:UPDATED,priority});
 return[e("",1),e("/scan",0.9),e("/cancel-guide",0.9),e("/pricing",0.7),e("/find-forgotten-subscriptions",0.8),e("/alternatives",0.7),e("/privacy",0.3),e("/terms",0.3),
  ...ALTS.map(a=>e(`/alternatives/${a.slug}`,0.7)),...GUIDE_CATEGORIES.map(c=>e(`/cancel-guide/category/${c.slug}`,0.6)),...GUIDES.map(g=>e(`/cancel-guide/${g.slug}`,0.6))]}
