export const RATE:Record<string,number>={USD:1,EUR:.92,GBP:.79};
export const SYM:Record<string,string>={USD:"$",EUR:"€",GBP:"£"};
/** Month and year the catalog prices below were last checked against each provider's published US price. Update it whenever you re-check. */
export const PRICES_CHECKED="December 2026";
/** Categories the app knows. Anything else (e.g. from an imported file) is mapped to "Other". */
export const CATEGORIES=["Streaming","Music","Cloud","AI","Fitness","Shopping","Software","Entertainment","Gaming","News","Dating","Education","Security","Food","Health","Other"] as const;
/** Upper limits for one subscription, in USD. Stops typos such as 99999999 from wrecking totals. */
export const MAX_PRICE_USD={monthly:10000,yearly:100000} as const;
// US list prices per month for the plan named in `plan` (ad-free tier where a service offers one). EUR and GBP are conversions.
export const SERVICES=[
{n:"Netflix",e:"",c:"Streaming",p:19.99,plan:"Standard (no ads)",u:"https://netflix.com/cancelplan",s:"Account > Membership > Cancel Membership"},
{n:"Disney+",e:"",c:"Streaming",p:21.49,plan:"Premium (no ads)",u:"https://www.disneyplus.com/account",s:"Account > Subscription > Cancel"},
{n:"Hulu",e:"",c:"Streaming",p:21.49,plan:"Premium (no ads)",u:"https://secure.hulu.com/account",s:"Account > Cancel"},
{n:"HBO Max",e:"",c:"Streaming",p:18.49,plan:"Standard (no ads)",u:"https://www.hbomax.com/account",s:"Profile > Subscription > Manage > Cancel"},
{n:"YouTube Premium",e:"",c:"Streaming",p:15.99,plan:"Individual",u:"https://www.youtube.com/paid_memberships",s:"Memberships > Deactivate"},
{n:"Peacock",e:"",c:"Streaming",p:19.99,plan:"Premium Plus (no ads)",u:"https://www.peacocktv.com/account",s:"Account > Plans & Payment > Cancel"},
{n:"Spotify",e:"",c:"Music",p:12.99,plan:"Premium Individual",u:"https://spotify.com/account/subscription",s:"Manage plan > Cancel Premium"},
{n:"Apple Music",e:"",c:"Music",p:11.99,plan:"Individual",u:"https://support.apple.com/118428",s:"Settings > Apple ID > Subscriptions"},
{n:"iCloud+",e:"",c:"Cloud",p:2.99,plan:"200 GB",u:"https://support.apple.com/118428",s:"Settings > Apple ID > Subscriptions"},
{n:"Google One",e:"",c:"Cloud",p:1.99,plan:"100 GB",u:"https://one.google.com/settings",s:"Settings > Cancel membership"},
{n:"Dropbox",e:"",c:"Cloud",p:11.99,plan:"Plus, billed monthly",u:"https://www.dropbox.com/account/plan",s:"Plan > Cancel plan"},
{n:"ChatGPT Plus",e:"",c:"AI",p:20,plan:"Plus",u:"https://help.openai.com/en/articles/7232927",s:"Profile icon > Settings > Billing > Cancel plan"},
{n:"Midjourney",e:"",c:"AI",p:10,plan:"Basic",u:"https://www.midjourney.com/account",s:"Account > Manage Subscription"},
{n:"Claude Pro",e:"",c:"AI",p:20,plan:"Pro, billed monthly",u:"https://claude.ai/settings",s:"Settings > Billing > Cancel plan"},
{n:"Gym",e:"",c:"Fitness",p:40,plan:"Typical membership",u:"",s:"Check your contract: often requires written notice"},
{n:"Peloton",e:"",c:"Fitness",p:49.99,plan:"All-Access",u:"https://members.onepeloton.com",s:"Membership > Cancel"},
{n:"Amazon Prime",e:"",c:"Shopping",p:14.99,plan:"Monthly",u:"https://www.amazon.com/mc",s:"Prime > Manage Membership > End"},
{n:"Walmart+",e:"",c:"Shopping",p:12.95,plan:"Monthly",u:"https://www.walmart.com/account",s:"Walmart+ > Manage > Cancel"},
{n:"Adobe",e:"",c:"Software",p:22.99,plan:"Single app (annual, billed monthly)",u:"https://account.adobe.com/plans",s:"Plans > Manage plan > Cancel (early fee may apply)"},
{n:"Canva Pro",e:"",c:"Software",p:18,plan:"Pro, billed monthly",u:"https://www.canva.com/settings/billing-and-teams",s:"Billing > Cancel subscription"},
{n:"Audible",e:"",c:"Entertainment",p:14.95,plan:"Premium Plus",u:"https://www.audible.com/account/overview",s:"Account Details > Cancel membership"},
{n:"Microsoft 365",e:"",c:"Software",p:9.99,plan:"Personal, billed monthly",u:"https://account.microsoft.com/services",s:"Services > Manage > Cancel"},
];
