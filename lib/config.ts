export const SITE_NAME="SubSnap";
// TODO: replace with real monitored inbox (this is the ONLY place the address lives)
export const SUPPORT_EMAIL="hello@subsnap.app";
export const WAITLIST_MAILTO=`mailto:${SUPPORT_EMAIL}?subject=SubSnap%20Pro%20waitlist`;
// TODO: set to e.g. "December 2026" ONLY after you open every cancel link in lib/data.ts yourself (npm run check:links helps).
export const LINKS_LAST_VERIFIED="";
export const FREE_LIMIT=5;
export const REMINDER_WAITLIST_MAILTO=`mailto:${SUPPORT_EMAIL}?subject=SubSnap%20email%20reminders%20waitlist`;
export const siteUrl=()=>process.env.NEXT_PUBLIC_SITE_URL||(process.env.VERCEL_PROJECT_PRODUCTION_URL?"https://"+process.env.VERCEL_PROJECT_PRODUCTION_URL:"http://localhost:3000");
