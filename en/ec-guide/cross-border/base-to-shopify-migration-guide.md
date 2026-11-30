---
layout: ec-guide-post.njk
title: "Migrating from BASE to Shopify: Taking on Cross-Border E-Commerce and Moving Your Data"
description: When to consider migrating from BASE to Shopify, the Shopify features essential for overseas sales, how to move product and customer data via CSV, keeping your SEO equity through URL redirects, and what to watch for with multilingual and shipping settings.
thumbnail: https://images.unsplash.com/photo-1557838923-2985c318be48?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80
date: 2026-10-21
topic: cross-border
locale: en
tags:
  - ec-guide
  - BASE
  - Shopify
  - migration
  - cross-border e-commerce
author: Leap Editorial Team
author_image: https://placehold.co/100x100/e2e8f0/94a3b8?text=Leap
author_bio: A team of overseas business experts
---

## Quick Overview: Migration Isn't a System Swap — It's the Start of Building Out Cross-Border E-Commerce

Most people searching for how to migrate from BASE to Shopify aren't just after a system-swap checklist — they want a concrete roadmap for stepping up from domestic sales to real overseas expansion. This guide covers when to actually consider migrating from BASE to Shopify, the Shopify features essential for selling overseas, how to move product and customer data via CSV, keeping your search-engine equity through URL redirects, and what to watch for with multilingual and shipping settings during the move.

## When to Consider Migrating from BASE to Shopify

Since March 2026, BASE has offered "Easy Overseas Sales" as a standard feature across all shops, letting you accept orders from overseas buyers with no basic fee (orders sold overseas incur a fee of 5% of the order total, meaning the product price plus domestic shipping, along with the same fees your plan charges for credit card payments, as of November 2026). In other words, if all you want is to start selling overseas, BASE alone can already get you there at this stage.

The point where migration becomes worth seriously considering is once you've moved past "trying out overseas sales" and start wanting to build out pricing, language, and delivery experience market by market. BASE's standard feature is built around outsourcing overseas shipping and overseas buyer support to an agency — easy to start with, but with real limits on how deeply you can customize pricing display or product pages for local customers. Shopify builds multilingual and multi-currency support directly into the platform as a standard feature, so once your overseas sales reach a meaningful scale and investing in market-by-market optimization starts to pay off, that's a realistic signal to start considering migration.

## The Shopify Feature Essential for Overseas Sales: Shopify Markets

"Shopify Markets" is the core feature for handling cross-border e-commerce on Shopify. According to Shopify's official site, you can create a market just by selecting a target region and products, and preview exactly what each market's customers will see, including product and price display. You can localize your store to match a region's language, and when using Shopify Payments, customers can pay in their own local currency. You can run each market under its own URL or a subfolder, in a setup described as designed to limit the impact on SEO. Tax settings can be configured per market as well, and you can collect estimated duties and import taxes at checkout (as of November 2026). What you collect is only an estimate, though — depending on your products and target countries, it's worth checking with a specialist separately.

## Moving Product and Customer Data via CSV

### Moving Product Data

Shopify's official blog (published in September 2020) introduced a dedicated app called the "BASE Shop Data Migration App," but it is no longer available on the Shopify App Store (as of November 2026). If you're migrating now, either reshape your product data to match Shopify's sample product CSV and import it manually, or consider a migration app or a Shopify Partner. For reference, the basic flow with the dedicated app was:

1. Download your shop data as a CSV file using BASE's own app.
2. Upload that CSV file, unchanged, to the BASE Shop Data Migration App.
3. Click the import button to register the data in Shopify.

The app let you migrate order information and product categories with the same steps, or product data on its own, but some fields, including stock quantity and shipping status, couldn't be migrated. Note that past orders can't be imported directly from the Shopify admin with the standard CSV files. To bring them over, use a migration app or the API, or hire a Shopify Partner (as of November 2026).

### Moving Customer Data

For customer data, according to Shopify's official help center, you move it from your Shopify admin's "Customers" page by clicking "Import" and uploading a CSV file. Along with name, email, phone number, and address, you can specify columns for email and SMS marketing consent and tags. The email column is required, but its value can be left blank. On the other hand, columns like "Total Spent" and "Total Orders" aren't imported as customer data, and order information itself can't be migrated through this customer CSV. Most importantly: customer passwords cannot be migrated via CSV. After migrating, you'll need to notify existing customers so they can set a new password.

## Keeping Your SEO Equity Through URL Redirects

The URLs of pages on your BASE shop and the URLs you'll have after migrating to Shopify typically have a different structure. If the URLs that search engines have been indexing and ranking change without any redirect in place, that accumulated search equity won't carry over, and you risk losing traffic.

According to Shopify's official help center, you can set up a 301 redirect from your Shopify admin by going to "Content" and opening "URL redirects," then specifying the "Redirect from" (old URL) and "Redirect to" (new URL). Redirects take effect immediately once saved. Keep in mind a few limits: you can't redirect a URL that currently shows a working page — only broken URLs that would otherwise error out; fixed paths like `/products` and `/collections` can't be redirected; and there's a cap on the number of redirects you can create (typically 100,000). If you're migrating a large number of product pages, it's worth considering a third-party app to handle the volume.

## What to Watch for with Multilingual and Shipping Settings During Migration

One thing that's easy to overlook during migration is multilingual support and shipping settings. The overseas-shipping setup you were using under BASE's "Easy Overseas Sales" doesn't carry over to Shopify automatically — you'll need to set up new markets and localized store URLs through Shopify Markets. Shipping settings also need to be reconfigured from scratch in your Shopify admin, for both domestic and international shipping methods and rates. Before publishing your shop right after migrating, it's worth checking how the store displays to simulated overseas visitors and running test orders to confirm everything works as expected.

For a shop that started small domestically, stepping into the new phase of overseas expansion makes the migration work itself less important than how you build out multilingual and multi-currency support afterward — that's what actually determines long-term results. With tools such as Leap, a cross-border ecommerce tool that lets AI handle marketing too, you can have AI propose and apply localization for your languages and target countries.

## How to Sell Overseas After Migrating to Shopify

To sell overseas after moving from BASE to Shopify, you set up your selling countries, languages, currencies, duties, and shipping yourself, and arrange your own international fulfillment and customer support (details below are as of November 2026). Under BASE's Easy Overseas Sales, an agency, want.jp, took care of international shipping, delivery inquiries, returns, and refunds.

1. **Countries.** Easy Overseas Sales orders show the overseas buyer's country and state or region. Start by adding the countries with the most orders to your Shopify markets. Because the delivery address is want.jp's, you can't carry over the buyers' contact details.
2. **Languages.** Adding a language only adds translations to supported themes and checkout. Translate products and other content with the Translate & Adapt app or a third-party translation app.
3. **Currencies and payments.** When you accept local currencies through Shopify Payments, stores in Japan pay a 2% currency conversion fee, which is included in the price shown to buyers. Check which local payment methods are used in your market, too.
4. **Duties and import taxes.** You can collect estimated amounts at checkout. If you do, add an HS code (the product classification code used in international trade) and country of origin to each product, and ship with delivered duty paid (DDP, duties included) labels. Orders with calculated duties and import taxes incur a transaction fee, temporarily set at 0.5%.
5. **Shipping.** Set up shipping zones and rates for each group of countries or regions, then confirm them with a test order.
6. **Taxes and regulations.** Check which products each country bans from import. If you have no base in the UK and sell directly to UK consumers, you file and pay VAT (value-added tax) on goods with a taxable value of £135 or less.

If you want to hand over everything from building the site to overseas marketing, another option is Leap, a cross-border ecommerce tool that lets AI handle marketing too.

## FAQ

**Q. How much time should I budget for migrating from BASE to Shopify?**

A. It varies a lot depending on how many products and customers you have, and how far you plan to go with multilingual and multi-currency setup after migrating. Because the BASE Shop Data Migration App is no longer available (as of November 2026), you'll need to reshape your product data to fit Shopify's CSV format. Once you also factor in setting up URL redirects, reconfiguring shipping, and localizing stores through Shopify Markets, it's worth budgeting enough time for thorough testing before committing to the plan.

**Q. Will my BASE-era customers be able to log in to Shopify as-is after migrating?**

A. No. Customer data can be migrated via CSV, but passwords cannot be moved over. You'll need to notify existing customers after migrating so they can set up a new password.

**Q. What happens if I don't set up URL redirects?**

A. Pages that search engines previously indexed and ranked can turn into broken links after migration, and the search equity those pages had built up won't carry over. It's worth prioritizing redirects for product pages and blog posts that were driving meaningful search traffic.

**Q. What do I need to set up to ship internationally after moving from BASE to Shopify?**

A. Add each country you sell to to an active market, then set up a shipping zone and rates that include it. In the Shopify admin, go to Settings > Shipping and delivery (as of November 2026). Buyers in countries outside your active markets can't place orders, even if a shipping zone and rates exist for them. BASE's Easy Overseas Sales didn't require any shipping setup for overseas buyers, so this is new work after you migrate.

## Summary and Key Takeaway

Migrating from BASE to Shopify isn't simply swapping systems — it's a decision to shift your business's phase, from domestic-focused operations to operations built market by market for overseas customers. Moving data via CSV and setting up URL redirects are the comparatively well-defined parts of the migration process. What actually matters is the phase that comes after migration: how far you build out the overseas customer experience using Shopify Markets. Treating migration not as the finish line, but as the starting point where your real cross-border build-out begins, is what makes a migration succeed.

For more on this, see our comparison of BASE, STORES, Color Me Shop, and Shopify on cross-border readiness.

Leap is a cross-border ecommerce tool that lets AI handle marketing too. Just chat with it to build a multilingual, multi-currency online store and run overseas marketing such as SEO and email newsletters.

## References

- [How to Migrate from BASE to Shopify - Shopify Official Blog](https://www.shopify.com/jp/blog/migrate-base-to-shopify)
- [Shopify Markets - Shopify official](https://www.shopify.com/jp/markets)
- [Import and Export Customers - Shopify Help Center](https://help.shopify.com/ja/manual/customers/import-export-customers)
- [Managing URL Redirects - Shopify Help Center](https://help.shopify.com/ja/manual/online-store/menus-and-links/url-redirect)
- [Requirements and considerations for selling in multiple languages (Japanese) - Shopify Help Center](https://help.shopify.com/ja/manual/international/languages/requirements)
- [Adding translations with the Translate & Adapt app (Japanese) - Shopify Help Center](https://help.shopify.com/ja/manual/international/languages/translate-adapt-app)
- [Fees and costs of selling in local currencies (Japanese) - Shopify Help Center](https://help.shopify.com/ja/manual/international/pricing/fees)
- [Duties and import taxes (Japanese) - Shopify Help Center](https://help.shopify.com/ja/manual/international/duties-and-import-taxes)
- [About Easy Overseas Sales (Japanese) - BASE Help](https://help.thebase.in/hc/ja/articles/52804478331929)
- [How to migrate web hosts, including steps for moving to Shopify (Japanese) - Shopify Blog](https://www.shopify.com/jp/blog/migrate)
- [BASE Shop Data Migration App (Japanese) - Shopify App Store](https://apps.shopify.com/base?locale=ja)
- [Collecting international duties and import taxes at checkout - Shopify Help Center](https://help.shopify.com/en/manual/international/duties-and-import-taxes/charging-duties)
- [Considerations for charging duties and import taxes at checkout - Shopify Help Center](https://help.shopify.com/en/manual/international/duties-and-import-taxes/considerations)
- [Setting up shipping zones and rates - Shopify Help Center](https://help.shopify.com/en/manual/fulfillment/setup/shipping-rates/setting-up-shipping-rates)
- [Placing a test order - Shopify Help Center](https://help.shopify.com/en/manual/checkout-settings/test-orders)
- [Checking and shipping Easy Overseas Sales orders (Japanese) - BASE Help](https://help.thebase.in/hc/ja/articles/52804505173657)
- [BASE makes Easy Overseas Sales a standard feature from March 18 (Japanese) - Netshop Tantosha Forum (PR TIMES)](https://netshop.impress.co.jp/r/prtimes/items/000000288.000030814)
- [How to ship internationally with Shopify and recommended apps (Japanese) - Shopify Blog](https://www.shopify.com/jp/blog/apps-for-crossborder-ec)
- [How to start cross-border ecommerce and sell overseas with Shopify (Japanese) - Shopify Blog](https://www.shopify.com/jp/blog/how-to-start-ekkyoec)
- [VAT on cross-border ecommerce sales to the EU and UK (Japanese) - JETRO](https://www.jetro.go.jp/world/qa/F-220812.html)
