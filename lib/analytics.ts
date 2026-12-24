// Privacy-friendly, opt-in ready. No cookies, no trackers are loaded today: every call is a no-op
// until you add Plausible's script tag (data-domain=...) in app/layout.tsx. Never send names, prices or personal data.
export type EventName="scan_started"|"scan_completed"|"subscription_added"|"cancel_link_clicked"|"export_clicked"|"csv_exported"|"waitlist_clicked";
type Plausible=(e:string,o?:{props?:Record<string,string|number>})=>void;
export function track(event:EventName,props?:Record<string,string|number>){
 try{const p=(typeof window!=="undefined"&&(window as unknown as {plausible?:Plausible}).plausible);if(p)p(event,props?{props}:undefined)}catch{}}
