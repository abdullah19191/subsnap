# SubSnap version 11: fixes from the live test on 25 Dec 2026

- **/scan now renders on the server**, so Google sees its heading and service list. Before this, only an empty shell was sent until the JavaScript loaded.
- **Mobile dashboard order:** spend → savings → your subscriptions → Add form → reminders → backup. Before, the list sat below every form.
- **Comparison pages on phones** show stacked cards instead of a table you had to scroll sideways.
- **Guide search understands everyday words:** "gym" finds the fitness guides, "vpn" finds the security apps, and so on.
- **Import message** now reads "Nothing new to add. 1 was already in your list."
- **No mention of signing in or syncing while accounts are off.** The home FAQ, the pricing FAQ and the comparison pages no longer offer a feature that isn't live.

---

# SubSnap version 10: launch-readiness pass

- **130 cancel guides** (22 before), grouped into 15 category hubs (`/cancel-guide/category/...`), with search on the guide index, a FAQ on every guide, and a "Tell us" correction link. New data lives in `lib/guides-extra.ts`.
- **Comparison pages** at `/alternatives`: Bobby, Rocket Money, Emma and Hiatus. Each covers bank access, platforms and price, says when the other app is the better choice, and links its sources. Facts checked December 2026 (`lib/alternatives.ts`).
- **$3.99/month Pro plan** alongside $29/year (save 39%) on pricing, the landing page and the paywall. Prices live in `PRO` in `lib/config.ts`.
- **14-day full refund** written into `/terms`, `/pricing` and the pricing FAQ. Terms and Privacy were rewritten to cover accounts, Supabase, Resend, Vercel, emails, retention and rights. They still need a lawyer's review (see LAUNCH-CHECKLIST.md).
- **Contact email** is now hellosubsnap@gmail.com everywhere (`SUPPORT_EMAIL`).
- **SEO:** a unique title, description and canonical tag on all 157 sitemap pages; JSON-LD (Organization, WebSite, WebApplication, FAQPage, HowTo, BreadcrumbList, ItemList, Article); a new article at `/find-forgotten-subscriptions`; footer and homepage internal links; Search Console and Bing verification through environment variables; `siteUrl` defaults to https://subsnap-phi.vercel.app.
- **Link checker** now covers all 124 links and writes `link-check.csv` for manual sign-off.
- **Small screens:** fixed sideways scrolling on the landing page at 320 px and the dashboard at 320 to 360 px.

Verified on a production build: the 26 bug retests from version 9 still pass. All 157 sitemap pages and 158 internal links return 200, with one H1 each, valid JSON-LD and no console errors. No page scrolls sideways at 320, 360 or 390 px.

---

# SubSnap fixes for the 25 issues in "SubSnap Issues for Developer.pdf"

Every item was retested on a production build (`next build && next start`) in headless Chromium: 26 of 26 checks pass, with no console or Content Security Policy errors.

## Before you deploy
- **Supabase users only:** run `supabase/migrations/002_optional_renewal_date.sql` once in the Supabase SQL editor. Scan no longer invents renewal dates, so `next_renewal_date` can be empty.
- **Cancel links:** the ChatGPT and HBO Max links are fixed. Open every link while signed in, then set `LINKS_LAST_VERIFIED` in `lib/config.ts` (for example `"December 2026"`). Until you do, the cancel guide still says the links are not re-verified, because that statement is true.

## What changed, by issue
| Key | Fix | Main files |
|---|---|---|
| SUB-01 | Scan now **adds** to the saved list and never replaces it. Services already saved show "Tracked" on the scan. The dashboard "+ Add" button now scrolls to the Add form and focuses it, with a "pick from popular services" link to the scan. | `app/scan/page.tsx`, `app/app/page.tsx` |
| SUB-02 | If a list already exists, Import asks first: **Merge** (the default, which skips duplicates), **Replace** (must be chosen explicitly), or Cancel. | `app/app/page.tsx` |
| SUB-03 | Sample data shows only on the first visit. It is labelled "Sample data", is never saved, never triggers alerts and is never counted toward the limit. Delete All Data saves an empty list, so the samples never come back. | `lib/store.tsx`, `app/app/page.tsx` |
| SUB-04 | Every open tab listens for `storage` events and reloads the list, so a stale tab can no longer write old data back. | `lib/store.tsx`, `lib/currency.tsx` |
| SUB-05 | Deselecting a service also removes its rarely-used mark. The count and the amount now come from the same list. | `app/scan/page.tsx` |
| SUB-06 | The Free limit is explained in the footer as soon as more than 5 are selected. The paywall has a way out ("Show my result and save the first N"), and the result lists anything not saved. All dialogs close with Esc, trap focus, focus the first control and are labelled by their title (new `lib/modal.tsx`). | `app/scan/page.tsx`, `lib/store.tsx`, `lib/modal.tsx`, `lib/account.tsx` |
| SUB-07 | Scan leaves renewal dates empty. Cards show "Set renewal date", a hint counts undated items, and alerts, "Next renewal" and Calendar ignore undated items. The cron reminder skips them too. | `app/scan/page.tsx`, `app/app/page.tsx`, `lib/dates.ts`, `lib/email/due.ts`, `lib/cloud.ts` |
| SUB-08 | Date fields save only a complete date between last year and 5 years ahead, after a 0.7 s pause or when the field is left. Half-typed years (0002, 0202, 0006) are never stored, and out-of-range dates show an error. Stored dates more than 10 years from today are treated as not set. | `app/app/page.tsx` (`DateField`), `lib/dates.ts`, `lib/store.tsx` |
| SUB-09 | The Add form takes the price in the selected currency ("Price (GBP)") and converts it to USD for storage. | `app/app/page.tsx` |
| SUB-10 | Catalog prices updated to current US list prices, with the plan shown on each card and a "checked December 2026" note (`PRICES_CHECKED`). | `lib/data.ts`, `app/scan/page.tsx` |
| SUB-11 | Monthly renewals on the 29th to 31st use `BYMONTHDAY=28..d;BYSETPOS=-1`, so short months get the reminder on their last day. Feb 29 yearly is handled the same way. Checked by expanding the rule: 12 reminders cover 12 months. | `lib/ics.ts` |
| SUB-12 | Added CSP (with `frame-ancestors 'none'`), X-Frame-Options DENY, nosniff, Referrer-Policy, Permissions-Policy and HSTS. The `X-Powered-By` header was removed. | `next.config.js` (new) |
| SUB-13 | Inline errors for a missing name, a missing price or a price of 0 or less. Prices are capped at 10,000 per month or 100,000 per year. The form fully resets after Add, including the cycle and date. | `app/app/page.tsx`, `lib/data.ts` |
| SUB-14 | Import gives every row a unique id, and duplicates are re-numbered. | `lib/store.tsx` (`sanitize`) |
| SUB-15 | The import sanitizer rejects prices of 0 or less and prices above the cap, maps unknown categories to "Other", and lists the skipped rows with reasons. Large totals wrap instead of overflowing. | `lib/store.tsx`, `app/app/page.tsx` |
| SUB-16 | When a filter matches nothing, the list shows "No subscriptions match this filter" and a Clear filters button. | `app/app/page.tsx` |
| SUB-17 | The card Cancel link falls back to `/cancel-guide/<slug>` when a guide exists. | `app/app/page.tsx` |
| SUB-18 | The header moved into the root layout, so it is on every page. The current page is underlined and marked `aria-current="page"`. Currency is now a shared context. | `lib/nav.tsx`, `lib/currency.tsx`, `app/layout.tsx` |
| SUB-19 | The landing demo uses the saved currency and the same catalog prices. | `lib/demo.tsx` |
| SUB-20 | Scan steps live in the URL (`?step=review` / `?step=result`) through the Next router, so Back moves one step back and keeps the picks. | `app/scan/page.tsx` |
| SUB-21 | The ChatGPT Plus link points to OpenAI's cancel article, with steps updated. HBO Max moved to hbomax.com. | `lib/data.ts` |
| SUB-22 | Pro billing copy no longer mentions an account. | `app/pricing/page.tsx` |
| SUB-23 | Added an H2 "How it works" above the three steps. | `app/page.tsx` |
| SUB-24 | Title template "%s \| SubSnap", unique titles for /scan and /app (new segment layouts), and a canonical on every page. | `app/layout.tsx`, `app/*/layout.tsx`, page metadata |
| SUB-25 | All `text-zinc-500` and `text-zinc-600` text is now `text-zinc-400` (#A1A1AA on #18181B = 6.91:1). Dark `color-scheme` keeps the date picker icons visible. | all pages, `app/globals.css` |
