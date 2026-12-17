import type {MetadataRoute} from "next";
import {GUIDES} from "@/lib/guides";
import {siteUrl} from "@/lib/config";
export default function sitemap():MetadataRoute.Sitemap{const b=siteUrl();const now=new Date();
 return[...["","/scan","/cancel-guide","/pricing","/privacy","/terms"].map(p=>({url:b+p,lastModified:now})),...GUIDES.map(g=>({url:`${b}/cancel-guide/${g.slug}`,lastModified:now}))]}
