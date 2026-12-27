---
layout: blog-post.njk
title: "Complete Guide to the WOVN.io Admin Dashboard: What You Can Do After Logging In and How to Run It"
description: A full overview of what you can do in the WOVN.io admin dashboard. From logging in to adding and publishing translated pages, live editing, permission settings, and security features, this guide covers the practical operations needed to run a global website.
thumbnail: https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80
date: 2026-05-20
topic: marketing
locale: en
tags:
  - blog
  - multilingual website
  - SaaS
  - operations management
  - global expansion
  - localization
author: Leap Editorial Team
author_image: https://placehold.co/100x100/e2e8f0/94a3b8?text=Leap
author_bio: Expert team in global business expansion
---

## Quick Overview: What You Can Do in the WOVN.io Admin Dashboard

WOVN.io (pronounced "WOVN dot io") is a SaaS platform that can make an existing website multilingual in as little as five minutes. It has been adopted by more than 18,000 websites, and one in four listed companies in the JPX Prime 150 index uses it, so it is widely regarded as the de facto standard for website multilingualization.

People who search for "WOVN login" generally fall into two groups: existing customers who want to check day-to-day operations, and prospective customers who want a picture of the admin dashboard before signing up. To help both, this article systematically explains what the admin dashboard can do. It covers the structure of the dashboard after login, the flow for adding, editing, and publishing translated pages, practical features such as live editing, the glossary, and CSS customization, and security features such as permission settings and audit logs.

First, the overall structure: after logging in, you land on the "project selection screen." WOVN.io manages each domain as a unit called a "project," so even if you run several sites, you can manage them all from one account. Once you select a project, the left-hand menu bar shows "Overview," "Pages," "Translation List," "Glossary," "Setup Check," and "Settings." Everything needed to run a global site is gathered in this dashboard: reviewing and correcting translations, adding and publishing pages, detailed settings, and permission management for team members.

## Logging In to WOVN.io and the Basic Layout of the Dashboard

You log in to WOVN.io from the "Sign in" button on the official site (wovn.io) or from a login URL you have bookmarked. The login URL is https://wovn.io/ja/sign_in_form/. In addition to standard authentication with an email address and password, WOVN.io supports two-factor authentication using a mobile app such as Google Authenticator, restriction by the IP address of the access source, and single sign-on (SSO) compliant with SAML. Companies that prioritize security are advised to combine these.

After login, the first screen is the project selection screen, which lists the projects linked to your account. Click the target project to move to the admin dashboard dedicated to that domain.

The left-hand menu of the project dashboard contains the following items.

**Overview**: A dashboard where you can check the contents of your contract plan, usage such as the number of translated characters and published pages, and reference values for cost savings. Because it also shows reference values for the cost and time saved compared with in-house development, it helps executives and overseas-business managers understand ROI. A usage forecast feature lets you estimate how many translation characters will remain each month.

**Pages**: Lists every page under your domain. You can switch between a directory-structure view and a flat list view. Each page shows one of five statuses (Published, Unpublished, Processing, Created, Limit reached), so you can see at a glance which pages are published and which have not yet been processed.

**Translation List**: Lets you browse and search all the sentences (values) registered in the project. It offers filters such as keyword search, date-range filtering, and exact-match search, which is convenient when you want to check or fix a specific expression across the whole site.

**Glossary**: A feature in which you register proper nouns, brand names, and industry terms in advance so that machine translation applies consistent translations.

**Settings**: The section for project-wide detailed settings, such as domain management, permission settings for team members, and the target translation languages.

## The Basic Flow for Adding, Editing, and Publishing Translated Pages

The first thing you do after adopting WOVN.io is add the pages to be translated and apply translations. There are two ways to add pages: manual addition and automatic addition.

Manual addition means entering URLs directly in the "Pages" section of the dashboard to register them. It suits cases where you want to make only a few important pages multilingual first, or where URLs are generated dynamically.

Automatic addition uses the "automatic page addition" and "automatic content update" features. WOVN.io crawls your website, detects new pages automatically, and adds them to the dashboard. Simply updating your Japanese content makes it detect untranslated parts and apply translations, which is especially effective for sites with a large number of pages and media sites that update frequently.

The steps for applying a translation are as follows. First, click the URL of the target page to move to the translation management screen. Select the language you want to translate from the select box and click the "TRANSLATE ALL" button to run machine translation. After checking the result, click "Save & Publish" to publish it as is, or click "Save" to store it temporarily.

In addition to ordinary text translation, you can switch to the "Tags" tab to translate SEO-related tags such as the title tag and meta description. If you aim to attract traffic from overseas search engines, translating SEO tags is an essential task.

To take a published page offline temporarily, select the page in the page list and switch it to "Unpublished." You can also publish or unpublish multiple pages at once from the page list.

**Case study: KEL Corporation cut its operating workload to one-sixth**
KEL Corporation, a specialist manufacturer of industrial connectors, had one person updating its six-language website alongside other duties. By adopting WOVN.io's automatic content update feature, the company can now reflect new product information immediately and has reduced the operating workload of its six-language site to one-sixth. It also ended the situation in which staff at overseas subsidiaries created their own presentation materials to fill gaps, achieving centralized information and consistent quality at the same time.

## Making the Most of Live Editing, Translation Scope Settings, and the Glossary

Three features of the WOVN.io admin dashboard stand out for their practical value: live editing, translation scope (translation exclusion) settings, and the glossary.

Live editing lets you check and correct translated text on the spot while the actual web page is displayed. Unlike fixing text while looking only at text on the translation management screen, you can work while checking consistency with the design layout, which makes it easier to prevent layout breakage caused by changes in character count in a foreign language. It meets the needs of staff who want to verify both translation accuracy and design while looking at the real page.

Translation scope (translation exclusion) settings stop areas that display personal or confidential information, such as the confirmation screen of a contact form or the confirmation screen after entering member information, from being sent to WOVN servers. There are several ways to set this up: exclusion by directory or by page, and fine-grained specification per value using an HTML tag attribute (data-wovn-ignore). For companies that run EC sites or membership services handling personal information, this is an important item to configure first when adopting the service.

The glossary is one of the most effective features for raising machine translation quality. For example, it removes the risk that machine translation mistranslates your brand name when it should be rendered as "SANYO DENKI," by registering the term in advance. Proper nouns and technical terms registered in the glossary are applied automatically when machine translation runs, so consistent wording is maintained regardless of who the translator is. When you order professional translation, translators can also refer to the glossary, so wording stays unified both inside and outside the company. WOVN.io also provides industry glossaries for 30 industries and bilingual data for station and place names, so it handles industry-specific expressions as well.

## Polishing the Design with CSS Customization, Image Replacement, and Link Replacement

An unavoidable problem in multilingual work is layout breakage after translation. Because the character count differs greatly between Japanese and English or Chinese, text can overflow its frame and line breaks can change. WOVN.io provides several features in the admin dashboard to solve these problems.

The CSS customization feature lets you write CSS dedicated to a translated language directly in the dashboard. You can apply CSS only to specific translated languages such as English, Chinese, or Thai without affecting the CSS of the Japanese (source) language. For example, you can reduce the font size only on English pages or widen the line spacing only on Thai pages. A major advantage is that non-engineers can handle this entirely from the dashboard without asking an engineer.

The image replacement feature swaps the image displayed for each language. A typical use is to show a Japanese banner image reading "Big Special Price!" on the Japanese page and an English "SALE!" image on the English page. For companies that want to change their appeal or visuals by country or region, it offers a way to achieve fine-grained localization that swapping translated text alone cannot.

The link replacement feature changes the destination URL for each language. For example, you can send visitors from the Japanese page to a Japanese contact form and visitors from the English page to an English-language contact page. Combining these features lets you go beyond plain translation and achieve localization suited to local users.

## Security Features: Multi-Domain Management, Permission Settings, and Audit Logs

Companies expanding overseas should pay particular attention to security and operational governance. The WOVN.io admin dashboard includes features that meet these requirements.

Multi-domain management lets you manage multiple projects (domains) from one account. You can manage a production environment and a staging environment as separate projects, or run a corporate site and a product site as independent projects. It also supports bulk contracts for comprehensive operation, so even small and mid-sized companies with multiple sites can build an efficient management structure.

Permission settings (the user management feature) are configured from "Settings" > "Team" in the project dashboard. Users can be assigned one of three roles by permission level, and operations such as viewing, editing, and publishing translations can be restricted per member. For example, you can let the person in charge correct translations while allowing only administrators to publish. A growing number of companies give members at global locations some permissions so they can handle local corrections, while the Japanese headquarters approves publication.

The audit log lets you review the activity log of setting changes made in the dashboard. Because it records who changed what and when, it is an important feature for information security management in teams where several people operate the site.

Login history and IP address records can also be checked in the dashboard. For each user, you can view a certain number of past logins and the IP addresses they came from, so you can respond quickly if there is unauthorized login or suspicious access.

In addition, WOVN.io implements defenses against external attacks, including DDoS countermeasures, a WAF, a network firewall, and an IDS, and has obtained ISMS and Privacy Mark certification. With an enterprise-grade security setup in place, it is adopted with confidence by listed companies and financial institutions with strict security requirements.

**Case study: Asahi Kasei Corporation's multilingual site operations**
Asahi Kasei Corporation, a major diversified chemical manufacturer, ran three separate websites for its engineering plastics products, one per language, with manual translation. Because updating the Japanese site had to take priority, the amount of information and the update timing differed from language to language. After adopting WOVN.io to support five languages, unique users from overseas increased by 185%. The multilingual site is now used as an important marketing channel for raising product awareness overseas.

## FAQ

**Q. I don't know how to log in to WOVN.io. Where is the login URL?**

A. You log in from the "Sign in" page, which you can reach from the top page of the official site (https://wovn.io/ja/) or from the Help Center. The direct URL is https://wovn.io/ja/sign_in_form/. After you sign a contract, you receive an email with account issuance instructions, so log in with the email address in it and the password you set. If you forget your password, use the password reset function on the login screen. For stronger security, two-factor authentication with Google Authenticator and IP address restrictions can also be set from the dashboard. If you want SAML-based SSO, an additional optional setup is required, so please consult your customer success representative.

**Q. I corrected a translation in the admin dashboard, but it isn't being reflected. What should I do?**

A. Check whether you have completed the operation needed to apply the change. After correcting a translation on the translation management screen, the change is not published unless you click "Save & Publish." "Save" stores the translation data but does not reflect it on the actual web page. Also check whether the page's status in the dashboard's page list is "Published." If the status is "Processing," automatic translation is in progress, so we recommend waiting a little while and checking again. If it is still not resolved, contact WOVN.io support (weekdays 10:00 to 18:00).

**Q. I want to add several members to the dashboard. How do I set that up, and can I restrict publishing to specific members?**

A. Adding members and setting permissions is done from "Settings" > "Team" in the left menu of the project dashboard. Three roles are available by permission level, and operations such as viewing, editing, and publishing translations can be restricted per member. For example, each person in charge can correct translations while only administrators are allowed to publish. Many globally operating companies give members at overseas locations the permission to correct translations while the Japanese headquarters gives the final approval for publishing. Unless your contract states otherwise, multiple accounts can be issued, so you can configure them flexibly to suit your team size and workflow.

## Summary and Key Takeaway

This article explained what you can do in the WOVN.io admin dashboard along five pillars: login and the basic layout of the dashboard, the flow for adding, editing, and publishing translated pages, live editing, the glossary, and translation scope settings, CSS customization, image replacement, and link replacement, and multi-domain management, permission settings, and security features.

WOVN.io is chosen by many companies not simply because its translation features are excellent. It is valued for a combination of reasons: a no-code UI that non-engineers can operate, enterprise-grade security, and extensive Japanese-language support from adoption through operation. The fact that industry-leading companies such as Suntory, Asahi Kasei, Sanyo Denki, and KEL Corporation are getting results in actual operation also underpins its credibility.

On the other hand, many companies face this problem: even after making their site multilingual with WOVN.io, they have not prepared web pages optimized for local markets. Simply translating a Japanese site as it is rarely produces content that resonates with local users.

Leap is a cross-border ecommerce tool that lets AI handle marketing too. Just chat with it to build a multilingual, multi-currency online store and run overseas marketing such as SEO and email newsletters.

## References

* [WOVN.io Help Center, "From Preparation to Production Release"](https://support.wovn.io/hc/ja/articles/18464599164953)
* [WOVN.io Help Center, "Structure and Overview of the Admin Dashboard"](https://support.wovn.io/hc/ja/articles/360020245231)
* [WOVN.io Help Center, "How to Use the Translation List Screen"](https://support.wovn.io/hc/ja/articles/14393758767897)
* [WOVN.io FAQ](https://mx.wovn.io/resource/qa)
* [WOVN.io Product Features](https://mx.wovn.io/product/feature)
* [WOVN.io Case Study: KEL Corporation](https://mx.wovn.io/blog/0222)
* [WOVN.io Case Studies: Asahi Kasei Corporation](https://mx.wovn.io/casestudy)
* [WOVN.io Case Study: Suntory Holdings Limited](https://mx.wovn.io/casestudy/suntory)
* [WOVN.io Case Study: Sanyo Denki Co., Ltd. (press release)](https://prtimes.jp/main/html/rd/p/000000329.000010446.html)
