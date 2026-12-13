export const RATE:Record<string,number>={USD:1,EUR:.92,GBP:.79};
export const SYM:Record<string,string>={USD:"$",EUR:"€",GBP:"£"};
// Prices in USD (approximate defaults; users can edit). Verify cancel URLs before launch.
export const SERVICES=[
{n:"Netflix",e:"🎬",c:"Streaming",p:15.49,u:"https://netflix.com/cancelplan",s:"Account > Membership > Cancel Membership"},
{n:"Disney+",e:"🏰",c:"Streaming",p:13.99,u:"https://www.disneyplus.com/account",s:"Account > Subscription > Cancel"},
{n:"Hulu",e:"📺",c:"Streaming",p:17.99,u:"https://secure.hulu.com/account",s:"Account > Cancel"},
{n:"HBO Max",e:"🎭",c:"Streaming",p:16.99,u:"https://www.max.com/account",s:"Profile > Subscription > Manage > Cancel"},
{n:"YouTube Premium",e:"▶️",c:"Streaming",p:13.99,u:"https://www.youtube.com/paid_memberships",s:"Memberships > Deactivate"},
{n:"Peacock",e:"🦚",c:"Streaming",p:11.99,u:"https://www.peacocktv.com/account",s:"Account > Plans & Payment > Cancel"},
{n:"Spotify",e:"🎧",c:"Music",p:11.99,u:"https://spotify.com/account/subscription",s:"Manage plan > Cancel Premium"},
{n:"Apple Music",e:"🎵",c:"Music",p:10.99,u:"https://support.apple.com/118428",s:"Settings > Apple ID > Subscriptions"},
{n:"iCloud+",e:"☁️",c:"Cloud",p:2.99,u:"https://support.apple.com/118428",s:"Settings > Apple ID > Subscriptions"},
{n:"Google One",e:"🗂️",c:"Cloud",p:1.99,u:"https://one.google.com/settings",s:"Settings > Cancel membership"},
{n:"Dropbox",e:"📦",c:"Cloud",p:11.99,u:"https://www.dropbox.com/account/plan",s:"Plan > Cancel plan"},
{n:"ChatGPT Plus",e:"🤖",c:"AI",p:20,u:"https://chatgpt.com",s:"Profile > My plan > Manage > Cancel"},
{n:"Midjourney",e:"🎨",c:"AI",p:10,u:"https://www.midjourney.com/account",s:"Account > Manage Subscription"},
{n:"Claude Pro",e:"✳️",c:"AI",p:20,u:"https://claude.ai/settings",s:"Settings > Billing > Cancel plan"},
{n:"Gym",e:"🏋️",c:"Fitness",p:40,u:"",s:"Check your contract: often requires written notice"},
{n:"Peloton",e:"🚴",c:"Fitness",p:44,u:"https://members.onepeloton.com",s:"Membership > Cancel"},
{n:"Amazon Prime",e:"📦",c:"Shopping",p:14.99,u:"https://www.amazon.com/mc",s:"Prime > Manage Membership > End"},
{n:"Walmart+",e:"🛒",c:"Shopping",p:12.95,u:"https://www.walmart.com/account",s:"Walmart+ > Manage > Cancel"},
{n:"Adobe",e:"🅰️",c:"Software",p:22.99,u:"https://account.adobe.com/plans",s:"Plans > Manage plan > Cancel (early fee may apply)"},
{n:"Canva Pro",e:"🖌️",c:"Software",p:12.99,u:"https://www.canva.com/settings/billing-and-teams",s:"Billing > Cancel subscription"},
{n:"Audible",e:"🎧",c:"Entertainment",p:14.95,u:"https://www.audible.com/account/overview",s:"Account Details > Cancel membership"},
{n:"Microsoft 365",e:"🪟",c:"Software",p:9.99,u:"https://account.microsoft.com/services",s:"Services > Manage > Cancel"},
];
