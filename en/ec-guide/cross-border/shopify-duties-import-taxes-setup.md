---
layout: ec-guide-post.njk
title: "Shopify Duties and Import Taxes Setup: How to Show and Collect Duties for Cross-Border Sales"
description: How to collect duties and import taxes at checkout in Shopify, based only on what Shopify's official help center confirms. Covers requirements, HS codes, DDP labels, a transaction fee estimate, and points to watch for stores in Japan.
thumbnail: https://images.unsplash.com/photo-1565514020179-026b92b84bb6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80
date: 2026-12-21
topic: cross-border
locale: en
tags:
  - ec-guide
  - Shopify
  - duties
  - cross-border ecommerce
  - selling internationally
author: Leap Editorial Team
author_image: https://placehold.co/100x100/e2e8f0/94a3b8?text=Leap
author_bio: A team of e-commerce business experts
---

## Quick Overview: Shopify Duties Setup Comes Down to Three Things: HS Codes, Turning It On, and Shipping with DDP Labels

In Shopify, you can collect the estimated duties and import taxes that your overseas customers would otherwise be charged, right at checkout. You turn it on from Settings > Taxes and duties in the admin. If you do nothing, customers may be charged when the parcel arrives.

Three points to keep in mind:

1. The requirements are: your products have HS codes (classification numbers for traded goods), you do not use Shopify Fulfillment Network, and, if you use shipping labels, you use a carrier that supports DDP labels.
2. After you turn it on, ship with DDP labels rather than standard labels. If you use a standard label, the customer pays duties twice, once at checkout and again on delivery.
3. Duties and taxes are charged together, and you cannot collect taxes alone. A transaction fee applies to each order for which duties are calculated.

This article uses Shopify's official help center as of December 2026 to explain the setup steps and operating points. For how to think about who bears the duties, see [Who pays duties in cross-border ecommerce? DDP vs. DAP](/en/ec-guide/cross-border/cross-border-ec-duties-ddp-dap/).

## What Collecting Duties and Import Taxes in Shopify Means

Collecting duties and import taxes in Shopify means calculating the estimated duties and import taxes on an overseas order and taking that amount from the customer at checkout. Shopify's help center describes it as a way to keep customers from facing unexpected charges on delivery.

A duty is a tax on imported goods. Import tax is, in many cases, the destination country's sales tax, such as VAT or GST. The amounts are decided by each country's customs authority. The figure shown at checkout is an estimate based on the information available when the order is placed. If product information is inaccurate, the customer may still be charged additional duties on delivery.

## Requirements to Check Before You Turn It On

To collect duties and import taxes at checkout, your store must meet three requirements (as of December 2026).

| Requirement | Details |
|---|---|
| Carrier | If you use shipping labels, use a carrier that supports DDP labels |
| Fulfillment | You do not use Shopify Fulfillment Network |
| Product data | HS codes are applied to your products |

The help center's requirements do not name a specific subscription plan. It does mention that, on the Plus plan with B2B in Markets, you can carry the settings of a B2B parent market over to its sub-markets. To check whether your own plan can use it, look at "Duties and import taxes" in your admin.

If you cannot meet the requirements, the help center says you can calculate duties and import taxes with an external app instead.

### Other Points from the Help Center's Considerations Page

- **Taxes cannot be collected alone**: If you only need to collect import tax, as with orders to the United Kingdom or the EU, do not turn this feature on. If it is already on, you must turn it off.
- **Countries where collection is not supported**: These include Russia, Northern Ireland, Puerto Rico and Iraq. Check the official help center for the full list.
- **Eligible parcels**: Only international parcels are covered. Domestic parcels and parcels between EU member states are not calculated.

## Setup Steps

Start with your product data.

### 1. Register HS Codes and Country of Origin on Your Products

An HS code is an international classification number for goods, usually six digits. Duties and import taxes are calculated from each product's HS code and country of origin (the country or region where it was made or assembled).

There are three ways to register them:

1. **Product page**: In Products, open a product and enter the Country of origin and the Harmonized System (HS) code in the Shipping section. If you do not know the code, start typing the product description and suggestions appear.
2. **Bulk editor**: In Products, select products and use Bulk edit > Columns to show and edit the HS code and country of origin columns. Country-specific HS codes cannot be added this way.
3. **CSV import**: Export your product data from Settings > Duties and taxes, edit the CSV, and import it. If most of your products come from one country, you can also set a default country of origin.

If a product has no HS code, the calculation uses its description and category. If it has none of these, the result may be inaccurate.

### 2. Start the Duties and Import Taxes Setup

1. In the admin, go to Settings > Taxes and duties.
2. In the "Duties and import taxes" section, select Set up.
3. Confirm that your carrier and any external service integrations support DDP.
4. Select the destination countries or regions where you will collect duties and import taxes.
5. Review the products flagged as missing HS codes or country of origin, and add the missing information.
6. Confirm that you have updated your store policies and notifications for international sales.
7. Review the terms for duty and international tax calculation at checkout, then select Agree and enable.

Once it is on, orders from overseas are charged duties and import taxes. Orders from the country or region where you have a fulfillment location are not affected.

### 3. Set the Display for Each Market

In Markets, you can choose for each market whether to charge duties and import taxes and how they appear to customers.

| Setting | Options |
|---|---|
| Collect duties and import taxes | On or off for each market. A preview is shown when you enable it |
| Tax display | Dynamic tax display (switches automatically by country) / Show as included / Show as a line item |
| Duty handling | Show as a line item (added to the total) / Include duties in the price (not added to the customer's total; you pay the duties yourself) |

The defaults are Dynamic tax display and Show as a line item.

### 4. Review the Related Settings That Affect Calculation

Under Manage in Settings > Taxes and duties > Duties and import taxes, the related settings include the following.

- **Preferential trade agreements**: This covers agreements such as the EU-UK Trade and Cooperation Agreement and USMCA, which can lower duties. They are included in calculations by default. If you cannot provide documents such as certificates of origin, turn it off.
- **Postal duty rates**: This is a calculation method for US-bound parcels when you use a postal operator such as Canada Post. The help center does not say whether it applies to Japan Post, so check before you use it.
- **Section 232 tariffs**: These apply to US-bound parcels containing steel or aluminum. You can specify the share of metal in your products, and the default is 100%.

## Operating After You Turn It On

### Ship with DDP Labels

For orders where you collected duties, ship with a DDP label, not a standard shipping label. With a standard label, the customer is charged duties and import taxes again on delivery and ends up paying twice.

For buying DDP labels through your Shopify carrier account, the help center lists four carriers.

- Canada Post (US destinations only)
- DHL Express
- DHL Express Canada
- DHL eCommerce

If you use any other carrier in your Shopify carrier account, you cannot buy a label for an order on which duties were collected. You must buy the label outside Shopify or refund the order. If you buy labels outside Shopify, ask your carrier whether DDP is available for that destination.

You choose DDP or DAP for each country or region. You cannot offer both to customers in the same country.

### Prepare Accurate Commercial Invoices

Every international order needs a commercial invoice (the shipping document presented to customs). If duties are paid, write DDP as the delivery term. If they are unpaid, write DAP. Keep the HS code, country of origin, price after discounts, quantity, and duties and import taxes collected the same on the invoice and in the Shopify order.

### Update Your Shipping Policy and Notifications

Update your shipping policy in Settings > Policies. If you use the default order confirmation and order refund email templates, a "Duties" line is added automatically. If you have customized the templates, add code to include the "Duties" line.

### Refunds and Sales

- You decide whether to refund duties and import taxes. You can refund them even after an order ships, but the funds used to buy the DDP label are not returned by the carrier.
- For flash sales, consider turning collection off until the sale ends.

### Compare the Amount Charged with the Actual Duties

After you receive your first invoice from the carrier, compare what you collected at checkout with the duties charged at the destination. If the gap is large, review your settings.

## Transaction Fees and an Estimate

A transaction fee applies to orders for which duties and import taxes are calculated. The help center states the following (as of December 2026).

| Condition | Transaction fee |
|---|---|
| Temporary reduced rate (since February 2, 2025; regardless of payment provider) | 0.5% |
| When the reduction does not apply: Shopify Payments is the primary gateway | 0.85% |
| When the reduction does not apply: another payment provider is the primary gateway | 1.5% |

The fee applies to every order for which duties and import taxes are calculated at checkout, even when the calculated amount is zero, and test orders are included. It does not apply to orders shipped within the same country or region as the store, orders between EU member states, or abandoned checkouts.

### Estimate: A 20,000 JPY Order Shipped Overseas

The help center states only the fee rates, not the amount they apply to. The estimate below is therefore the rate multiplied by an order amount of 20,000 JPY.

| Transaction fee rate | Approximate amount |
|---|---|
| 0.5% (temporary reduction) | 100 JPY |
| 0.85% (Shopify Payments is primary) | 170 JPY |
| 1.5% (another payment provider is primary) | 300 JPY |

Payment processing fees are charged separately. On Shopify's pricing page (as of December 2026), online payments on the Basic plan are 3.55% for standard cards and 3.9% for international cards.

Customs clearance and disbursement fees charged by the carrier are not included in the amount this feature collects. If you want customers to cover them, the help center suggests including them in the shipping fee.

## Rules by Destination

Duties and taxes are decided by the destination country. The main points confirmed in the help center are below (as of December 2026).

| Destination | What the help center says |
|---|---|
| United States | Since August 29, 2025, duties and import taxes apply to all imports regardless of parcel value. Duty rates depend on the HS code and country of origin |
| EU | With DDP, orders of 150 EUR or less are subject to VAT, and orders above 150 EUR are subject to import VAT and duties |
| United Kingdom | With DDP and a UK tax registration entered in your tax settings, orders of 135 GBP or less are subject to VAT, and orders above 135 GBP are subject to import VAT and duties |

The de minimis threshold (the value below which a parcel is exempt from duties and taxes) differs by country and region. Check with the tax authority in the destination country or a specialist.

## What to Check When Duties Look Wrong

The help center's troubleshooting page lists the following cases.

| Situation | Main cause |
|---|---|
| No duties or taxes are collected, and the order says they may be collected on delivery | Missing or incorrect HS code |
| Duties and taxes are 0 | The order is below the de minimis threshold, or a tax registration was not entered |
| Taxes are collected but duties are not | The order is below the duty threshold, or you hold a tax registration in a country where you do not collect duties |
| The carrier's invoice is higher | Missing or incorrect HS code, customs applied a different HS code, the invoice price differs from the order, or exchange rates moved |

## Points for Stores Based in Japan

Stores based in Japan should note the following.

- **Managed Markets is not available**: This is the feature in which Global-e acts as the seller and manages duties and import taxes. The help center says it is for merchants based in the continental United States, and for certain stores in Canada and the United Kingdom. A Japan-based store works out payment of duties and customs clearance with its own carrier or customs broker.
- **Check your DDP label carrier**: The carriers you can use through your Shopify account are limited to the four above. If you ship from Japan by Japan Post EMS or similar, check whether the label you create outside Shopify supports DDP. For EMS, see our [comparison of international carriers](/en/ec-guide/cross-border/overseas-carrier-comparison-dhl-fedex-ems/).
- **Japan's consumption tax is a separate system**: See [Consumption Tax in Cross-Border Ecommerce](/en/ec-guide/cross-border/cross-border-ec-consumption-tax/) for export transactions.
- **Overall setup for selling abroad**: Markets and shipping rates are covered in [How to sell internationally with Shopify](/en/ec-guide/cross-border/shopify-international-selling-guide/).

## Shopify vs. Leap (Duties and Taxes)

To show an option for sellers who want AI to handle overseas marketing as well, we compare Shopify with Leap, a cross-border ecommerce tool that lets AI handle marketing too. Shopify is based on its official help center and pricing page, and Leap on its pricing page and feature scope (as of December 2026).

| Item | Shopify | Leap |
|---|---|---|
| Price (monthly) | Basic 3,650 JPY (annual) / 4,850 JPY (monthly), Grow 10,100 / 13,500, Advanced 44,000 / 58,500 | Free 0 JPY, Starter 9,800, Basic 39,000, Standard 98,000 (excl. tax) |
| Fees | Card payments 3.55% standard and 3.9% international (Basic). Orders with duties calculated also carry a transaction fee (0.5% to 1.5%) | 6% of sales for cross-border ecommerce (card processing fees included) |
| Cross-border support | Multilingual, multi-currency and market management. Estimated duties and import taxes can be collected at checkout | 22 major countries, USD, EUR and JPY. In the scope reviewed for this article, no feature for collecting duties and import taxes at checkout is listed |
| Marketing features | Email campaigns and more are built in. Overseas content such as articles is handled in-house | Multilingual blog (SEO/AIO), multilingual newsletters, CRM, access analytics |
| B2B | B2B in Markets is available on the Plus plan (per the help center) | Dedicated B2B cart (company-specific prices, quote requests) |
| Customization | Highly configurable, with functions extended through apps | Centers on templates and AI chat editing, with limited fine-grained customization |

If you want to fine-tune an operation that estimates duties at checkout and ships with DDP, Shopify is a good fit. If you care more about attracting overseas customers than about duty settings and want AI to handle that part together, Leap is an option.

## FAQ

**Q. How do I set up duty collection at checkout in Shopify?**

A. Register HS codes and countries of origin on your products, then go to Settings > Taxes and duties, select Set up under "Duties and import taxes", choose the countries where you will collect, and enable it. If you use shipping labels, you need a carrier that supports DDP labels.

**Q. Which plans can use duty collection?**

A. The help center's requirements do not specify a plan. To check whether your own plan can use it, look at "Duties and import taxes" in your admin.

**Q. What fees apply to duty collection?**

A. Under the temporary reduction, a 0.5% transaction fee applies to orders on which duties and import taxes are calculated. When the reduction does not apply, the fee is 0.85% if Shopify Payments is your primary gateway and 1.5% for other payment providers. The fee applies to calculated orders even when the amount is zero.

**Q. What happens to products without an HS code?**

A. Duties are calculated from the product description and category. However, the result is more likely to be inaccurate, and the customer may be charged additional duties on delivery, so register the codes first.

**Q. What happens if I ship an order with collected duties using a standard label?**

A. The customer is charged duties and import taxes again on delivery and pays twice. Ship orders on which duties were collected with a DDP label.

## Summary and Key Takeaway

In Shopify, the preparation before and after matters more than switching the feature on. Set up HS codes and countries of origin first, and after enabling it, ship with DDP labels and accurate commercial invoices. The amount at checkout is an estimate, so keep comparing it with carrier invoices and adjusting your settings.

Another takeaway is that Shopify's feature stops at calculating and collecting duties. Payment to customs and clearance are handled with your carrier or customs broker. For a store in Japan, deciding on a DDP-capable shipping method first makes the setup easier.

Leap is a cross-border ecommerce tool that lets AI handle marketing too. Just chat with it to build a multilingual, multi-currency online store and run overseas marketing such as SEO and email newsletters.

## References

- [Duties and import taxes - Shopify Help Center](https://help.shopify.com/en/manual/international/duties-and-import-taxes)
- [Collecting international duties and import taxes at checkout - Shopify Help Center](https://help.shopify.com/en/manual/international/duties-and-import-taxes/charging-duties)
- [Considerations for collecting duties and import taxes at checkout - Shopify Help Center](https://help.shopify.com/en/manual/international/duties-and-import-taxes/considerations)
- [Additional tasks for collecting duties and import taxes at checkout - Shopify Help Center](https://help.shopify.com/en/manual/international/duties-and-import-taxes/additional-tasks)
- [Carriers and shipping terms for international orders - Shopify Help Center](https://help.shopify.com/en/manual/international/duties-and-import-taxes/carriers-and-shipping-terms)
- [Understanding customs fees - Shopify Help Center](https://help.shopify.com/en/manual/international/duties-and-import-taxes/understanding-customs-fees)
- [Troubleshooting duties and import taxes at checkout - Shopify Help Center](https://help.shopify.com/en/manual/international/duties-and-import-taxes/troubleshooting)
- [Add HS codes to products - Shopify Help Center](https://help.shopify.com/en/manual/international/shipping/hs-codes)
- [Managed Markets - Shopify Help Center](https://help.shopify.com/en/manual/international/managed-markets)
- [Pricing - Shopify](https://www.shopify.com/jp/pricing)
- [Pricing - Leap](https://www.leap.site/ja/pricing/)
