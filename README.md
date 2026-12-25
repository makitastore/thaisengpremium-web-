# Thai Seng Premium — web portal (rebuild)

Members-only B2B portal where Makita subsidiaries order Thai Seng Premium merchandise by the carton and request
quotations (FOB Bangkok). Rebuild of the WordPress/WooCommerce site at thaisengpremium.com.

This first version reproduces the storefront and the ordering flow with **mock data**. The back office will be
**Microsoft Dynamics 365 Business Central** (replacing Monday.com, Sendinblue and forms.app).

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

Demo sign-in (prototype only): `demo@thaisengpremium.test` / `demo1234`

## What works in this version

| Area | Status |
| --- | --- |
| Login gate (every page requires sign-in, no self-registration) | Mock account, unsigned cookie |
| Home: hero, category banners, Best Seller of 2025, products by category tabs | Done (layout and photos matched to the old site) |
| Products list (12 per page), categories, product page with gallery, options, packing info, related | Done — 29 real products |
| Cart, mini-cart, handling fee (US$100 under US$3,000), total weight / CBM | Done (client-side) |
| Checkout → **Issue Quotation** with the two "promotional goods" questions | Done — quotation stored in the browser |
| Printable quotation in the PG_QUOTATION layout | Done |
| My account: dashboard, orders, order detail with status steps, addresses, account details | Done (mock) |
| PO Confirmation, Payment Confirmation, Sample Orders forms (replace forms.app) | Done (mock submit) |
| Shipping Information, Contact pages | Done |

## Where things live

```
src/
  proxy.ts                     login gate (Next.js 16 "proxy", formerly middleware)
  data/catalog.json            products + categories exported from the old site
  data/home.ts                 home page slides, banners, best sellers
  lib/commerce/index.ts        CommerceProvider interface (swap mock → Business Central here)
  lib/commerce/mock.ts         mock provider reading catalog.json
  lib/config.ts                company details and business rules (handling fee, terms)
  lib/auth.ts                  demo users + session cookie (replace before go-live)
  components/StoreProvider.tsx cart / quotations in localStorage (→ BC salesQuotes/salesOrders)
  app/(site)/...               all storefront pages
  app/login                    login page (same split layout as the original)
```

## Next steps toward production

1. **Business Central provider** — implement `CommerceProvider` with BC API v2.0: `items`/`itemVariants` for the catalog,
   `salesQuotes` (+ `pdfDocument`) on Issue Quotation, `makeOrder` + `attachments` on PO confirmation,
   `salesInvoices` for invoices and payment status. Custom API pages for Tariff No., weight, CBM, vessel, ETD/ETA, B/L.
2. **Real accounts** — replace `lib/auth.ts` with a proper identity provider and map each user to a BC Customer No.
3. **Server-side storage** for carts, quotations and uploaded files (PO, bank slips) instead of localStorage.
4. **E-mails** — quotation, PI, shipping documents, three payment reminders, sample order notifications.
5. Carton weight / size / CBM are filled for 12 of 29 products (from the 2023 upload sheet and the live site); the rest
   should come from Business Central item data. The third home banner and second hero slide are stand-ins.
