---
layout: ec-guide-post.njk
title: What Is Google Favorites? Preferred Sources and Discover Follow Merge, and What It Means for Your Blog (December 2026)
description: Google's Favorites, announced on December 1, 2026, merges Preferred Sources in Search and Follow in Discover into one feature. Here is how it works, where it appears, how to add the button, and what it means for multilingual blogs, based on Google's official information.
thumbnail: https://images.unsplash.com/photo-1499750310107-5fef28a66643?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80
date: 2026-12-14
topic: ec-marketing
locale: en
tags:
  - ec-guide
  - Google
  - Favorites
  - Owned Media
  - AIO
  - Cross-Border Ecommerce
author: Leap Editorial Team
author_image: https://placehold.co/100x100/e2e8f0/94a3b8?text=Leap
author_bio: Expert team in ecommerce business
---

## Quick Overview: Favorites Lets Readers Choose the Sites They Want to See More Often

On December 1, 2026 (US time), Google announced "Favorites," a new feature that merges Preferred Sources in Search and Follow in Discover into one setting. When a reader favorites a site or creator, that choice applies in three places: Top Stories in Search, AI features in Search (AI Overviews and AI Mode), and Discover. Choices people already made as Preferred Sources or Discover follows convert to Favorites automatically.

There are three key points for businesses that run their own blog.

1. Readers add a site to their favorites themselves. A business cannot register its own site.
2. The effect is that your content becomes more likely to appear for the readers who favorited you. It does not raise your ranking for everyone.
3. Google provides the button and link that invite readers to add you. Using them is optional.

This article explains how Favorites works, how to set it up, and how to think about it for a multilingual blog aimed at overseas readers, based on Google's official information (as of December 14, 2026).

## What Is Google Favorites?

Favorites is a feature that lets readers choose the sites and creators they want to see more of, so that Google Search, its AI features, and Discover use that choice. Google's official blog describes it as combining "Preferred Sources in Search and Follows in Discover into one simple feature."

### What Was Merged

Before the change, Search and Discover had separate settings. Now a single setting is used in several places.

| Item | Before | After (Favorites) |
|---|---|---|
| Setting in Search | Preferred Sources | Merged into Favorites |
| Setting in Discover | Follow | Merged into Favorites |
| Where the setting is used | Only inside each feature | Top Stories, AI features in Search, and Discover |
| Existing settings | - | Converted to Favorites automatically |

Readers do not need to set anything up again. However, according to Search Engine Roundtable, a Google representative said on December 2 that the rollout was still in progress.

### The Numbers Google Shared

Google said that usage of Preferred Sources has grown more than 7x this year, and that people are 2x more likely to click through to the sites they selected. Both are figures from Google, and the baseline behind them has not been published.

## Where Favorites Appear

A Favorites setting is used in Top Stories, AI Mode and AI Overviews, and Discover. Google Search Central (Google's official documentation for Search) describes the display as follows.

- **Top Stories**: When a reader favorites your site, your content is more likely to appear in Top Stories, highlighted with a "Favorite" badge.
- **AI Mode and AI Overviews**: Your content is more likely to appear as a supporting link, also highlighted with a "Favorite" badge. This applies to readers who have selected your site as a favorite.
- **Discover**: According to Google's announcement, the favorites preference also applies in Discover.

Availability is also stated officially. In Top Stories, the feature is available in all languages where Google Search is available. In AI Mode and AI Overviews, favorites can appear in all languages and locales where those features are available.

### What "More Likely to Appear" Means

Search Central limits the effect to users who have favorited a site. It also says only "more likely to appear," not that the content will always appear. Danny Sullivan of Google describes Favorites in the official blog as a unified signal that tells Search systems that those who have favorited you want more of your content in the results.

In short, Favorites is not a feature that lifts your ranking among people who do not know you yet. It is a feature that makes it easier to meet again the readers who already liked you.

## Three Points Businesses Should Know

Keep these three points in mind when using Favorites.

### 1. It Works at the Domain or Subdomain Level

Only domain-level and subdomain-level sites can be favorites. In Google's example, `https://www.example.com/` and `https://code.example.com/` are eligible, but the subdirectory `https://www.example.com/blog` is not. If your blog lives at a path such as `example.com/blog/`, readers favorite the whole site, not the blog alone.

### 2. Showing in AI Features Requires a Search Console Setting

To appear as a favorite in AI Mode and AI Overviews, your site must be included in Search generative AI features. You can check this in Search Console under Settings, then Search generative AI. According to the Search Console Help, "include" is the default for all properties, and the control had been rolled out to all websites worldwide as of August 31, 2026. If you have deliberately chosen "exclude," your site cannot appear as a favorite in AI features.

### 3. Adding the Button Is Optional

The official documentation describes the button and link as examples of ways to build your audience, and says it is not required in order to appear as a favorite. Before adding one, Google advises entering your site in the search box of the favorites tool to check that it appears.

## How to Add the "Add to favorites" Button

Google describes three ways to invite readers to add your site.

| Method | Best for | Effort |
|---|---|---|
| Standard JavaScript (recommended) | Sites that can add a tag to their pages | Two lines of HTML |
| Advanced JavaScript | Sites that want to use their own design or buttons | Development work |
| Deeplink | Sites that cannot use JavaScript, for example because of CMS limits | A text link or an image link |

### Standard JavaScript (Recommended)

Adding the following two lines to your HTML shows a Google-styled button that is automatically translated into the reader's language. Readers add your site from the button and return to the same page.

1. Add the script that loads the library, preferably in the `<head>`.
2. Add the `<div>` for the button where you want it to appear.

```html
<script async src="https://news.google.com/swg/js/v1/publisher.js"></script>

<div google-favorites-btn></div>
```

You can adjust the look and language by adding attributes to the `div`.

- `data-theme`: `light` (default) or `dark`
- `data-lang`: the button language, as a language code (the default follows the browser's language setting)
- `data-label`: choose from `default` (Add to favorites), `source` (Add source to favorites), or `creator` (Add creator to favorites)

### Deeplink

If you cannot use JavaScript, a link in the following format takes readers to your site in Google's favorites tool.

```
https://www.google.com/preferences/favorites?q=your-domain
```

It can be a text link or an image link, and it can also be used in social posts, email newsletters, and promotions (official documentation).

### Update Any "Preferred Sources" Wording

If you use the older `google-add-preferred-source-btn` attribute, your button changes to "Add to favorites" automatically, with no code change. If you designed your own button image, or your deeplink text says "Preferred Sources," the official documentation asks you to change it to "Add to favorites."

## Thinking About Favorites for a Multilingual Blog

For a blog that wants to attract overseas readers, Favorites is worth considering both for how the site is structured and for how you build relationships with readers.

### Your Language Structure Changes the Unit of a Favorite

Multilingual sites are usually built in one of three ways: subdirectories (`example.com/en/`), subdomains (`en.example.com`), or country-specific domains (`example.co.uk`). Because Favorites works at the domain or subdomain level, a site that separates languages by subdirectory is favorited as one site by readers of every language. With subdomains or separate domains, the unit of a favorite is separate for each language.

### Button Language and Newsletters

The standard button is automatically translated to match the reader's browser language. To match the language of the page, you can specify a language code such as `data-lang="en"`. The deeplink also works in newsletters, so you can include it at the end of a multilingual newsletter for overseas buyers and customers.

### Measure with the New Search Console Metrics

On the same day, December 1, Google added clicks and click-through rate from AI Overviews and AI Mode to the generative AI report in Search Console. Query groups, which organize similar searches, and AI impression share, which shows how often AI responses linked to your site, are also being rolled out (query groups over the coming weeks). The official documentation referenced in this article does not describe a way to see how many readers have added your site to their favorites.

## Impact on Blogs and Owned Media, and What to Do Now

Favorites does not directly raise your blog's ranking. It does tend to benefit media that readers visit repeatedly.

### Five Things to Do Now

1. **Check that your site appears in the favorites tool**: Enter your domain in the tool's search box.
2. **Check your Search Console setting**: Confirm that Settings, then Search generative AI, is set to include.
3. **Place the button or link at the end of articles and in newsletters**: These are places aimed at readers who have just finished reading.
4. **Update old wording**: If a button or link you made yourself says "Preferred Sources," change it to "Add to favorites."
5. **Watch AI-feature clicks in Search Console**: See which articles turn AI responses into visits.

Google also announced that Search profiles, which show your site, social accounts, and videos together in Search, are now open worldwide to eligible publishers and creators.

### Articles Come First

Whether readers favorite your blog depends on whether they want to read it again. For overseas readers, the foundation is to publish articles continuously, in the language of the target country, answering that country's readers' questions.

Leap, a cross-border ecommerce tool that lets AI handle marketing too, lets you choose a language and target country, and AI then creates multilingual blog articles (SEO/AIO) through chat. Its access analytics also show your site's visits by country, so you can decide what to write while seeing which countries' readers are visiting.

![Leap's access analytics screen, which shows visits by country](https://res.cloudinary.com/duh6rnjba/image/upload/v1780396709/424a013d-81c9-412d-86ea-5dd63bb63738.png)

## FAQ

**Q. Do readers who already set Preferred Sources or Discover follows need to set them up again?**

A. No. According to Google, choices that people already made by following in Discover or selecting Preferred Sources in Search become Favorites automatically. Just after the announcement, the rollout was still in progress, so some displays may not yet match.

**Q. Will adding an "Add to favorites" button raise my search ranking?**

A. Google does not say it will. The official documentation says that when a reader favorites your site, your content is more likely to appear for that reader in Top Stories and as a supporting link in AI Mode and AI Overviews. It does not guarantee display.

**Q. My blog is at example.com/blog/. Is it eligible for favorites?**

A. Not on its own. Only domain-level and subdomain-level sites are eligible. A subdirectory such as example.com/blog is not, so readers favorite the whole example.com site.

**Q. Do I need to rewrite the code of my old "Preferred Sources" button?**

A. Not for the standard button (the `google-add-preferred-source-btn` attribute), which switches to the "Add to favorites" wording without any code change. If your own button image or deeplink text says "Preferred Sources," change it to "Add to favorites" manually.

## Summary and Key Takeaway

Favorites takes the reader's intent to see more of a site, which used to be split between Search and Discover, and makes it usable in Top Stories, AI features, and Discover. For businesses, the important point is that this is not a mechanism for raising rankings. It is a mechanism for bringing the relationship with readers into Google's screens.

As AI answers increase, the sources people meet in results widen from "someone Google chose" to "someone the reader chose." That is why delivering a blog worth favoriting, in the reader's own language and on a steady schedule, matters more than before. Adding the button is only the entrance.

Leap is a cross-border ecommerce tool that lets AI handle marketing too. Just chat with it to build a multilingual, multi-currency online store and run overseas marketing such as SEO and email newsletters.

## References

- [New Google Search updates for audience and AI insights - The Keyword (Google)](https://blog.google/products-and-platforms/products/search/discovery-updates-insights/)
- [Help your readers find your site through favorites in Google Search - Google Search Central](https://developers.google.com/search/docs/appearance/favorites)
- [How to be heard within the AI search conversation - Google Search Central Blog](https://developers.google.com/search/blog/2026/12/the-ai-search-conversation)
- [Optimizing your website for generative AI features on Google Search - Google Search Central](https://developers.google.com/search/docs/appearance/ai-features)
- [Search generative AI control - Search Console Help](https://support.google.com/webmasters/answer/16908024)
- [Google Favorites Combines Preferred Sources & Follow Features - Search Engine Roundtable](https://www.seroundtable.com/google-favorites-combines-preferred-sources-and-follow-42647.html)
