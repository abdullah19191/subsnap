// Facts about other apps, checked December 2026 from their own pages and app store listings (see `sources`).
// Re-check before changing anything: prices and features change often.
export type Alt={slug:string;name:string;title:string;intro:string;bank:string;platforms:string;price:string;finds:string;sources:[string,string][];better:string;why:string[]};
export const CHECKED="December 2026";
export const SUBSNAP={bank:"No. You tap the services you pay for.",platforms:"Any web browser: iPhone, Android, Windows, Mac",price:"Free for 5 subscriptions. Pro $3.99/month or $29/year (coming soon)",finds:"You pick from 22 popular services or add your own; nothing is read from your bank"};
export const ALTS:Alt[]=[
{slug:"bobby",name:"Bobby",title:"Bobby alternative with no bank login that works on Android and desktop",
 intro:"Bobby is a well-made iPhone app for tracking subscriptions you enter yourself. If you like that no-bank approach but need it on Android, Windows or a Mac browser, SubSnap works the same way in any browser, with no install.",
 bank:"No. You enter subscriptions yourself.",platforms:"iPhone only (App Store)",price:"Free, with one-time in-app purchases to unlock limits and extras (price varies by country)",finds:"You pick from its list of services or add your own",
 sources:[["Bobby on the App Store","https://apps.apple.com/us/app/-/id1059152023"]],
 better:"Bobby is the better pick if you only use an iPhone and want a native app with phone notifications and a one-time price.",
 why:["Works on Android and desktop browsers as well as iPhone","Nothing to install: open the site and tap what you pay for","130 step-by-step cancel guides with official links","Export to CSV or JSON whenever you want"]},
{slug:"rocket-money",name:"Rocket Money",title:"Rocket Money alternative with no bank login",
 intro:"Rocket Money (formerly Truebill) finds subscriptions by reading the transactions on bank and card accounts you link through Plaid, and you need to link at least one checking account to use it. If you would rather not share bank access, SubSnap gives you the same monthly and yearly picture from a 60-second tap-through.",
 bank:"Yes. At least one checking account must be linked (through Plaid).",platforms:"iPhone and Android; web access is a Premium feature",price:"Free plan; Premium is pay-what-you-choose per month; Premium+ $15/month plus tax",finds:"Reads charges from the bank and card accounts you link",
 sources:[["Rocket Money: how much does it cost","https://www.rocketmoney.com/learn/personal-finance/how-much-does-rocket-money-cost"],["What is Rocket Money","https://www.rocketmoney.com/learn/personal-finance/what-is-rocket-money"],["Rocket Money cost review (web access is Premium)","https://www.wallstreetsurvivor.com/rocket-money-cost/"]],
 better:"Rocket Money is the better pick if you want subscriptions found automatically from your bank, plus budgeting, credit monitoring and someone to cancel or negotiate bills for you.",
 why:["No bank login, no Plaid connection, no card numbers","Your list stays in your browser on your device","Free for 5 subscriptions; Pro planned at $3.99/month or $29/year","Step-by-step guides to cancel 130 services yourself"]},
{slug:"emma",name:"Emma",title:"Emma app alternative with no bank connection",
 intro:"Emma is a budgeting app that connects to your bank accounts and spots subscriptions among your transactions. If you only want to see and cut your subscriptions without linking a bank, SubSnap is a lighter option.",
 bank:"Yes. Emma connects to your bank accounts.",platforms:"iPhone, Android and web",price:"Basic free; Plus $4.99, Pro $9.99, Ultimate $14.99 per month (US pricing)",finds:"Detects recurring payments in connected accounts",
 sources:[["Emma vs Rocket Money (Emma's own comparison, US prices)","https://emma-app.com/en-us/compare/emma-vs-rocket-money"],["Emma plan features","https://help.emma-app.com/en/article/678fjp/"]],
 better:"Emma is the better pick if you want full budgeting, net worth and spending analytics across all your accounts.",
 why:["No bank connection needed","Focused on subscriptions: totals, rarely-used savings, renewal dates","Works in any browser, nothing to install","Free for 5 subscriptions"]},
{slug:"hiatus",name:"Hiatus",title:"Hiatus alternative with no bank linking",
 intro:"Hiatus tracks subscriptions and bills by linking your bank and card accounts through Plaid. SubSnap is for people who want the overview without giving any app access to their bank.",
 bank:"Yes. Bank and card accounts are linked through Plaid.",platforms:"iPhone, Android and a basic web app",price:"Free version; Premium $9.99/month on the App Store, with yearly options",finds:"Scans linked accounts for recurring payments",
 sources:[["Hiatus on the App Store","https://apps.apple.com/us/app/-/id977040079"],["Hiatus review (Plaid linking, platforms)","https://orbitmoney.io/compare/hiatus-app-review"]],
 better:"Hiatus is the better pick if you want subscriptions detected from your bank and help negotiating bills.",
 why:["No bank linking","Free for 5 subscriptions; Pro planned at $3.99/month","130 cancel guides with official links","Calendar reminders you can add to any calendar"]},
];
export const alt=(s:string)=>ALTS.find(a=>a.slug===s);
