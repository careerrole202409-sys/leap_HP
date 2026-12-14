---
layout: ec-guide-post.njk
title: "Search Console Now Shows AI Mode and AI Overviews Clicks: How to Read AI Impression Share and What It Means for Cross-Border Ecommerce Sites (December 2026)"
description: "On December 1, 2026, Google added clicks and CTR for AI Mode and AI Overviews to Search Console's generative AI report. Where to find it, what it can't show, how to read impression share, and what to check when numbers are missing, with country and page views for cross-border ecommerce."
thumbnail: https://images.unsplash.com/photo-1562577309-4932fdd64cd1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80
date: 2026-12-14
topic: ec-marketing
locale: en
tags:
  - ec-guide
  - Search Console
  - AI Overviews
  - AI Mode
  - AIO
  - cross-border ecommerce
author: Leap Editorial Team
author_image: https://placehold.co/100x100/e2e8f0/94a3b8?text=Leap
author_bio: A team of e-commerce business experts
---

## Quick Overview: How to See AI Mode and AI Overviews Clicks in Search Console

Search Console's generative AI performance report now shows clicks and click-through rate (CTR) from AI Overviews and AI Mode to your site. Google announced on December 1, 2026 that it added clicks and average CTR to a report that previously showed impressions only.

Four points matter for cross-border ecommerce site owners:

1. **Where to look**: under "Performance" in the left menu, open "Generative AI". You can break the data down by page, country, device and date
2. **What you can't see**: individual search queries and average position are not shown. Google's help page also describes no way to split AI Overviews from AI Mode
3. **How it is counted**: AI clicks are also part of the regular Web search type data, so adding them to your normal clicks double-counts them
4. **Topic-level view**: instead of queries, "query groups" (clusters of similar searches) and "impression share" are rolling out gradually, starting with a subset of properties

This article uses Google's official information to explain how to read the data, what to watch for, and how to use it on a cross-border ecommerce site (as of December 2026).

## What Changed in Search Console on December 1, 2026?

Google announced four updates on December 1, 2026. The biggest is that the generative AI reports now include clicks and average CTR. Google says that among sites that get daily impressions in AI features, 50% see a higher CTR from those features than from Search overall.

| Update | What it does | Availability |
|---|---|---|
| AI clicks and CTR | Added to the generative AI reports for Search (AI Overviews and AI Mode) and Discover | From December 1 |
| AI query groups and impression share | Groups the searches where your site appeared into topics of similar queries | Gradual, starting with a subset of properties worldwide |
| Generative AI reports for platform properties | Also available for verified YouTube, Instagram, TikTok and X accounts | From December 1 |
| Property groups | Combines website and platform property numbers into one overview | Gradual, starting with some users |

According to Search Console Help, the generative AI performance report itself was released to all properties worldwide on August 31, 2026.

## Where Do You Find AI Mode and AI Overviews Clicks?

You can find them under "Performance" in the left menu of Search Console by opening "Generative AI". The official name in the help page is "Generative AI performance report (Search)".

### How to open it and what you can see

1. In Search Console, select the property you want to check
2. In the left menu, open "Generative AI" under "Performance"
3. Toggle Total clicks, Total impressions and Average CTR above the chart
4. Use the tabs below the chart (Pages, Countries, Devices, Dates) to break the data down

| Item | Meaning |
|---|---|
| Clicks | The number of times users clicked through to your site from Google Search generative AI features |
| Impressions | The number of times a link to your site was shown to users in generative AI features |
| CTR | Clicks divided by impressions |
| Country | The country where the search was made |
| Search type | Web (text-based), and Web (multimodal, such as searches with Google Lens) |

The report covers AI Overviews and AI Mode. Data from Search Labs experiments and from Google services outside Search, such as the Gemini app, is not included.

### How the numbers are counted

- **The chart is counted per property**: if two links to your site appear in the same AI response, the chart counts one impression. The Pages table is counted per page, so totals may not match
- **The latest data is provisional**: it can change within hours
- **Dates are in Pacific Time**: they can be a day off from your local date, so weekly or monthly views are easier to read
- **Exports turn "~" and "-" into 0**: values shown that way on screen become "0" in the downloaded data

## What Search Console Doesn't Show

The generative AI report does not show individual queries, average position or the content of the AI answer. Google explains that AI searches tend to be long, conversational and unique, and that it can't expose individual queries while meeting its strict privacy standards.

- Individual queries: query groups are provided instead
- Average position: Google's announcement says it is not included
- AI Overviews vs. AI Mode: the help page describes no way to view them separately
- Traffic from other AI tools such as ChatGPT or Perplexity: not covered, so check referral sources in your own analytics
- Mentions without a link: impressions are defined as the number of times a link to your site was shown, so you can't tell whether an AI answer mentioned your brand

## How It Differs from the Regular Performance Report: Don't Add Them Together

The generative AI numbers are part of the Web search type data in the regular Performance report. The help page says the generative AI performance report includes data from the Web search type of the Search results performance report. Do not add AI clicks to your regular clicks to get a total.

### Worked example: finding your "AI share"

The numbers below are hypothetical, to show the steps. Open both reports for the same period and search type (Web, text-based), note the totals and divide.

| Item | Regular search (Web) | Generative AI | AI share |
|---|---|---|---|
| Impressions | 20,000 | 4,000 | 4,000 ÷ 20,000 = 20% |
| Clicks | 500 | 60 | 60 ÷ 500 = 12% |
| CTR | 500 ÷ 20,000 = 2.5% | 60 ÷ 4,000 = 1.5% | 1.5 ÷ 2.5 = 0.6x |

In this example, total clicks are 500 (not 560). Of those, 60 clicks, or 12%, came from AI features.

## Is the AI Click-Through Rate Lower? Google's Statement and Published Reports

Whether AI click-through is higher or lower than regular search depends on the site. Google's "50% of sites see a higher CTR" is a count of sites. Meanwhile, results published by several companies often show a lower AI CTR on sites with large impression volumes.

| Source | Sample and period | What they reported |
|---|---|---|
| Pivote | 15 sites, Nov 2 to 29, 2026 | AI features averaged a 1.59% CTR vs. 2.80% for search overall (about 0.6x). AI features were higher on only 1 site |
| Gladcube | 4 of its own sites, Nov 12 to Dec 1, 2026 | AI search CTR was 0.7 to 1.5 times overall CTR. About 8 to 22% of clicks came from AI search |
| StudioHawk | Median of 30 sites, Aug 30 to Nov 29, 2026 | AI CTR of 1.7%. AI's share of Google clicks was 8.1% for ecommerce sites |

StudioHawk also reported an AI CTR of about 2% for product, category and location pages, versus about 1% for blog posts. The reading is that an answer can often sum up a blog post in full, while a product page is something the answer can only point to. All of these are samples of a small number of sites, so the starting point is your own report, not someone else's average.

## How to Read AI Clicks on a Cross-Border Ecommerce Site

On a cross-border ecommerce site, two views, country and page, show where AI-driven visits come from.

### By country

The Countries tab groups data by the country where the search was made. Lining up impressions, clicks and CTR for each target market shows how markets differ. These numbers are also hypothetical, to show how to read them.

| Country | Impressions | Clicks | CTR |
|---|---|---|---|
| United States | 3,000 | 45 | 1.5% |
| United Kingdom | 800 | 8 | 1.0% |
| Germany | 200 | 5 | 2.5% |

Germany's CTR looks highest, but it rests on 5 clicks, so one click moves the rate a lot. For countries with few impressions, a longer period such as a month is easier to read.

### By page

The Pages tab shows the numbers for each URL that AI features linked to. On a multilingual site, comparing language-specific URLs shows which language version is being shown and clicked in AI features.

1. Check the pages with the most clicks and see whether product, category or blog pages dominate
2. For pages with many impressions but few clicks, add what an AI answer can't convey on its own, such as price conditions, shipping costs, size charts or your own data
3. Match the same pages against the regular Performance report and work out what share of clicks came from AI

### Record it monthly under the same conditions

You can export the report with the export button. Saving a page-level table once a month, with the same period and search type, lets you compare before and after a rewrite. Since December 9, the Search Analytics API can also return clicks, impressions and CTR when you set `scope` to `generativeAi`. Historical data goes back to May 18, 2026.

## How to Read Impression Share (AI Share)

Impression share is the percentage of AI responses for a query group that included at least one link to your site.

- It appears in the Search Console Insights report, in the "Queries leading to your site" section, as a new "Generative AI features" card
- Similar searches are grouped into top, trending up and trending down query groups, each with impressions and impression share
- Share is shown as one of five ranges, from 0-20% to 80-100%, for query groups with more than 100 impressions
- It is rolling out gradually, starting with a subset of properties worldwide, so it may not be on your screen yet

Google's guide suggests using trending-up groups as ideas for what to create next, and reviewing your content if your share is low for topics central to your business.

## What to Check When Numbers Are Missing

1. **The report doesn't appear**: according to the help page, this usually happens when the property doesn't get enough impressions in generative AI features
2. **Inclusion setting**: check that "Settings" > "Search generative AI" is set to include your site's links and content. If you choose to exclude it, there will be no impressions or traffic from these features
3. **Index and display requirements**: Google says that to appear in generative AI features, a page must be indexed, eligible to show with a snippet, and meet Search technical requirements
4. **No query groups yet**: because of the gradual rollout, you may see the click report before the card appears
5. **November 9 to 11, 2026**: Google's data anomalies page says a logging error caused lower impressions in the generative AI report for these dates. Including them can make CTR look higher than it really was

## What Google Recommends for AI Search

Google's official guide says that standard SEO still applies to generative AI features. The core advice is to create unique, valuable content and keep important information accurate and up to date. It states that llms.txt files or other special markup, splitting content into chunks and rewriting content for AI systems are not needed to appear in Google Search.

## Seeing Overseas Traffic on Your Site with Leap

Leap, a cross-border ecommerce tool that lets AI handle marketing too, has an access analytics feature that shows access counts by country, which can be used for country-by-country test marketing.

![Leap's access analytics screen](https://res.cloudinary.com/duh6rnjba/image/upload/v1780396709/424a013d-81c9-412d-86ea-5dd63bb63738.png)

## FAQ

**Q. Can I see AI Overviews and AI Mode clicks in Search Console outside the US?**

A. Yes. Google announced that from December 1, 2026, sites globally can see clicks and CTR from Search AI features, including AI Overviews and AI Mode, alongside impressions.

**Q. Can I view AI Overviews and AI Mode clicks separately?**

A. No. The help page describes no way to split them, so you read the combined figure.

**Q. Can I add the generative AI clicks to my regular search clicks?**

A. No. The generative AI report includes data from the Web search type of the regular Performance report, so adding them double-counts.

**Q. Can I see which queries triggered my site in AI Mode?**

A. No. For privacy reasons Google doesn't show individual queries. It provides query groups and impression share instead, gradually, starting with a subset of properties.

**Q. Is the AI click-through rate lower than regular search?**

A. It depends on the site. Google says 50% of sites with daily AI impressions see a higher CTR from AI features, while one 15-site analysis found the average was about 0.6 times overall CTR. Compare in your own report, using the same period and search type.

## Summary and Key Takeaway

Search Console's generative AI report now shows clicks and CTR from AI Mode and AI Overviews. You can move from a feeling that "we seem to appear in AI answers" to numbers on how often you were shown and clicked.

What stands out is that how you read the numbers matters. AI clicks are a subset of regular Web search, so they must not be added. The report covers only Google Search AI features, not individual keywords or other AI tools. On a cross-border ecommerce site, splitting by country and by language-specific page shows which markets generate AI-driven visits.

This month, open both reports for the same period, then export and record the AI share and page-level clicks once.

Leap is a cross-border ecommerce tool that lets AI handle marketing too. Just chat with it to build a multilingual, multi-currency online store and run overseas marketing such as SEO and email newsletters.

## References

- [Deeper insights into your Search generative AI and property group performance in Search Console - Google Search Central Blog](https://developers.google.com/search/blog/2026/12/search-generative-ai-insights)
- [Generative AI performance data and platform properties in the Search Console API - Google Search Central Blog](https://developers.google.com/search/blog/2026/12/search-console-api-ai-platforms)
- [Build your audience and measure performance with new Search updates - Google The Keyword](https://blog.google/products-and-platforms/products/search/discovery-updates-insights/)
- [Generative AI performance report (Search) - Search Console Help](https://support.google.com/webmasters/answer/16984139?hl=en)
- [Search generative AI settings - Search Console Help](https://support.google.com/webmasters/answer/16908024?hl=en)
- [Data anomalies in Search Console - Search Console Help](https://support.google.com/webmasters/answer/6211453?hl=en)
- [Optimizing your website for generative AI features on Google Search - Google Search Central](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)
- [Search Console generative AI report clicks: 15 sites of real data - Pivote](https://pivo-te.co.jp/article/1062)
- [Search Console AI click-through rate: a test on four of our own sites - INSIGHT CUBE (Gladcube)](https://www.glad-cube.com/insightcube/archives/4325)
- [AI Overview and AI Mode clicks are now in Search Console - StudioHawk](https://studiohawk.com.au/blog/google-search-console-ai-click-data)
