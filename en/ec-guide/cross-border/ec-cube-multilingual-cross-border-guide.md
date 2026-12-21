---
layout: ec-guide-post.njk
title: "EC-CUBE Multilingual and Cross-Border Ecommerce: Plugins, Build Options and Costs"
description: Can EC-CUBE run a multilingual, multi-currency cross-border store? A guide based on the official documentation. Covers what the built-in language and currency switch can do, what is missing, how to choose plugins, developers or external tools, typical costs, and how Leap differs.
thumbnail: https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80
date: 2026-12-21
topic: cross-border
locale: en
tags:
  - ec-guide
  - EC-CUBE
  - cross-border ecommerce
  - multilingual
author: Leap Editorial Team
author_image: https://placehold.co/100x100/e2e8f0/94a3b8?text=Leap
author_bio: A team of e-commerce business experts
---

## Quick Overview: EC-CUBE Includes a Display Switch for Language and Currency, and You Build the Rest

When you start selling internationally with EC-CUBE, the built-in features go as far as switching the display language and display currency. According to the official documentation, the display language can be Japanese or English, and the currency symbol and format can be changed through an environment variable. However, the currency switch does not calculate exchange rates, and data stored in the database, such as product names, is not translated.

To run a store for overseas customers, you therefore need one of three things: a multilingual plugin, a development company, or a combination with external services. The EC-CUBE software itself is free under the GPL license, but servers, development and maintenance cost extra.

This article checks the current state of EC-CUBE's multilingual and multi-currency support against the official documentation as of December 2026, then compares four ways to proceed, typical costs, and how EC-CUBE differs from Leap.

## Can EC-CUBE Handle Multilingual and Cross-Border Ecommerce?

EC-CUBE can be used for multilingual and cross-border stores, but the built-in features alone are not enough. EC-CUBE 4 has a mechanism for switching the display of language and currency, and you add development or plugins on top of it to make a cross-border store.

EC-CUBE is an open-source ecommerce system made in Japan, developed and provided by LOCKON Inc. Its source code is public, and GitHub shows it under the GPL-2.0 license. The official developer documentation lists 4.3 as the latest version (documentation updated December 16, 2026).

### Built-in Features Confirmed in the Official Documentation

The multilingual and multi-currency features confirmed in the official EC-CUBE 4 developer documentation are as follows.

| Item | What the official documentation says |
|---|---|
| Display language | Japanese by default. Switched with the environment variable ECCUBE_LOCALE. Currently, Japanese or English can be used |
| Translation files | messages.xxx.yaml and validators.xxx.yaml under src/Eccube/Resource/locale are loaded |
| Database content | At present, data held in the database is not translated |
| Scope of the switch | The display language changes for both the storefront and the admin screen |
| Display currency | Japanese yen by default. The currency symbol and format are switched with the environment variable ECCUBE_CURRENCY |
| Exchange rates | The feature only switches the currency symbol and format. It does not calculate exchange rates |
| Time zone | Asia/Tokyo by default. Can be changed with ECCUBE_TIMEZONE. Dates and times are stored in the database in UTC |

These settings are made not in the admin screen but by editing the .env file on the server. For example, to show English and US dollars, you set ECCUBE_LOCALE=en and ECCUBE_CURRENCY=USD.

### What the Built-in Features Do Not Cover

The built-in switch leaves gaps for running a store aimed at overseas customers. The following gaps come from the official documentation and from a verification article by a development company that tried EC-CUBE 4 (2019, tested on 4.0.2).

1. **Switching the language also switches the admin screen**: Out of the box, you cannot keep a Japanese admin screen while showing an English storefront to overseas customers
2. **Product names, category names and prices cannot be held per language**: You have to register separate products for the Japanese and English sites
3. **No automatic currency conversion**: You manage yen and dollar prices yourself
4. **Shipping and payment need separate work**: Shipping fees by country and weight, and payments that work with overseas cards, are handled through plugins or the payment service you contract with

On shipping, another developer's 2018 comment (on EC-CUBE 4.0.1) also noted that shipping fee calculation by country and weight is not a built-in feature, and that address form fields (such as middle names and the Japanese furigana reading) need review. The specifications may have changed in the current version, so check the official feature specifications before you commit.

## Four Ways to Do Cross-Border Ecommerce with EC-CUBE

There are roughly four ways to proceed with EC-CUBE.

| Approach | What it involves | Suited to |
|---|---|---|
| 1. Use the built-in language and currency switch | Switch to English and a foreign currency in .env | A small overseas-facing store whose operators can also use an English admin screen |
| 2. Use a multilingual plugin | Show the storefront in several languages | Adding English or other pages while keeping a Japanese admin screen |
| 3. Combine with external services | Fill the gaps from outside EC-CUBE with translation or purchasing-proxy services | Taking overseas orders while changing the existing EC-CUBE store as little as possible |
| 4. Hire a development company | Build multilingual, multi-currency, shipping and payment features together | Seriously selling to several countries |

### Approach 1: Use the Built-in Language and Currency Switch

Using the built-in switch costs the least, but you cannot show a Japanese store and an English store at the same time.

A verification article by the development company Bit Hive (EC-CUBE 4.0.2) concludes that it is not suited to a cross-border store run from Japan for Japan and the US. The reason is that you cannot split the screens into a Japanese admin screen, a Japanese storefront for Japan and an English storefront for overseas. The same article describes a workaround of installing two copies of EC-CUBE, one Japanese and one English, but then the admin screen and inventory management are duplicated.

### Approach 2: Use a Multilingual Plugin

A multilingual plugin is an extension that lets the EC-CUBE storefront appear in other languages in addition to Japanese.

One publicly available example is an experimental open-source plugin on GitHub (LGPL-2.1 license). It leaves the admin screen and the Japanese storefront as they are, and adds English and Chinese storefronts at URLs such as /en/ and /cn/. Product names, descriptions and category names can be entered per language in the admin screen.

However, the plugin's own author explains that it can only switch the display for foreigners living in Japan and cannot yet be called cross-border ecommerce. According to public information it targets the 4.0 series and requires rewriting some of EC-CUBE's core files. Currency display switching, shipping settings and payments need separate work.

Commercial multilingual plugins are also sold in the official EC-CUBE store. Supported versions, languages and prices differ by plugin, so check each product page in the official store. Many multilingual plugins described in older articles are for EC-CUBE 3 and cannot be used with the current 4 series.

### Approach 3: Combine with External Services

Combining with external services means leaving EC-CUBE largely as it is and filling the gaps with outside services for translation, purchasing proxy and overseas shipping.

Examples include SaaS tools that translate the screens of an existing store, and purchasing-proxy services that buy products in Japan on behalf of overseas buyers and ship them abroad. Our explainer articles cover [multilingual ecommerce with WOVN.io](/en/ec-guide/cross-border/wovn-multilingual-ec/) and [how ZenLink works](/en/ec-guide/cross-border/what-is-zenlink/). Supported carts and versions differ by service, so check each provider's official page for whether it supports EC-CUBE 4.3.

With the purchasing-proxy type, products ship to a warehouse in Japan, so you do not need to arrange international shipping or overseas payment yourself. In exchange, you have to think separately about how the store looks to overseas buyers and how to attract them.

### Approach 4: Hire a Development Company

Hiring a development company lets you build multilingual, multi-currency, shipping and payment features to your own requirements, but it costs the most and takes the longest.

Because EC-CUBE's source code can be modified freely, you can build per-language product tables, shipping fee calculation by country, and integration with local payment services. When you request quotes, check the following.

- Target countries and languages (decide these before asking for quotes)
- Whether the admin screen can stay in Japanese
- How product names and prices will be held per language and currency
- International shipping fee calculation, and the countries supported by the payment service you will use
- Who handles maintenance after launch (version updates and vulnerability fixes)

## How Much Does Cross-Border Ecommerce with EC-CUBE Cost?

Even though the software is free, the cost of cross-border ecommerce with EC-CUBE varies widely with development, servers and maintenance.

The software is licensed under GPL-2.0, and the download version is free to use. You prepare the server, domain and security measures yourself. The official developer documentation also warns that EC-CUBE 4.0.6 and earlier contain a high-severity vulnerability and that you must update to 4.0.6-p1 or later.

Cost guidelines published by a development company are as follows (GXO Inc.'s 2026 article; these are one company's guidelines, not official prices).

| Scope | Cost guideline |
|---|---|
| Custom development on Magento or EC-CUBE with 5 languages and payment integration for major countries | 8 million to 12 million yen |
| The above plus warehouse system integration and automatic duty calculation | 12 million to 20 million yen |
| Adding multilingual features to an existing EC-CUBE store | Around 2 million to 6 million yen |

The same article adds that, depending on how the existing site is built, rebuilding from scratch can result in a lower total cost.

### Worked Example: Comparing Development Cost and a Percentage Fee

A fixed development cost and a fee that scales with sales behave differently. Here is a simple calculation from published figures.

- EC-CUBE: Taking the lower bound of 2 million yen from the table above for adding multilingual features to an existing site and spreading it evenly over three years (36 months) gives about 56,000 yen per month (excluding servers, maintenance and payment fees)
- Leap: The fee for cross-border ecommerce is 6% of sales (including credit card processing fees). With overseas sales of 500,000 yen a month, that is 30,000 yen a month (monthly plan fees are separate)

Both are only examples. As overseas sales grow, Leap's fee grows in proportion while EC-CUBE's development cost stays the same, so which is cheaper depends on your sales scale. Recalculate with your own sales forecast.

## Comparing EC-CUBE and Leap

EC-CUBE and Leap take different approaches: freely building it yourself versus handing it to AI through chat. The comparison below is based on official information as of December 2026.

| Item | EC-CUBE | Leap |
|---|---|---|
| Cost | Software is free (GPL-2.0). Servers, development and maintenance are extra | Monthly plan plus a 6% fee on cross-border sales (card processing fees included) |
| Payment fees | Depend on the payment service you contract with | Included in the 6% (credit cards: Visa and Mastercard. B2B stores also support bank transfer and invoice payment) |
| Multilingual | Built-in switch between Japanese and English. The admin screen switches too. Per-language product data requires development or plugins | 1 to 10 languages depending on the plan (unlimited on Enterprise). Localization suggestions with automatic fixes |
| Multi-currency | Only switches the displayed currency symbol and format. No exchange rate calculation | US dollars, euros and Japanese yen. Converted automatically at the previous day's exchange rate |
| Supported countries | Depends on development and payment contracts | 22 major countries. Selling countries are set per product |
| Marketing features | Not confirmed as a built-in feature in the official documentation | Automatic multilingual blog creation (SEO/AIO), multilingual email newsletters, CRM and access analytics |
| B2B support | Not confirmed as a built-in feature in the official documentation | Dedicated B2B cart (company-specific pricing and quote requests) |
| Customization | Source code can be modified, giving high flexibility | Mainly templates and AI chat editing. Fine-grained customization is more limited than EC-CUBE |
| Operations | Server, version updates and security handled by you or a development company | Cloud-based, so no server setup or updates |

### Which Should You Choose?

Consider the choice by your conditions.

- If you already run a domestic store on EC-CUBE, have a development company and maintenance arrangements, and want to build around core systems or unique operations, developing on top of EC-CUBE fits
- If you want to customize design and features in detail, EC-CUBE, whose source code you can modify, is a good fit. Shopify is another option if flexibility matters most
- If you have limited staff for development and operations, and want AI to handle everything from building a multilingual, multi-currency site to overseas marketing such as SEO and email newsletters, Leap, a cross-border ecommerce tool that lets AI handle marketing too, is a good fit. It works by chatting, and supports per-country product display and multiple currencies

## FAQ

**Q. Does EC-CUBE support multiple languages?**

A. Yes, but the built-in feature only switches the display between Japanese and English. According to the official documentation, you switch the display language with the environment variable ECCUBE_LOCALE, and currently Japanese or English can be used. Data registered in the database, such as product names, is not translated.

**Q. Can I build a Chinese-language store with EC-CUBE?**

A. Not with the default settings alone. The languages listed in the official documentation are Japanese and English. The mechanism lets you add translation files (messages.xxx.yaml) to show screen text in other languages, but translating product information and showing it per language requires plugins or development.

**Q. Can I keep the admin screen in Japanese and show only the storefront in English?**

A. Not with the built-in switch, because the storefront and admin screen change together. To show only the storefront in several languages, you need a multilingual plugin or modifications by a development company.

**Q. Does EC-CUBE convert prices automatically using exchange rates?**

A. No. According to the official documentation, the currency switch changes the currency symbol and format and does not calculate exchange rates. You set foreign-currency prices yourself, or handle them with plugins or development.

## Summary and Key Takeaway

The key point to grasp before starting cross-border ecommerce with EC-CUBE is that "multilingual support" and "cross-border support" are different things. The built-in language and currency switch changes the words on screen and the currency symbol. The substance of cross-border ecommerce, namely per-language product information, exchange rate calculation, shipping by country and overseas payments, is added through plugins or development.

When choosing an approach, first decide which countries you will sell what to. Once the countries and languages are set, the required features narrow down and quotes from development companies become easier to compare. Also, building a site does not guarantee that overseas visitors will come. Estimate the total cost and effort including how you will keep adding multilingual pages and articles.

Leap is a cross-border ecommerce tool that lets AI handle marketing too. Just chat with it to build a multilingual, multi-currency online store and run overseas marketing such as SEO and email newsletters.

## References

- [Multilingualization - EC-CUBE 4 Developer Documentation](https://doc4.ec-cube.net/i18n_multilingualization)
- [Currency - EC-CUBE 4 Developer Documentation](https://doc4.ec-cube.net/i18n_currency)
- [Time zone - EC-CUBE 4 Developer Documentation](https://doc4.ec-cube.net/i18n_timezone)
- [Latest version - EC-CUBE 4 Developer Documentation](https://doc4.ec-cube.net/quickstart/latest_version)
- [EC-CUBE 4 Developer Documentation (top page)](https://doc4.ec-cube.net/)
- [EC-CUBE/ec-cube - GitHub](https://github.com/EC-CUBE/ec-cube)
- [kztomita/eccube4-multilingual-plugin - GitHub](https://github.com/kztomita/eccube4-multilingual-plugin)
- [EC-CUBE4の多言語機能 (EC-CUBE 4 multilingual features) - Bit Hive](https://www.bit-hive.com/articles/20190412)
- [EC-CUBE4の多言語化プラグイン (EC-CUBE 4 multilingual plugin) - Bit Hive](https://www.bit-hive.com/articles/20220730)
- [EC-CUBE4 Ver.4.0.1 の多言語対応状況について (Multilingual status of EC-CUBE 4.0.1) - EC-CUBE Customization Blog](https://eccube.hatenablog.com/entry/ec-cube4_for_multilanguage)
- [多言語対応ECサイト開発の費用相場 (Cost guide for multilingual ecommerce development, 2026) - GXO](https://gxo.co.jp/column/multilingual-ec-site-development-cost-2026)
- [Pricing - Leap](https://www.leap.site/en/pricing/)
