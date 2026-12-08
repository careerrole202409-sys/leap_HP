---
layout: ec-guide-post.njk
title: "Shopify Adds Paid Placements to AI Agent Search: How Promoted Placements Work and How to Prepare (December 2026)"
description: Shopify has added paid placements to the product catalog that AI agents search. This guide explains the 0.3% developer commission, the merchant-funded add-on, the US-only conditions and the invite-only preview, based on Shopify's official documents, and how sellers outside the US can prepare.
thumbnail: https://images.unsplash.com/photo-1518770660439-4636190af475?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80
date: 2026-12-08
topic: cross-border
locale: en
tags:
  - ec-guide
  - cross-border-ecommerce
  - shopify
  - ai-agents
  - promoted-placements
  - ai
author: Leap Editorial Team
author_image: https://placehold.co/100x100/e2e8f0/94a3b8?text=Leap
author_bio: A team of ecommerce experts
---

## Quick Overview: What Are Shopify Promoted Placements?

Promoted Placements is a program that mixes paid listings into the search results of Shopify's Global Catalog, the product catalog that AI agents (AI that searches for products and shops on a person's behalf) query. It appears in Shopify's developer documentation, and marketing media around the world reported on it in early December 2026.

- **Who gets paid**: The developer who built the AI agent earns a base commission of 0.3% on purchases the agent drives. A merchant can add to that rate
- **What merchants fund**: The add-on is funded through Shop Campaigns, Shopify's pay-per-order ad product. Turning on ads on other platforms in Shop Campaigns also includes the Catalog API (delivery to AI agents and apps built on Shopify's catalog)
- **Where it applies**: The add-on covers only products in an active US campaign priced in US dollars. The Catalog API placement in Shop Campaigns is available in the United States only
- **Status**: It is an invite-only developer preview. Shopify says rates and behavior might change before general availability

This article sorts out only what Shopify's official documents confirm, and explains what businesses selling from Japan to overseas markets can do now. Information is current as of December 8, 2026.

## How Promoted Placements Work

Promoted Placements works like this: a developer passes the ID of a saved catalog when the agent searches, Shopify mixes promoted products into the ranked results, and the developer earns a commission when a purchase happens.

### What the Global Catalog Is

The Global Catalog is a product catalog that Shopify offers to developers, and it can be searched across Shopify merchants. AI agents use three functions: search (search_catalog), look up known product IDs (lookup_catalog), and get product details (get_product).

### The Flow Until a Paid Listing Appears

1. A developer turns on the "Earn commission" setting for a saved catalog
2. The agent includes that catalog's ID when it searches
3. Shopify returns ranked results that mix promoted products with organic ones. Promoted products carry information showing the commission rate
4. The buyer is sent to the product through the URL exactly as Shopify returned it. When the purchase is completed, the developer earns the commission

For promoted products, the type is always "affiliate". Organic products do not carry this information.

### Who Earns How Much

| Item | What the official documentation says |
|---|---|
| Base commission | 0.3% (30 bps) of attributed purchases of eligible products |
| Merchant add-on | A merchant can fund extra commission through Shop Campaigns, added on top of the base rate. The total is shown as one number, with 1.5% given as an example |
| When the add-on is paid | Only when the buyer completes the purchase in Shop (the Shop mobile app or shop.com) |
| Products the add-on covers | Products in an active US campaign, priced in US dollars |
| Cart and checkout APIs | Purchases started through Shopify's cart and checkout tools for agents earn only the base rate |
| Items that earn commission | Every eligible item in the order that is available in the Global Catalog, not only the clicked item |
| Attribution | Last non-direct click, with a 7-day window |
| Payment | Monthly, through the same payout system as other Shopify Partner payments. A purchase becomes final after a verification hold |
| Products not covered | Products sold outside Shopify are never promoted and earn no commission |
| What earns nothing | Canceled, returned or refunded orders, fraudulent traffic, purchases by the developer or connected people, and purchases with missing or altered attribution parameters |

For products with a merchant-funded add-on, the product URL that Shopify returns points to the Shop page (shop.com), not to the merchant's online store. Developers are told to use that URL unchanged.

### What Developers Must Disclose

Shopify asks developers to follow four practices.

- Tell users that the developer may earn a commission
- Label promoted placements so they can be told apart from organic results
- Do not bury the disclosure in a footer or a privacy policy
- Make no false or misleading claims about products, prices, merchants or Shopify

Shopify cites US Federal Trade Commission rules and comparable advertising rules in the EU and the UK, and leaves the exact wording and placement to developers.

## What Merchants Pay: How Shop Campaigns Work

What a merchant pays is the customer acquisition cost (CAC) that Shop Campaigns, Shopify's pay-per-order ad product, charges when an order is attributed. Shopify's documents describe no separate fee for Promoted Placements itself.

The main conditions confirmed in the Shopify Help Center are as follows.

| Item | Details |
|---|---|
| How charges work | Pay-on-conversion. You are charged when a customer redeems your offer or orders after viewing a campaign ad. Each charge can be above or below your set average, but charges trend toward it |
| Budget | You set a daily budget. Unspent amounts roll over within the Sunday-to-Saturday week, and weekly spend cannot exceed seven times the daily budget |
| Refunds and cancellations | If an attributed order is canceled or refunded, the customer acquisition cost is not refunded |
| Attribution window | Orders within 7 days of a click can be attributed, so charges can arrive up to 7 days after a campaign is paused or ended |
| Ads on other platforms | Optional, but all-or-nothing. Ads run on every listed platform, and you cannot opt out of individual ones |
| Supported countries | Catalog API, ChatGPT, Microsoft Monetize, Pinterest, Snapchat and X: US only. Bing, Google and Meta: Australia, Canada, the UK and the US |

One thing to note: a store that already has ads on other platforms turned on in Shop Campaigns may already be running on the Catalog API. To check, open Settings, then Billing in the Shopify admin, open a bill and select View charges to see the Shop Campaigns charges.

## What It Means for Sellers Outside the US

In short, this is not an advertising feature that a Japanese business can use right away. There are three reasons.

1. **It is an invite-only developer preview**: Participants are developers building AI agents who are invited from a waitlist. The official documents we reviewed show no screen for merchants to apply on their own
2. **The add-on is US-only**: The merchant-funded add-on covers only products in an active US campaign priced in US dollars. Among the other-platform ads in Shop Campaigns, the Catalog API is US-only
3. **Availability for Japanese businesses is not stated in the documents we reviewed**: The Help Center does not say which currencies or plans can use Shop Campaigns. A merchant has to check this in the Shopify admin and the Help Center

At the same time, the routes by which AI agents can find products already exist, with or without paid placements. Shopify reported on December 1, 2026 that orders from AI channels were 6.6 times the previous year's level (see our [BFCM 2026 guide](/en/ec-guide/cross-border/shopify-bfcm-2026-results-cross-border-prep/)). Shopify's Agentic storefronts (a way to sell in AI channels) are active by default for eligible stores, and the channels include ChatGPT, Google AI Mode and Gemini, Microsoft Copilot and Meta surfaces. Country availability follows each channel's requirements. For the wider picture of these channels, see our [guide to Shopify Editions Fall '26](/en/ec-guide/ec-marketing/shopify-editions-fall-2026-ai-agent/).

### Can You Buy a Higher Ranking?

Shopify's documents do not say whether a higher commission moves a product up the results. They say only that promoted products are blended into the ranked results. The Agentic storefronts Help Center page does not guarantee any ranking or placement in AI channel results either. Whether ranking can be bought is not officially clear.

## A Worked Example: 0.3% Commission and Acquisition Cost

The numbers below use the conditions in Shopify's documents with hypothetical figures. They illustrate the mechanism and are not real results.

### What the Developer Earns

Suppose an order of 200 US dollars is completed through an AI agent.

| Case | Commission rate | Developer commission |
|---|---|---|
| Base rate only | 0.3% | 0.60 dollars |
| Merchant funds the add-on and the buyer purchases in Shop (the total in the documentation's example) | 1.5% | 3.00 dollars |

The gap is 1.2 percentage points, or 2.40 dollars. A merchant who funds the add-on pays for that gap through its Shop Campaigns settings.

### The Merchant's Acquisition Cost and Refunds

Suppose a merchant sets an average customer acquisition cost of 20 dollars. Ten orders are attributed within 7 days of clicks, and one is refunded.

- The cost for the ten orders averages about 200 dollars (individual charges vary)
- The cost for the refunded order is not returned
- Nine orders remain as sales, so the cost per retained order is about 22.2 dollars (200 dollars divided by 9)

The more returns and refunds a product has, the heavier the real cost becomes compared with the set acquisition cost. A low return rate is one test for whether to use the program. This calculation does not include the developer's 0.3%, because Shopify's documents do not say the merchant pays the base commission.

## How to Prepare

Even a store that cannot use paid placements prepares in the same way to be found by AI agents. Work through these five points.

1. **Write product information specifically, in the buyer's language**: Include name, material, size, use, countries you ship to and return conditions, in the language of your target market. AI agents compare products by reading the text of the product information, not banners
2. **Set up your store policies**: The Agentic storefronts Help Center page lists Terms of service, Privacy policy and Return and refund policy as requirements
3. **Know your return and refund record**: The Help Center says a store's ad recommendation status is based on signals such as fulfillment speed, tracking, delivery time, refunds, cancellations and review rating, and that a Critical status limits ad reach. Stores that qualify should review this regularly
4. **Record where visitors come from**: Shopify's documentation says Global Catalog URLs carry `utm_source=shopify` and `utm_medium=catalog`. Check your analytics for this traffic, and record paid and organic routes separately. Purchases completed on shop.com will not appear in your own store's analytics
5. **Test paid AI-agent options in small steps**: When they become available to you, limit them to selected products and measure results by real cost including returns and refunds

## What You Can Do with Leap

Leap is a cross-border ecommerce tool that lets AI handle marketing too. When you choose a language and a target country, the AI proposes localization changes that you can apply as they are. Multilingual blog articles (SEO/AIO) can also be created by chat. Access analytics shows visits by country, so you can check which countries your visitors come from.

![Leap access analytics screen](https://res.cloudinary.com/duh6rnjba/image/upload/v1780396709/424a013d-81c9-412d-86ea-5dd63bb63738.png)

## FAQ

**Q. What are Shopify Promoted Placements?**

A. They are a program that mixes paid listings into the Shopify product catalog (the Global Catalog) that AI agents search. The developer who built the agent earns a base commission of 0.3% on purchases, and the rate rises when a merchant funds an add-on. As of December 8, 2026, it is an invite-only developer preview.

**Q. Can Japanese businesses put their products in paid placements?**

A. Based on the official documents we reviewed, we cannot say they can. The way for a merchant to fund an add-on is Shop Campaigns, the Catalog API placement is US-only, and the add-on covers only products in an active US campaign priced in US dollars. The documents do not say whether Japanese businesses can use it.

**Q. Do merchants pay a fee for Promoted Placements?**

A. The official documents we reviewed show no fee under the name Promoted Placements. The merchant's cost is the customer acquisition cost paid in Shop Campaigns when an order is attributed. Shopify's documents also do not say that the merchant pays the base 0.3%.

**Q. Does a higher commission rate raise a product's ranking?**

A. Shopify's documents do not say so. They say only that promoted products are blended into the ranked results. The effect on ranking is not officially clear.

**Q. Can AI agents find my products without paid placements?**

A. They can. For eligible Shopify stores, Agentic storefronts are active by default, and products can appear in ChatGPT, Google AI Mode and other channels. Shopify does not guarantee any listing or ranking, however.

## Summary and Key Takeaway

Promoted Placements shows that product search by AI agents is starting to shift from a free entry point to a place that includes paid slots. For now, though, it is an invite-only developer preview, and the merchant's way to fund an add-on is limited to Shop Campaigns, which is US-only for this placement. For businesses in Japan, this is a stage for knowing what is happening rather than for setting a budget.

One point worth watching is that the add-on is paid only when the purchase is completed in Shop. On this paid route, the purchase finishes on shop.com rather than on the merchant's own store, so how to keep the customer relationship needs thought. Shopify's documents do not address how customer data is handled, so this is a point to check once the option becomes available to you.

What you can do now is the same with or without paid placements: write product information specifically in your target market's language, set your store policies, know your return and refund record, and record where visitors come from.

Leap is a cross-border ecommerce tool that lets AI handle marketing too. Just chat with it to build a multilingual, multi-currency online store and run overseas marketing such as SEO and email newsletters.

## References

- [Earn with promoted placements - Shopify Developer Docs](https://shopify.dev/docs/agents/catalog/promoted-placement)
- [Promoted Placements beta now includes Shop Campaigns (October 27, 2026) - Shopify developer changelog](https://shopify.dev/changelog/posts/promoted-placements-beta-now-includes-shop-campaigns)
- [About Catalogs - Shopify Developer Docs](https://shopify.dev/docs/agents/catalog)
- [Global Catalog MCP - Shopify Developer Docs](https://shopify.dev/docs/agents/catalog/global-catalog)
- [Understanding Shop Campaigns - Shopify Help Center](https://help.shopify.com/en/manual/online-sales-channels/shop/shop-campaigns/understanding-campaigns)
- [Shop Campaigns payment - Shopify Help Center](https://help.shopify.com/en/manual/online-sales-channels/shop/shop-campaigns/payment)
- [Shop Campaigns Merchant Terms - Shopify](https://www.shopify.com/legal/shop-campaigns-merchant-terms)
- [Agentic storefronts - Shopify Help Center](https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts)
- [Shopify Adds Paid Placements to the Catalog AI Agents Search (December 5, 2026) - The Keyword](https://www.thekeyword.co/news/shopify-catalog-promoted-placements)
- [Shopify will pay AI shopping agents commission on promoted products - Relevant Audience](https://www.relevantaudience.com/ecommerce-marketing/shopify-promoted-placements-ai-agent-commission/)
- [Shopify Now Lets Stores Pay The Company Behind Your AI Shopping Agent - No Hacks](https://nohacks.co/blog/shopify-promoted-placements-pay-ai-shopping-agents)
