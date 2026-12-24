# SubSnap launch checklist

Everything a developer could do is in this zip. These items need you (or a professional), in this order.

## 1. Before you deploy
- [ ] **Run the 20-person validation test** (test kit: "SubSnap 20-person validation test kit" doc). Do not open paid Pro until both rules pass.
- [ ] **Check every cancel link signed in.** Run `npm run check:links` on your own computer. It writes `link-check.csv` with 124 links. Open each one while signed in, tick it off, and fix any that are wrong in `lib/data.ts` or `lib/guides-extra.ts`. Then set `LINKS_LAST_VERIFIED` in `lib/config.ts` (for example `"January 2027"`).
- [ ] **Read the guide steps and the 22 default prices** (`lib/data.ts`, `PRICES_CHECKED`). 108 of the 130 guides are new and were written from public help pages, not tested inside each account.
- [ ] **Real phone test.** Open the site on an iPhone and an Android phone (the smallest you can find) and run the scan, add a subscription, set a date, and import or export. Automated checks at 320, 360 and 390 px show no sideways scrolling, but nothing replaces a real thumb.
- [ ] **Supabase users only:** run `supabase/migrations/002_optional_renewal_date.sql`.

## 2. Legal (before taking any money)
- [ ] **Lawyer review** of `/privacy`, `/terms` and the billing terms on `/pricing`. The text is written plainly but is not legal advice. Ask them to add: the legal name and address of the business that runs SubSnap, the governing law, and anything your payment provider requires.
- [ ] The terms promise a **14-day full refund** on every Pro charge, an **email before each yearly renewal**, and **30 days' notice of price changes**. Make sure your billing setup can do all three before Pro goes on sale.
- [ ] When you choose a payment provider, add it to the Privacy Policy's provider list.

## 3. SEO, after deploy
- [ ] Add the site to **Google Search Console** and **Bing Webmaster Tools**. Put the verification codes in Vercel as `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` and `NEXT_PUBLIC_BING_SITE_VERIFICATION`, redeploy, then submit `https://subsnap-phi.vercel.app/sitemap.xml`.
- [ ] Consider your own domain. A `vercel.app` address ranks and converts worse. If you buy one, set `NEXT_PUBLIC_SITE_URL` in Vercel and redirect the old address.
- [ ] Bump `UPDATED` in `app/sitemap.ts` whenever you edit guides.
- [ ] Re-check competitor facts in `lib/alternatives.ts` every few months (they were checked December 2026).
