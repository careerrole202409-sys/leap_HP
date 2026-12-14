---
layout: ec-guide-post.njk
title: "WordPress Parent Automattic Acquires AI Design Agent Miles: What Changes for Building a Cross-Border WooCommerce Store (December 2026)"
description: Automattic, the company behind WordPress.com, has acquired Miles, an AI design agent built only for WordPress. This guide sorts out the announcement, what you can and cannot use today, and what Miles does not cover when you build a cross-border WooCommerce store, using official sources.
thumbnail: https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80
date: 2026-12-14
topic: cross-border
locale: en
tags:
  - ec-guide
  - cross-border-ecommerce
  - wordpress
  - woocommerce
  - ai
  - miles
author: Leap Editorial Team
author_image: https://placehold.co/100x100/e2e8f0/94a3b8?text=Leap
author_bio: A team of ecommerce experts
---

## Quick Overview: What Automattic's Acquisition of Miles Means

Miles is an AI design agent (an AI that works out and builds a site's design from your instructions) made only for WordPress. Automattic, the company that runs WordPress.com, announced on December 2, 2026 (US time) that it had acquired Miles.

- **What Miles can do**: design a new site, redo an existing one, and build a WordPress site with an editable block theme (a WordPress design format you edit by arranging blocks)
- **Where it stands**: you can use Miles today on its own website, including a free plan. Neither Automattic's announcement nor the official pages we could check give a date for bringing Miles into WordPress.com
- **Online stores**: the Miles FAQ says stores, bookings and memberships need separate setup and review. Miles does not build a WooCommerce store (the WordPress extension for running an online shop) end to end
- **For cross-border selling**: multilingual setup, multiple currencies, payments and overseas marketing still have to be handled outside Miles

This article sorts out what the official sources confirm and what to weigh if you build an overseas-facing site on WordPress or WooCommerce. Information is current as of December 14, 2026.

## What Automattic Announced

Automattic announced that it acquired Miles, an AI agent built for WordPress, and that the founder, Andy Peatling, is returning to the company. The post is on Automattic's official blog, dated December 2, 2026.

The post confirms the following.

- Miles is an AI agent that can design a new site, redesign an existing one, and build a real WordPress site with an editable block theme
- You can use it in the browser, inside the WordPress admin, or alongside a coding agent (an AI that writes code) such as Claude Code, Codex or Cursor
- Paying Miles customers are offered the next 90 days free and one free year of WordPress.com Business
- Peatling joined Automattic in 2008, worked there for 17 years, then left to start Miles. He will keep supporting Miles and work on how AI can help people build with WordPress

The post does not state a purchase price. CEO Matt Mullenweg wrote on his own blog that Peatling will bring what he has learned to WordPress.com and other products, but gave no timing.

## What Miles Is, and What It Cannot Do Yet

Miles takes an idea, a client brief, an existing site or brand material, produces design options, and exports the result as a WordPress block theme. Its website says it can go from an idea to a custom block theme in under fifteen minutes. That time is Miles's own claim, and the page does not explain how it was measured.

### Workflow and where you can use it

The workflow has four stages: give Miles your input and build a site brief, pick one of several design directions, refine it, then export it as a block theme. What you first see is a static design for review. When you choose "Start editing", it becomes an editable WordPress homepage and a block-theme foundation. According to the official FAQ, the remaining pages and features are tracked in the "Site Plan".

There are three places to use it: a design sandbox that is separate from any live site, the Miles plugin inside the admin of a development or staging site, and alongside a coding agent. With the plugin, restore points are created for supported edits, and protected sites ask for approval before changes go live.

### Limits stated by Miles

- AI output needs human review
- Automatic building of functionality starts with contact and inquiry forms. Stores, bookings and memberships need separate setup and review

The official Miles pages we could check are in English. We found no mention of Japanese support.

## What You Can Use Now and What Is Not Available Yet

In short, you can try Miles today, but the official sources we found do not cover bringing it into WordPress.com or automatically building WooCommerce shopping features. The table below is as of December 14, 2026.

| Feature | Status | What the official sources say |
|---|---|---|
| Miles (standalone) | Available | Use it from the official website. A free plan exists |
| Miles inside WordPress.com | No timing given | Mullenweg's blog says Peatling will bring his work to WordPress.com and other products, with no date |
| Store building with Miles | Not automated | The official FAQ says stores need separate setup and review |
| WordPress.com AI website builder | Available (paid plans) | Requires Personal, Premium, Business or Commerce. It is said to be able to build a store with WooCommerce |
| WordPress.com WordPress Agent | Available (paid plans) | Helps create pages, text and images inside the editor |
| WordPress.com MCP connection | Available (all plans, including free) | Connects ChatGPT, Claude and others through MCP (a common way for AI tools to connect to other services). The AI tool is billed separately |
| WooCommerce MCP | Developer preview | Can search, add and update products and orders. The MCP Adapter plugin is required separately |

The official developer documentation labels WooCommerce MCP a developer preview, so its behavior may change. It warns that order and similar operations can expose personal data, and asks you to connect with a dedicated user that has only the permissions it needs.

WooCommerce's official blog (October 2025) says work has begun on support for Stripe's Agentic Commerce Protocol (a standard that lets an AI complete a purchase for the shopper). We could not confirm the current availability, so this article does not assume it can be used.

## Miles Pricing and a Credit Estimate

Miles is a monthly subscription based on credits (a unit of AI work). The official plans page shows the following (in US dollars, as of December 14, 2026).

| Plan | Monthly price | Credits included |
|---|---|---|
| Free | $0 | 1,500 to start, then 500 a month |
| Pro | $39 | 5,000 |
| Business | $129 | 17,000 |
| Agency | $249 | 33,000 (unlimited seats) |

Two cautions. For the Free plan, the plans page says "1,500 to start, then 500 a month," while the FAQ says "1,500 every month." The two disagree, so check the current wording before you sign up. Also, Automattic's announcement does not say whether prices will change after the acquisition.

### Worked example: what the credits buy

The plans page gives rough credit costs: a question about 3, one edit about 90, one page about 250, and a full multi-page site with revisions about 2,000. Dividing each plan's monthly credits by these figures gives the example below. It is calculated from the official estimates, and actual use varies.

| Plan | Credits | Pages (about 250) | Edits (about 90) | Full site (about 2,000) |
|---|---|---|---|---|
| Free (from month 2) | 500 | about 2 pages | about 5 edits | not enough |
| Pro | 5,000 | about 20 pages | about 55 edits | about 2.5 sites |

The plans page does not say how much credit multilingual pages use. We could not confirm how usage grows when you add languages.

## What Miles Does Not Cover When You Build a WooCommerce Store

Of the things a cross-border store needs (multiple languages, multiple currencies, payments and marketing), the official Miles pages confirm only design creation and editing, plus contact forms. The rest is handled with WooCommerce or other tools.

### Languages

WooCommerce is translation-ready. When you set the site language, the store appears in that language if a translation file exists. According to the official documentation, a storefront where customers choose their own language needs a multilingual plugin. The document points to the Webis Multilingual for WooCommerce guide as an example.

### Currencies and payments

WooPayments, WooCommerce's official payment service, lists Japan among the countries where a business can sign up. According to the official documentation, a registered business can accept payments from customers anywhere in the world in more than 100 currencies.

When you turn on multi-currency, customers can choose from a list of currencies you set to see prices. The official document says this changes only how prices are shown, and does not mean you can receive payouts in several currencies. Payout currency is a separate setting.

WooPayments has no monthly fee or setup cost, and charges a fee per transaction. Check the rates on the official page.

### Shipping, tax and marketing

The official sources we used do not say that Miles handles shipping, tax, SEO, email newsletters and similar tasks.

## WordPress + Miles + WooCommerce Compared with Leap

A WordPress setup offers high freedom in design and extensions. If you want to hand overseas marketing to AI along with the build, an all-in-one tool such as Leap fits better. The comparison follows.

| Item | WordPress + Miles + WooCommerce | Leap |
|---|---|---|
| How you build | Create the design in Miles and add store features with WooCommerce. Store features are outside Miles's automatic build | Answer interview questions in chat and pick a design template |
| Cost | Miles is $0 to $249 a month. WooPayments has no monthly fee and charges per transaction. Hosting and plugin costs are extra, depending on your setup | 0 to 98,000 yen a month excluding tax (Enterprise on inquiry). The cross-border fee is 6% of sales, including card processing fees. As of November 2026 |
| Languages | Translation-ready. A language selector needs a multilingual plugin | The number of languages depends on the plan (Free 1, Starter 3, Basic 5, Standard 10). It proposes localization and fixes it automatically |
| Currencies and payments | Accepts more than 100 currencies through WooPayments. Showing prices in several currencies is a separate setting | US dollars, euros and Japanese yen. Credit cards (Visa and Mastercard). The B2B-only store also supports bank transfer and invoice payment |
| Marketing features | The official Miles pages do not mention marketing features | Automatic multilingual blog creation (Basic and above), email newsletters, CRM and access analytics |
| Customizability | High. WordPress.com says paid plans can use more than 60,000 plugins | An area where Leap is weaker. You build within chat and templates |

### Who each suits

- **Those who want fine control over design and features, or already run on WordPress**: WordPress with Miles fits. You design and set up the store features, languages and payments yourself
- **Those with little expertise or staffing who want overseas marketing handled together**: Leap fits

## Three Things to Check as a Japanese Seller

The Miles acquisition makes it easier to move design work forward with AI, but it does not meet the conditions for selling across borders on its own. Check these three points.

1. **Where you test**: do not test on your live site. Use the sandbox or a test site, and take a backup first. Have a person check prices, forms and links before publishing
2. **Which kind of WordPress you use**: WordPress.com or a WordPress you host yourself changes which AI features you can use. Check officially which environments the Miles plugin supports
3. **Languages and payments**: confirm the translation plugin, how you will manage product pages per language, and the payment service's supported countries, currencies, fees and payout currency, all from official sources

## What Leap Can Do

Leap, a cross-border ecommerce tool that lets AI handle marketing too, proposes localization when you choose a language and a target country, and you can apply the fixes as they are. Its access analytics shows visits by country.

![Leap access analytics screen](https://res.cloudinary.com/duh6rnjba/image/upload/v1780396709/424a013d-81c9-412d-86ea-5dd63bb63738.png)

## FAQ

**Q. What is Miles, the AI design agent?**

A. It is an AI agent built only for WordPress. It designs new sites or redesigns existing ones and exports them as editable block themes. Automattic announced its acquisition on December 2, 2026 (US time).

**Q. Can I use Miles on WordPress.com?**

A. The official sources we found do not say you can. You can use Miles from its own website. Neither Automattic's announcement nor Mullenweg's blog gives a date for bringing it into WordPress.com.

**Q. Can Miles build a WooCommerce online store?**

A. Its automatic building starts with design and contact forms. The Miles FAQ says stores, bookings and memberships need separate setup and review.

**Q. How much does Miles cost?**

A. There is a free plan, and the paid plans are $39 a month (Pro), $129 (Business) and $249 (Agency). This is the plans page as of December 14, 2026, and it may change after the acquisition.

**Q. What do I need to sell across borders with WooCommerce?**

A. For a multilingual storefront you need a multilingual plugin in addition to translation files. For payments, use a service such as WooPayments and check supported countries, currencies and fees officially. WooPayments includes Japan among the countries where a business can sign up.

## Summary and Key Takeaway

Automattic's acquisition of Miles shows AI-made site structure and design moving toward the center of WordPress. For now, though, Miles is a service you use from its own website, and the announcements we could check give no timing for bringing it into WordPress.com.

What stands out is that Miles targets "look and structure," not the core of cross-border ecommerce: languages, currencies, payments, shipping and marketing. The faster design gets, the more your time shifts to what is in the store and how you reach overseas customers.

Building deeply on WordPress and handing everything to one tool are not better or worse, only a choice based on your staffing and goals. A good first step is to try the free sandbox and list the work you will still need to do.

Leap is a cross-border ecommerce tool that lets AI handle marketing too. Just chat with it to build a multilingual, multi-currency online store and run overseas marketing such as SEO and email newsletters.

## References

- [Automattic Acquires Miles–a WordPress Design AI Agent - Automattic](https://automattic.com/2026/12/02/automattic-acquires-miles/)
- [Automattic Acquires Miles - Matt Mullenweg](https://ma.tt/2026/12/miles/)
- [Miles - Design it. Refine it. Make it real.](https://bymiles.ai/)
- [Miles - Frequently Asked Questions](https://bymiles.ai/faq/)
- [Miles - Plans & Pricing](https://bymiles.ai/plans/)
- [AI Website Builder - WordPress.com](https://wordpress.com/ai-website-builder/)
- [WordPress AI: Edit Your Site With ChatGPT, Claude, and More - WordPress.com](https://wordpress.com/ai/)
- [Model Context Protocol (MCP) Integration - WooCommerce developer docs](https://developer.woocommerce.com/docs/features/mcp/)
- [AI & Agentic Commerce in WooCommerce (October 3, 2025) - The WooCommerce Developer Blog](https://developer.woocommerce.com/2025/10/03/ai-agentic-commerce-in-woocommerce/)
- [Translating WooCommerce Documentation - WooCommerce](https://woocommerce.com/document/woocommerce-localization/)
- [WooPayments in Your Country Documentation - WooCommerce](https://woocommerce.com/document/woopayments/compatibility/countries/)
- [Multi-currency with WooPayments Documentation - WooCommerce](https://woocommerce.com/document/woopayments/currencies/multi-currency-setup/)
- [WooPayments - WooCommerce](https://woocommerce.com/products/woopayments/)
- [Automattic buys Miles, an AI design agent for WordPress sites (December 3, 2026) - Web Leveling](https://webleveling.com/blog/automattic-miles-ai-wordpress-design-agent/)
- [Automattic Acquires Miles Design Agent - App Developer Magazine](https://appdevelopermagazine.com/automattic-acquires-miles-design-agent/)
- [Automattic Buys WordPress AI Agent Miles (December 3, 2026) - webhosting.today](https://webhosting.today/2026/12/03/automattic-buys-ai-design-tool-miles-and-brings-back-its-founder/)
- [Automattic Buys Miles, an AI Design Agent for WordPress Sites - The Brief](https://www.thebrief.news/en/standard/article/49912/automattic-buys-miles-an-ai-design-agent-for-wordpress-sites)
- [AI This Week: Encryption Flaws, Safer Agents and AI Web Designers (December 11, 2026) - Trew Knowledge](https://trewknowledge.com/2026/12/11/ai-this-week-encryption-flaws-safer-agents-and-ai-web-designers)
