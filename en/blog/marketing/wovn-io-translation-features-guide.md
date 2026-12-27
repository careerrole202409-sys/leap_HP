---
layout: blog-post.njk
title: "WOVN.io Translation Features Explained: Machine Translation, Human Translation, DeepL, and Quality Control"
description: A structured look at the main translation features of the multilingual tool WOVN.io. Learn how its four translation engines differ and how the glossary, translation assets, AI quality checks, and live editor help you maximize translation quality.
thumbnail: https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80
date: 2026-05-18
topic: marketing
locale: en
tags:
  - blog
  - Translation
  - WOVN.io
  - Multilingual Websites
  - Web Development
  - DX
  - AI Translation
author: Leap Editorial Team
author_image: https://placehold.co/100x100/e2e8f0/94a3b8?text=Leap
author_bio: A team of overseas business experts
---

## Quick Overview: WOVN.io Translation at a Glance, from Engine Selection to Quality Assurance in One Place

WOVN.io's translation features go beyond the ease of "adding a single line to your HTML." The features that web managers and engineers who care about translation quality should know about include translation engine selection, the glossary, translation memory, the AI checker, and the live editor. This article organizes the six main features of WOVN.io translation. It covers how to choose among multiple machine translation engines (Google Translate, DeepL, Mirai Translate, and Microsoft Translator), when to use human or professional translation, how to set up a glossary to prevent mistranslated proper nouns, how translation assets are managed in one place, how generative AI checks quality automatically, and how the live editor prevents layout problems. Together, these steps show how to maximize translation quality.

## The Overall Design of WOVN.io Translation: A Hybrid of Machine Translation, Human Correction, and Quality Control

The hardest part of making a website multilingual is balancing speed and quality. Translating every page by hand raises quality but takes a great deal of time and money. Relying only on machine translation is fast, but mistranslations and unnatural phrasing remain and can damage a company's brand.

WOVN.io takes a "hybrid" approach instead of choosing one or the other. Machine translation covers every page quickly, the glossary protects proper nouns, the live editor lets staff check and correct the result, and AI then checks the quality. This multi-layered structure supports the quality of WOVN.io translation.

The translation flow can be divided into three stages. In the "translation" stage, multiple machine translation engines or human translators convert the source-language text into the target language. In the "correction and management" stage, the glossary and translation memory keep brand expressions consistent while staff correct text in the live editor, checking how it actually appears on screen. In the "quality assurance" stage, a checker powered by generative AI verifies the translation automatically. With this flow in mind, let's look at each feature in detail.

## Choosing and Combining Machine Translation Engines: Google, DeepL, Mirai Translate, and Microsoft

WOVN.io integrates with four machine translation engines: Google Translate, DeepL, Mirai Translate, and Microsoft Translator (Azure Cognitive Services). Each engine has its own strengths and suited uses, and choosing the right one for your purpose directly improves translation quality.

Google Translate supports the widest range of languages, including languages in Asia, Africa, and the Middle East. It is effective when broad language coverage matters most, although its accuracy on technical terms can fall behind other engines.

DeepL is a neural machine translation system that showed world-class accuracy in blind tests. Its strength is natural, context-aware translation that is not overly literal, and it delivers especially high quality in major Western languages and Japanese, such as English, German, and French. The integration between WOVN.io and DeepL makes editing and correcting after machine translation easier, and WOVN's own system allows DeepL to translate text even when it contains HTML tags. For languages and regions that DeepL does not serve, WOVN also automatically switches to another engine.

Mirai Translate is a domestic Japanese AI translation engine that specializes in Japanese-English, Japanese-Chinese, and Japanese-Korean translation. It has been adopted by Japanese government agencies such as the Ministry of Defense and the Ministry of Foreign Affairs, as well as by large companies, and is highly regarded for the accuracy of business and technical documents. It is a suitable choice when you deliver Japanese-origin business information to Asian markets.

Microsoft Translator is a translation engine provided through Microsoft Azure Cognitive Services. Like Google Translate, it covers a wide range of languages. It also fits well in corporate environments that already use many Microsoft services.

## Using Human and Professional Translation: When to Use Them Instead of Machine Translation

Some content is hard to handle with machine translation alone. Legally binding contracts, content with advanced medical or financial terminology, and taglines that need to convey a brand's cultural context can fall short of the accuracy required. WOVN.io provides several translation methods for these needs.

You can choose from four translation methods. 1. Machine translation is fast and low-cost, and suits frequently updated content and large numbers of pages. 2. Human translation is for cases where your own translators work through the WOVN.io admin screen. 3. Professional translation is a specialist translation service you can order with one click through WOVN.io, starting from 5 yen per character. Its quality is ensured as "web-specialized translation" that takes page layout and context into account. 4. WOVN Translation is WOVN's own translation service that considers each page's layout and context.

When TAM made a listed company's global site multilingual with WOVN.io, it reported using machine translation as the base and combining it with manual corrections from the WOVN admin screen for content where translation quality had to be guaranteed. Balancing quality assurance with reduced effort is a practical way to use WOVN.io translation.

## Glossary Registration: Preventing Mistranslation of Brand and Proper Names

Proper nouns are one area where machine translation struggles. Company names, product names, service names, and personal names can be interpreted by the engine as ordinary words and mistranslated. A well-known example is the Japanese "月〜金" (Monday to Friday) being translated as "Moon to Gold," and company names or product brand names can likewise be translated in unintended ways.

WOVN.io's "glossary" feature is a mechanism for preventing such mistranslations. By registering text you do not want translated, such as brand names and proper nouns, you protect it before the machine translation engine processes it. If you register expressions that must not be converted, such as company, product, and service names, their spelling stays consistent across all languages and pages.

The glossary does more than prevent mistranslation. By always translating the same technical term the same way, you keep translations consistent and produce more trustworthy multilingual content. Defining in advance how to translate corporate terms unique to Japanese, such as "監査役" (auditor) and "取締役" (director), is also an important practice for maintaining brand dignity. In TAM's case study as well, "setting up names of people, brands, and products so that they are not translated (using the translation extraction ignore setting)" was listed as the first step taken.

## Centralized Translation Memory (Translation Assets): How Accumulated Translations Become an Asset

In WOVN.io, content that has been translated once is stored and managed on WOVN's servers and CDN as a "translation asset (Translation Asset)." Thanks to this mechanism, when the same sentence reappears on other pages or after an update, past translation results can be reused. This is what is commonly called "translation memory."

Managing translation assets in one place brings three practical benefits. The first is cost reduction. You do not pay to translate the same sentence twice, so the larger your site, the greater the savings. The second is consistent quality. Text used repeatedly across the site, such as headers, footers, and shared banners, is reflected on every page once it has been translated and corrected. The third is faster response to updates. When the source-language content is updated, WOVN.io automatically detects untranslated parts and applies translations based on the translation assets, so omissions and delays are less likely.

On its official site, WOVN.io explains the use of translation assets this way: "Because multilingual content can be published at the same time as Japanese content, you can deliver information quickly." This automated operation is especially valuable when you run frequently updated media sites or news pages in multiple languages.

## Automated Quality Verification with the AI Checker: Generative AI Catches What Gets Overlooked

One feature that has drawn particular attention in WOVN.io's quality management is automated quality checking with generative AI. WOVN.io uses its own high-quality AI translation platform, "Maestro." After the various translation features finish processing, generative AI automatically checks the translation quality once more.

This double-check structure lets AI automatically detect contextual awkwardness that machine translation engines tend to miss, as well as inconsistent expressions that were not registered in the glossary. WOVN.io's official explanation states, "By performing high-quality translation with various features and then having generative AI check the quality again, high translation quality can be automated," and the design aims to maintain quality standards while greatly reducing staff effort.

In the past, quality control for multilingual sites required visually checking each language page one by one. With the AI checker, the flow becomes more efficient: "the system checks first, and a person makes the final decision." The value of this automated verification grows especially when you publish many languages at the same time.

## Live Editor: An Intuitive Way to Fix Translations While Viewing the Design

The live editor is one of the most convenient features for staff checking quality after translation. With ordinary translation management tools, translations are managed in a spreadsheet or list, so you need two steps: edit the translation, then open the actual page to check how it looks. The live editor combines these steps, letting you edit and check translations on the spot while viewing the actual site screen.

Here is how it works. When you launch the live editor, you see the site exactly as it normally appears and can click each text element to check and correct its translation. Many users say it is "intuitive to see where you are translating," and it is designed so that people who are not translation specialists can use it.

A particularly important use is checking for broken layouts. When Japanese is translated into English, German, French, and similar languages, the text gets longer. Button text can overflow and navigation menus can wrap onto a second line. With the live editor, you can check and fix layout problems at the same time as the translation, which prevents the problem of "publishing the translation and finding the design broken." TAM's case study also lists handling layout problems caused by the increased character count after translation as an important point in using WOVN.io.

## A Real-World Example of WOVN.io Translation: Rikkyo University's Multilingual Site

Rikkyo University is known as a case where WOVN.io was introduced to strengthen web information for inbound visitors and international students. A university website contains many pages that are updated daily, such as event information, admissions information, and faculty pages. Creating and managing pages by hand for each language had been a major burden. After introducing WOVN.io, updates to Japanese content began appearing on the multilingual pages at the same time, greatly reducing the translation workload.

This case at a university, a highly public institution, shows how easy WOVN.io translation is to manage and how accurate its automation is. Even for content that is updated every day, the combination of glossary, translation assets, and automatic detection can ensure quality, and this is one reason it is adopted on large sites.

## FAQ

**Q. I want to use DeepL with WOVN.io. Does it support all languages?**

A. DeepL is strong in major European languages as well as English, Japanese, Chinese, and Korean, but it does not support every language. In the integration between WOVN.io and DeepL, WOVN automatically switches to another translation engine for languages and regions that DeepL does not support. This means you can set DeepL as your preferred engine without leaving gaps in translation coverage for languages DeepL does not handle. Across all supported languages, 45 languages and 79 locales, the design lets you operate without worrying about which engine is used.

**Q. Are the terms I register in the glossary applied automatically to all languages and pages?**

A. Yes, settings registered in the WOVN.io glossary are applied to all pages in the target languages you set. Once registered, the glossary settings are applied automatically to newly added pages as well, so little management effort is needed afterward. However, pages that were already translated before the glossary was set may need to be retranslated or updated manually. Because setting up the glossary early raises overall translation quality afterward, we recommend designing it at an early stage of introducing WOVN.io.

**Q. Can I manage WOVN.io translation quality without engineers or translation specialists?**

A. Yes. WOVN.io explicitly states that non-engineers can manage translation, and the admin screen, live editor, and AI checker are all designed to be usable without translation or development expertise. The live editor lets you edit translations while viewing the actual site screen, so you can see intuitively which text you are correcting. Glossary registration can also be completed with simple list-style input. For the final judgment on translation quality, especially for legal or specialized content, however, combining it with a native-speaker check or expert review in the target language can secure a higher quality standard.

## Summary and Key Takeaway: WOVN.io Protects Quality with a Three-Layer Structure of Machine, Human, and AI

Looking at WOVN.io's translation features as a whole, their strength lies not in depending on a particular translation engine but in a multi-layered structure: a choice of multiple engines, glossary protection, translation memory as an accumulated asset, AI quality checks, and checking and correction in the live editor.

The ability to complete the entire translation flow in a single WOVN.io admin screen greatly reduces the operating effort for web managers and works as a mechanism that maintains the quality of multilingual content automatically, which suits companies that want both speed and quality.

Note that WOVN.io takes the approach of "translating an existing Japanese site." By contrast, Leap, a cross-border ecommerce tool that lets AI handle marketing too, takes the approach of localization: creating new pages for local users that match the local culture and appeal. Translation and localization serve different purposes. If you want to start by designing your overseas web marketing strategy, please take a look at the Leap service page as well.

Leap is a cross-border ecommerce tool that lets AI handle marketing too. Just chat with it to build a multilingual, multi-currency online store and run overseas marketing such as SEO and email newsletters.

## References

- [WOVN.io official: Features of WOVN](https://mx.wovn.io/product/feature)
- [WOVN.io official: Service list](https://mx.wovn.io/product/list)
- [WOVN.io official: Translation Asset](https://mx.wovn.io/product/list/translation-asset)
- [AIsmiley: WOVN begins integration with the AI translation engine "DeepL"](https://aismiley.co.jp/ai_news/wovn-deepl-alignment/)
- [PLAY DEVELOPERS BLOG: Looking into the multilingual translation service WOVN](https://developers.play.jp/entry/2024/04/12/172605)
- [LIG Inc.: How is the website multilingual service "WOVN.io" different from translation companies and other tools?](https://liginc.co.jp/601047)
- [IT Trend: What is WOVN.io? Pricing, features, and how to use it](https://it-trend.jp/website_translation_tool/13761)
- [Webtan: How to choose a multilingual tool](https://webtan.impress.co.jp/e/2023/07/13/45168)
- [TAM UX/UI note: Features and mechanism of WOVN.io, a tool that generates multilingual sites automatically](https://note.com/tamuxui/n/neae45b168310)
- [PR TIMES: WOVN begins integration with the AI translation engine "DeepL"](https://prtimes.jp/main/html/rd/p/000000185.000010446.html)
