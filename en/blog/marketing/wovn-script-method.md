---
layout: blog-post.njk
title: "WOVN Script Method Explained: How to Insert the Code into Your HTML, How It Works, and How It Differs from Other Methods"
description: "WOVN is a SaaS that adds multilingual translation to an existing website just by adding code. This guide covers the simplest option, the script method, from how it works to setup steps, insertion through GTM, and how it differs from the other methods."
thumbnail: https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80
date: 2026-05-22
topic: marketing
locale: en
tags:
  - blog
  - Multilingual Websites
  - Web Development
  - Overseas Expansion
  - SEO
author: Leap Editorial Team
author_image: https://placehold.co/100x100/e2e8f0/94a3b8?text=Leap
author_bio: A team of overseas business experts
---

## Quick Overview: The Big Picture of the WOVN Script Method

WOVN is a SaaS that adds multilingual translation to an existing website just by adding code. Its implementation methods fall into three types, and the easiest of them is the "script method."

The script method is simple. You paste a single line of code (a snippet) issued by WOVN into the `<head>` tag of your HTML, and the whole site becomes multilingual. No dedicated server setup and no back-end code changes are needed, so even an environment without engineers can get started in minutes.

However, while it is the "fastest and simplest" option, it has an important limitation. Because translation runs on the browser side (client side), search engines such as Google do not index the translated content correctly. In other words, it does not work as an overseas SEO measure, and you need to understand this before you adopt it.

This article covers how the WOVN script method works, how to get the code in the admin console, how to insert it through Google Tag Manager (GTM), and the criteria for choosing between it and the library and proxy methods. It aims to give web managers and engineers who are considering WOVN but cannot decide which method to choose concrete criteria for the decision.

## What Is WOVN? Basic Information About the Multilingual Service

WOVN is a website multilingualization SaaS provided by Wovn Technologies Inc. (headquartered in Minato-ku, Tokyo). Its strength is that minimal configuration changes to an existing site let you add translation into 79 languages, including English, Chinese (Simplified and Traditional), Korean, and Thai.

It supports multiple translation engines, including Google Translate, Microsoft Translator, DeepL, and Mirai Translator, so you can use them selectively by purpose and language pair. It also offers quality control features: you can manually correct translation results in the admin console and register a glossary that keeps the handling of proper nouns consistent.

For browsers, it covers all the major ones: Google Chrome, Firefox, Safari, and Edge (both Chromium-based and IE mode), as well as mobile browsers. Usage is managed through limits on the number of translated characters, the number of translated pages, and page views, and these limits vary by plan.

What sets WOVN apart from other translation tools is that it goes beyond pasting in machine translation. It also offers design customization of the language switcher widget, handling of layout breakage after translation, and implementation methods built for SEO (the library and proxy methods described below). In Japan it has a wide track record, from large enterprises to small and mid-sized companies, and its presence is growing as an option for companies considering overseas expansion.

## Understanding How the Script Method Works

### Where Does the Translation Happen?

The first thing to understand about WOVN's implementation methods is where the translation is executed. The script, library, and proxy methods are distinguished by this location.

In the script method, translation runs in the user's browser. When a user visits the site, the original Japanese page loads first. Then the WOVN script runs and requests the translated text from WOVN's servers (CDN). It replaces the text in the HTML with the translated text it receives, and the translated page is finally displayed in the browser.

The WOVN script handles this whole process automatically, so site operators do not need to call a translation API themselves or store translation results in a database.

### Collecting and Storing Translation Text

It also helps to know the flow the first time WOVN translates your site's text. The embedded script automatically extracts the text to translate from the HTML. When you run a translation into any language from the admin console, the result is stored on WOVN's servers and CDN. On later visits, the translation data stored on that CDN is called up.

Because of this design, the second and later visits to the same content are processed quickly. As an operational point, however, you need to translate and register new text every time the site's content is updated.

## How to Get the Script Code (Admin Console Steps)

### Getting the Code Snippet from the WOVN Admin Console

Setting up the script method takes two steps. First, log in to the WOVN admin console and get your project token (the code snippet). Second, embed that code in your site's HTML.

The specific steps for getting the project token in the admin console are as follows. After logging in to the WOVN admin console, open the "Project Settings" or "Installation" page. Copy the code snippet shown there. The snippet looks like this:

```html
<script src="https://wovn.global.ssl.fastly.net/widget/XXXXXXXX.js"></script>
```

The XXXXXXXX part is your own project token. This token identifies which WOVN project's translation data is used.

### How to Insert It into the Head Tag

Paste the snippet you obtained into the `<head>` tag of the HTML template shared by all pages of your site. It looks like this:

```html
<head>
  <meta charset="UTF-8">
  <title>Site title</title>
  <!-- WOVN script -->
  <script src="https://wovn.global.ssl.fastly.net/widget/XXXXXXXX.js"></script>
</head>
```

WOVN recommends placing it as early as possible inside `<head>` (before other scripts). This starts the WOVN script at the earliest stage of page loading and minimizes translation delay. In a WordPress environment, the usual approach is to enqueue the script into wp_head in functions.php. In a Next.js (App Router) environment, you add it as a Script component in the part of layout.tsx that corresponds to `<head>`.

As an implementation example with microCMS and Next.js, microCMS has published a case study on its own blog. It confirms that simply adding the WOVN script tag in app/layout.tsx makes the entire page multilingual, including content managed in the CMS. Because the amount of code change is kept to a minimum, the approach is valued for letting teams adopt it without greatly changing their existing development flow.

## How to Install It Through Google Tag Manager (GTM), and Points to Watch

### Steps for Inserting the Script with GTM

Delivering the WOVN script through Google Tag Manager (GTM) is also officially supported. In an environment that already uses GTM, you can add WOVN without editing the HTML directly, so it is an option that non-engineer web managers can handle easily.

The GTM setup steps are as follows. First, log in to GTM and open the target container. Choose "New" from the "Tags" menu and select "Custom HTML" as the tag type. Paste the WOVN code snippet as it is into the Custom HTML field and set the trigger to "All Pages." After setting it up, check the behavior in preview mode and publish if there are no problems.

### Points to Watch When Using GTM

There are a few points to watch when inserting the script through GTM. First, GTM is designed to load scripts asynchronously, so the WOVN script may run later than when it is written directly in the head tag. This makes the "flash of original content" (FOOC), in which the original language (Japanese) appears for a moment right after the page loads, more likely.

In addition, WOVN does not run until the GTM container itself has finished loading, so the delay in showing the translation can be more noticeable on slow connections. If user experience is a priority, inserting the code directly into the HTML head tag is recommended whenever possible. Insertion through GTM suits cases where your site management permissions do not let you edit the HTML directly, or where you want to manage it together with other marketing tags.

## Pros and Cons of the Script Method

### Pro: The Fastest and Simplest Setup

The biggest advantage of the script method is how easy it is to adopt. Adding one line to the HTML is enough, so you can make a site multilingual with almost no development effort.

The specific advantages are these. First, no server-side configuration change is needed, so you do not have to coordinate with infrastructure staff or system administrators. Second, regardless of the type of CMS or framework, it can in principle be used on any page that outputs HTML. It works not only on WordPress but also on sites built with Wix and various no-code tools. Third, checking and correcting translations in the admin console after setup is relatively simple, so operation is feasible even without a dedicated engineer.

In a case where the D2C group introduced WOVN to a WordPress site with the script method, the implementation itself reportedly took a few hours, and most of the time went to checking translations and adjusting the layout in the admin console. It is another example that confirms the low technical barrier.

### Con: It Does Not Support Overseas SEO

On the other hand, the script method has a limitation that is unavoidable because of how it is built. The biggest drawback is that it does not support overseas SEO.

Because the script method translates in the browser, the page has not yet been translated when a crawler such as Google's fetches the HTML. Crawlers see only the original Japanese content, and the translated English or Chinese content is not indexed by search engines.

This means the script method does not work for the purpose of "showing translated pages in search results to overseas users who search in English." If you want to gain search traffic from overseas users, you need to choose the library method or the proxy method described below.

Also, because the script runs after the page is displayed and then swaps in the translation, the visual problem (FOOC) of the original language (Japanese) appearing for a moment can also occur. To avoid giving visitors an odd impression, it is important to take this into account when choosing a method.

## How to Choose Between the Script, Library, and Proxy Methods

### Comparing the Features of the Three Methods

WOVN has three implementation methods: script, library, and proxy. You need to understand the characteristics of each before choosing.

As described above, the script method works just by adding one line to the HTML. It does not support SEO, but it can be introduced in the shortest time.

The library method incorporates a WOVN library (PHP, Java, Ruby, C#, a WordPress plugin, and so on) into your own web server. Because translation is done on the server side, the translated HTML is recognized by crawlers. SEO measures are possible through language-specific URLs (path, subdomain, or query format) and automatic addition of hreflang attributes. However, the supported programming languages and frameworks are limited, and the implementation effort is larger.

The proxy method was released in April 2022 and is a relatively new option. It achieves SEO-ready multilingualization without installing a library on your server. By changing DNS or reverse proxy settings to route traffic through WOVN's proxy server, the translated HTML is generated on WOVN's server and returned to the user. Its strength is low dependence on the server environment, which makes it usable even in languages and environments the library does not support. On the other hand, you should recognize the risk that you may be affected by a failure on the WOVN platform side.

### Which Method Should You Choose?

The selection criteria by purpose can be organized as follows.

First, for purposes that do not need SEO, such as internal systems, intranets, and translating the UI of a tool, the script method is the best fit. You can support multiple languages quickly while keeping development cost to a minimum.

Next, if you want to gain search traffic from overseas users or run global SEO measures, you need to choose the library method or the proxy method. A realistic way to decide is to use the library method if your server's languages and frameworks are supported, and to consider the proxy method if they are not.

There is also a phased strategy: roll out quickly for internal use now and strengthen overseas SEO later. In practice, some teams first adopt the script method and then move to the proxy or library method.

## Real-World Implementation Examples

### Script Method Setup with microCMS and Next.js

microCMS Inc., which provides the headless CMS microCMS, has published detailed steps on its own blog for introducing WOVN to a website built with Next.js (App Router).

Their example introduces the steps of creating a project in the WOVN admin console, getting the script (project token), and embedding it as a Script component in app/layout.tsx. They confirmed that translation is applied to the whole page, including content managed in the CMS, and that WOVN can be introduced without greatly changing the existing development flow. The behavior was also confirmed in an environment deployed on Vercel, so it is a case that shows the script method works in cloud hosting environments.

### D2C Inc.'s WordPress Case

The engineering team at D2C Inc. shares in a technical blog their experience introducing WOVN to a WordPress site they operate. They give as the reason for choosing the script method that it enables multilingualization in the shortest time while minimizing the impact on the server environment. They also share the process in which they investigated and organized the operation flow of each of WOVN's script, library, and proxy methods themselves, and judged the script method appropriate for their use (adding a translation feature to an admin tool that does not need SEO). It is a useful reference for choosing a method in practice.

### PLAY Inc.'s WOVN Research Report

The development team at PLAY Inc., which supports large video streaming services such as Hulu and TVer, has published a report analyzing WOVN in detail as part of selecting a multilingual translation service. Its technical comparison organizing the operation flow, advantages, and disadvantages of the three methods is a useful resource for engineers considering WOVN. In particular, it is valued for systematically organizing how WOVN works from the viewpoint of which layer (browser, server, or proxy) performs the translation.

## FAQ

**Q. I installed the script method, but no translation appears. What should I check?**

A. First, check the project token in the admin console and confirm that it matches the token in the code you embedded in the HTML. Next, check in the source code that the script is placed correctly inside the `<head>` tag of every page. On WordPress in particular, a caching plugin may be caching the HTML so that the script is not reflected, so clearing the cache can also help. Also check in the WOVN admin console that the target page is registered as a translation target and that the translation language is enabled.

**Q. Will a site using the script method appear in Google or Bing search results overseas?**

A. No, it will not. The script method is client-side rendering that translates by running JavaScript in the browser, so the HTML retrieved by search engine crawlers contains only the content before translation. To have translated pages appear in search results on overseas search engines, you need to switch to the library method or the proxy method. If gaining search traffic from overseas is important to you, we recommend choosing a method with this point in mind from the start.

**Q. I am using the script method now. Can I move to the proxy method later?**

A. Yes, you can. To move to the proxy method, first configure the proxy method in the WOVN admin console, then change your DNS settings or reverse proxy so that requests are forwarded to WOVN's proxy server. After that, remove the existing script tag from the HTML. Because the configuration changes for the proxy method are complex, we recommend proceeding with the help of WOVN's official support. The translation data itself is stored in the WOVN admin console, so there is no need to redo the translations.

## Summary and Key Takeaway: Making the Most of the WOVN Script Method, and the Next Step

The WOVN script method greatly lowers the technical hurdle of multilingualization with its overwhelming simplicity: "just add one line to the HTML." For internal tools, intranets, landing pages that do not depend on search traffic, and other uses that do not aim at search inflow, it can be called the fastest and lowest-cost multilingual solution available today.

For full-scale overseas expansion, however, the process of "being found by overseas users when they search in their local language" is important. The script method does not work for this, so as your business grows you will need to consider moving to the library or proxy method.

There is one more important point here. Tools that translate and multilingualize an existing site, WOVN included, take the approach of "translating an existing Japanese site." To get real results from overseas expansion, though, it is essential to have "localized pages" tailored to the local language, culture, and search needs.

If you want to go beyond translation and localize for your target countries, Leap, a cross-border ecommerce tool that lets AI handle marketing too, is another option. You could start multilingual support quickly with the WOVN script method and then step up to a full localization strategy as the next phase.

Leap is a cross-border ecommerce tool that lets AI handle marketing too. Just chat with it to build a multilingual, multi-currency online store and run overseas marketing such as SEO and email newsletters.

## References

- [Let's Easily Make Your Next.js Website Multilingual with WOVN.io (microCMS Blog, in Japanese)](https://blog.microcms.io/multiiingualization-wovn/)
- [My Impressions of Making a WordPress Site Multilingual with the WOVN SaaS (Qiita, in Japanese)](https://qiita.com/XLndt70b/items/e866545e35abd6af15a4)
- [Looking into the Multilingual Translation Service WOVN (PLAY DEVELOPERS BLOG, in Japanese)](https://developers.play.jp/entry/2024/04/12/172605)
- [WOVN Releases New "Proxy Method" Feature (PR TIMES, in Japanese)](https://prtimes.jp/main/html/rd/p/000000173.000010446.html)
- [WOVN.io Support Site (in Japanese)](https://support.wovn.io/hc/ja)
