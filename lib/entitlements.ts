// Pro is NEVER unlocked from a browser flag. Entitlements must come from your server, written only by the verified billing webhook.
export type Entitlements={pro:boolean;source:"free"|"billing"};
export const FREE_ENTITLEMENTS:Entitlements={pro:false,source:"free"};
/** Server-side lookup. TODO: after adding auth (e.g. Supabase), read the user's row that app/api/webhooks/billing/route.ts writes. */
export async function getEntitlements(_userId?:string):Promise<Entitlements>{return FREE_ENTITLEMENTS}
