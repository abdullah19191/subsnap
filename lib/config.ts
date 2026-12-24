export const SITE_NAME="SubSnap";
/** The one inbox shown on the site, in mailto links and in the policies. */
export const SUPPORT_EMAIL="hellosubsnap@gmail.com";
export const WAITLIST_MAILTO=`mailto:${SUPPORT_EMAIL}?subject=SubSnap%20Pro%20waitlist`;
// Set to e.g. "December 2026" ONLY after you open every cancel link yourself while signed in (npm run check:links helps).
export const LINKS_LAST_VERIFIED="";
export const FREE_LIMIT=5;
/** Pro pricing (USD). Pro is not on sale yet; these are the announced prices. */
export const PRO={yearly:29,monthly:3.99} as const;
export const PRO_YEARLY_SAVING=+(PRO.monthly*12-PRO.yearly).toFixed(2); // 18.88
export const PRO_YEARLY_SAVING_PCT=Math.round((1-PRO.yearly/(PRO.monthly*12))*100); // 39
/** Days after any Pro charge in which a full refund can be requested. */
export const REFUND_DAYS=14;
export const REMINDER_WAITLIST_MAILTO=`mailto:${SUPPORT_EMAIL}?subject=SubSnap%20email%20reminders%20waitlist`;
/** The address Google should index. Override with NEXT_PUBLIC_SITE_URL if you move to your own domain. */
export const siteUrl=()=>(process.env.NEXT_PUBLIC_SITE_URL||"https://subsnap-phi.vercel.app").replace(/\/$/,"");
