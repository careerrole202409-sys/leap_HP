---
layout: blog-post.njk
title: "WOVN.io Implementation Methods Explained: Script, Library, and Proxy Compared"
description: A clear comparison of the three WOVN.io implementation methods (script, library, and proxy), how to choose the right one for your environment, and the finishing work needed after launch to keep translation quality high.
thumbnail: https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80
date: 2026-05-15
topic: marketing
locale: en
tags:
  - blog
  - Marketing
  - Multilingual Websites
  - SaaS
  - Overseas Expansion
  - Web Development
author: Leap Editorial Team
author_image: https://placehold.co/100x100/e2e8f0/94a3b8?text=Leap
author_bio: A team of overseas business experts
---

## Quick Overview: WOVN.io Has Three Implementation Methods, and You Choose by Goal and Server Environment

When you decide to make a website multilingual with WOVN.io, the first decision is which implementation method to use. WOVN.io offers three: the "script method," the "library method" (the WordPress version is called the plugin method), and the "proxy method." Each suits a different environment and goal, and each has clearly different strengths and weaknesses. Choosing the wrong one can force you to redo work later. This article lays out the three methods side by side, then walks through the finishing work after launch: translation exclusions, glossary registration, and checking the result in a test environment. It is written not only for engineers but also for in-house web managers and anyone leading overseas expansion.

## Before You Start: What to Confirm Before Choosing Among the Three Methods

Before introducing WOVN.io, organize three facts about your website.

First, your server environment and programming language. The library method works by installing a WOVN library on your server, so your site must use a supported language (PHP, Java, Ruby, C#, and so on). If you cannot install software on the server, or your site uses an unsupported language, you cannot use the library method.

Second, whether you need overseas SEO. If you want translated pages to be indexed by search engines, so that people searching in English or Chinese can find your multilingual pages, the script method cannot do this. You need the library method or the proxy method.

Third, which CMS you use. If your site runs on WordPress, there is a dedicated plugin method. Installing the WOVN plugin from the admin screen gives you the same SEO support as the library method with far less effort.

With these three points in hand, read the details of each method below.

## Script Method: The Fastest Setup, Just One Line of HTML

### How It Works

The script method makes your site multilingual by placing one line of JavaScript, provided by WOVN.io, inside the \<head\> tag of your site. The code looks like this:

`<script src="//j.wovn.io/1" data-wovnio="key=YOUR_TOKEN" async></script>`

When a user opens a page, the browser loads this script and requests translation data from the WOVN.io server. The server retrieves the text on the page, translates it, and the translated result appears in the browser according to the user's language setting. Because JavaScript performs the translation after the page loads, the original-language page may flash briefly before the translation appears.

### Advantages

The biggest advantage is how easy it is to set up. You only add one line of a tag to your HTML, so it takes almost no engineering time. Any site where you can insert a tag will work in most cases, regardless of CMS. The official WOVN.io blog describes it as taking about five minutes, which makes it the first choice when speed matters most.

### Disadvantages

The major drawback is that it does not support overseas SEO. With the script method, the URL is the same before and after translation, so search engines cannot recognize that translated pages exist. Because the translation runs dynamically in JavaScript, some crawlers may also fail to index the translated content correctly. It is not suited to the goal of having your site appear for people searching in English.

**When the script method fits:**
When you want to try multilingual support quickly, for sites that do not need search traffic such as intranets or member-only services, and when the goal is switching the display language for visitors, such as for inbound tourists.

## Library Method: Overseas SEO Support and High-Quality Translated Display

### How It Works

The library method installs a library that WOVN.io provides for each programming language on your web server. The supported languages are PHP, Java, Ruby, C#, and the WordPress plugin, five in total.

It works as follows. When a user opens a translated URL, the WOVN library on your server first retrieves the HTML of the corresponding page. It then sends that HTML to the WOVN.io server to obtain translation data, and returns the translated HTML to the user's browser. Unlike the script method, the translated page is processed on the server, so there is no flash of the original language.

You can choose among three URL formats for translated pages. The "path" format puts the language code in the path, such as https://example.com/en/page. The "subdomain" format uses a language-specific subdomain, such as https://en.example.com/page. The "query" format specifies the language with a parameter, such as https://example.com/page?wovn=en.

### How SEO Support Works

With the library method, hreflang and lang attributes are added to the HTML automatically. The hreflang attribute tells search engines that a page is, for example, the English version, so that engines such as Google can show the right language page in search results. As a result, people searching in English, Chinese, Korean, and other languages can land directly on the page in their language. When TAM adopted the WOVN.io library method (PHP, path format), it named the ability to get translated pages listed on search sites as a deciding factor.

### Disadvantages

The limitation of the library method is its dependence on the server environment. If your site uses a language or framework that the WOVN.io library does not support, you cannot use it at all. It also requires installation on the server, so the setup cost is higher than the script method.

**When the library method fits:**
Corporate sites, online stores, and product pages that need overseas SEO; sites built in supported languages such as PHP, Java, or Ruby; and cases where you care about the display quality of translations.

## Plugin Method (for WordPress): The Obvious Choice for CMS Users

If you run your site on WordPress, WOVN provides a dedicated WordPress plugin. The plugin method works like the library method, but you install it from the WordPress admin screen, so no direct installation on the server is needed.

The steps are simple. In the WordPress admin screen, search for "WOVN.io" under "Add Plugin," then install and activate it. In the plugin settings, enter the token issued in the WOVN admin screen and specify the languages to translate. The plugin method also adds hreflang attributes automatically, so overseas SEO is supported.

One caution: the WordPress plugin method can only translate "posts and pages managed in WordPress." To translate pages outside WordPress, such as special pages or content managed in another CMS, you need to use the library method with WOVN.php separately.

## Proxy Method: A Third Option That Supports SEO in Any Environment

### How It Works and Why It Exists

The proxy method is a relatively new method that Wovn Technologies released in April 2022. By placing "WOVN Proxy" in the path of the HTTP requests users send to your site, it makes the site multilingual without installing a library on your web server.

It was added for companies that want the library method but whose server environment does not support it. The script method does not support SEO and the library method depends on the environment, and the proxy method was developed as a third option to fill those gaps.

### Advantages and Disadvantages

The biggest advantage of the proxy method is that it delivers SEO-ready multilingual pages regardless of your server environment. Because nothing needs to be installed on the web server, even sites that cannot meet the library method's requirements can use it. It is also easy to reverse: you can return to the original state simply by removing the proxy setting.

On the downside, if the WOVN platform has an outage, it can affect how your site is displayed. Because traffic passes through the proxy, you also need to consider the effect on response speed.

**When the proxy method fits:**
When your server environment does not meet the library method's requirements, when you need SEO but cannot install anything directly on the server, and when easy recovery after launch is a priority.

## Essential Settings After Launch: Translation Exclusions, Glossary, and a Test Environment

Even after you choose a method and add it to your site, finishing work remains to secure quality.

### Translation Exclusion Settings

Text that must not be translated, such as brand names, personal names, product names, and company names, is set as a translation exclusion. When TAM introduced WOVN.io, it reported that the first thing it did was configure the system so that names of people and brands and product names would not be translated, using the translation-extraction ignore setting. If you skip this step, a company name can be turned into a meaningless string. You can set exclusions from the admin screen by specifying the target text or HTML class.

### Registering a Glossary

Registering translation patterns for frequently used technical terms, industry terms, and product names in the glossary improves machine translation accuracy. Expressions registered in the glossary are applied with priority before the machine translation engine processes the text, which helps keep translation quality consistent.

### Checking in a Test Environment

Before applying changes to production, it is important to check how the pages look in a staging environment using the live editor. Check in advance for places where the layout breaks because translated text is longer, text inside images that stays untranslated (which requires replacing the image), and dynamic content that is not translated. Fixing these before release prevents problems afterward.

## FAQ

**Q. I started with the script method but now want SEO support. Is switching difficult?**

A. Switching from the script method to the library method or the proxy method is possible, but it takes some effort. To move to the library method, you install the WOVN library for your programming language on the server and add URL routing settings. The proxy method does not require installing anything on the server, but you do need to configure communication through the proxy. If you think you may need SEO support in the future, it is better to choose the library method or the proxy method from the start.

**Q. Can I use WOVN.io with a CMS other than WordPress?**

A. Yes. WordPress has a dedicated plugin method, but for other CMSs the script method works on most sites. Any CMS that lets you insert a tag can use it, regardless of type. However, to use the SEO-ready library method, the CMS must run on PHP, Java, Ruby, or C#. The most reliable approach is to share your CMS's server environment with the WOVN team and ask which method suits it best.

**Q. How long does WOVN.io implementation take, and how much work is it?**

A. With the script method, the technical work takes only a few minutes because you add one line of a tag to your HTML. Including the finishing work, such as translation exclusions, glossary registration, and display checks, a typical corporate site needs several days to about one week. The library method adds server installation and configuration, so it can take two weeks to one month depending on the size and environment of the site. WOVN.io provides a dedicated contact person from implementation planning through release, and the company says many projects go live in roughly three months. It is important to design a realistic schedule that fits your in-house engineering resources and priorities.

## Summary and Key Takeaway

The three WOVN.io methods can be summed up as follows: the script method is the fastest but has no SEO support, the library method supports SEO but depends on your environment, and the proxy method supports SEO and works in any environment. WordPress users also have the efficient option of the plugin method.

Whichever method you choose, translation exclusions, glossary registration, and display checks after launch decide the quality of the result. WOVN.io supports this finishing work with its live editor, admin screen, and dedicated support, and it is designed so that implementation and operation can proceed even without in-house engineers.

Note that WOVN.io is a tool that adds translation to an existing site. Leap, a cross-border ecommerce tool that lets AI handle marketing too, takes a localization approach of creating new pages for the local market rather than translating, so the two approaches differ in direction. If you want to start from your overseas marketing goals and the appeal you design for each market, Leap may be worth a look.

Leap is a cross-border ecommerce tool that lets AI handle marketing too. Just chat with it to build a multilingual, multi-currency online store and run overseas marketing such as SEO and email newsletters.

## References

- [Researching the multilingual translation service WOVN - PLAY DEVELOPERS BLOG](https://developers.play.jp/entry/2024/04/12/172605)
- [Features and mechanism of WOVN.io, a tool that generates multilingual sites automatically - TAM UX/UI note](https://note.com/tamuxui/n/neae45b168310)
- [What is WOVN.io? Pricing, features, and how to use it - IT Trend](https://it-trend.jp/website_translation_tool/13761)
- [The basic mechanism of the website multilingual service "WOVN.io" - WOVN.io official blog](https://wovn.io/ja/blog/web%E3%82%B5%E3%82%A4%E3%83%88%E5%A4%9A%E8%A8%80%E8%AA%9E%E5%8C%96%E3%82%B5%E3%83%BC%E3%83%93%E3%82%B9%E3%80%8Cwovn-io%E3%80%8D%E3%81%AE%E5%9F%BA%E6%9C%AC%E7%9A%84%E3%81%AA%E4%BB%95%E7%B5%84%E3%81%BF/)
- [How the script method works - WOVN.io Help Center](https://support.wovn.io/hc/ja/articles/360038783252)
- [WordPress plugin method - WOVN.io Help Center](https://support.wovn.io/hc/ja/articles/360007899191)
- [WOVN releases new "Proxy method" feature - PR TIMES](https://prtimes.jp/main/html/rd/p/000000173.000010446.html)
- [Impressions of making a WordPress site multilingual with the SaaS WOVN - Qiita](https://qiita.com/XLndt70b/items/e866545e35abd6af15a4)
- [WOVN.io official site (Help Center)](https://support.wovn.io/hc/ja)
