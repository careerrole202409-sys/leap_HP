---
layout: hp-guide-post.njk
title: "Thai Website Guide: Fonts, PDPA, LINE and Local Culture"
description: "How to build a Thai-language website that works in Thailand: Thai script line spacing, lèse-majesté and PDPA compliance, LINE Official Account, color customs and mobile-first design."
thumbnail: https://cdn.jsdelivr.net/npm/flag-icons@7.2.3/flags/4x3/th.svg
date: 2026-06-09
topic: multilingual
topic_label: Multilingual
locale: en
tags: ['hp-guide']
author: Leap Editorial Team
author_image: https://placehold.co/100x100/e2e8f0/94a3b8?text=Leap
author_bio: Expert team for global business
---

## 0. Introduction

### Thai Script, Cultural Sensibilities and Mobile Use: Three Factors That Make Thai Sites Hard

Plenty of companies build a Thai-language website and find that it doesn't resonate with local users at all.

The reason lies in what is unique to Thailand: its **writing system, cultural sensibilities and mobile usage habits**. Thai has a script structure fundamentally different from Japanese or English, and mishandling fonts or line breaks causes serious problems: **broken characters, text that is hard to read, and a site that feels untrustworthy**.

This guide covers the technical, design and cultural points you need to get right to succeed in the Thai market.

---

## 1. Understand the Internet Environment and Local Rules

### 1-1. No Spaces, Tone Marks and Polite Speech: Three Things Specific to Thai

Thai uses its own alphabet, the Thai script (อักษรไทย), made up of 44 consonant letters, 15 vowel symbols and 4 tone marks. It works very differently from Japanese or Chinese, and it needs special care in a few areas.

- **No spaces between words:** Thai doesn't use word-separating spaces the way English does. Sentences run on continuously without spaces, so the web browser decides where to break lines automatically. With inappropriate CSS settings, text can be cut at unnatural places.
- **Vowels and tone marks above and below letters:** In Thai script, vowels and tone marks are stacked above and below the consonants. If the line height (line-height) is too narrow, these marks collide with the characters on neighboring lines and become unreadable.
- **Translation quality control:** Machine translation often gets the level of politeness and business expressions wrong. Thai has sentence-ending particles that change with the level of formality (for example, "ครับ / khrap" for male speakers and "ค่ะ / kha" for female speakers), so a native speaker must proofread an official site.

### 1-2. Computer Crime Act and Lèse-Majesté: What to Watch For

Thailand's internet environment isn't heavily restricted the way China's is, and Google, YouTube, Facebook and Instagram can all be used without problems. Content, however, needs care in light of the **Computer Crime Act** and the **lèse-majesté law (Lèse-majesté)**. Watch for the following.

**Prohibited content:**

- Content that criticizes or insults the Thai royal family (the King and royals), which is subject to legal sanctions
- Claims or statements that could provoke political division
- Content that promotes services legally restricted in Thailand (such as some forms of online gambling)

A Japanese company building an ordinary business website will rarely run into problems. When you write copy or create content linked to social media, though, we recommend having a native speaker review it to remove the risk.

### 1-3. PDPA Compliance: A Cookie Consent Banner and a Thai Privacy Policy Are Required

If you run a web service or online store in Thailand, you need to comply with the **Personal Data Protection Act (PDPA)**. The law came into full force in June 2022. It is similar to the EU's GDPR and sets strict rules on collecting, using and managing personal information.

Specifically, if you collect user information through a contact form or a newsletter sign-up form, you are required to display a **consent pop-up (cookie banner)** and a privacy policy.

**Solution:** Implement a cookie consent banner on your site and always prepare the privacy policy page in Thai. You also need a system that can handle the management and deletion of the data you collect.

---

## 2. Content and SEO That Earn Local Trust

### 2-1. Warmth and Reliability: Build Familiarity with a Friendly Tone

Thai users value warmth and reliability in a website. They prefer a **friendly, approachable tone** to a cold, rigid impression. Include the following elements to build trust.

- **Show your company information:** State your address, phone number and the name of a contact person to show that you are a real company. In Thailand, the reassurance of being able to reach someone directly matters.
- **Publish customer voices and track record:** Thai users place great weight on word of mouth and third-party evaluations. Put case studies and customer reviews in prominent places.
- **Qualifications, certifications and awards:** If you hold ISO certification or belong to an industry association, display it prominently to strengthen trust in your brand.

### 2-2. Google Holds Over 90% Share: Thai Keywords and LINE/Social Media SEO

In Thailand, Google holds almost the entire search engine market (over 90%), so a basic SEO strategy aimed at Google is fine. Some Thai-specific points need attention, though.

- **Thai keyword research:** Because Thai words have no spaces, the unit of a search query differs from English or Japanese. It is important to choose keywords that people actually search for, from a native Thai speaker's perspective.
- **Local SEO:** Thai users often run local searches from their smartphones (such as "restaurants near me"). Registering and optimizing a Google Business Profile is especially effective.
- **Traffic from social media:** A lot of traffic comes from Facebook and LINE, so a content strategy that links your social media pages with your website works well.

### 2-3. Using a CDN and a co.th Domain: Keep Pages Fast From Southeast Asia

A site aimed at Thailand can run without problems on a server in Japan. Optimizing display speed is still an important task.

Most access in Thailand comes over mobile connections (4G/5G), but connection speeds can be unstable in rural areas. We recommend using a **CDN (content delivery network)** and compressing images or converting them to WebP to improve access speed from Southeast Asia. For the domain, the global `.com` or `.co.th` (Thailand's country-code domain) builds trust.

---

## 3. Getting Thai Site Design and Fonts Right

### 3-1. Day-of-the-Week Colors and Their Cultural Meaning: Handling Yellow, Red, Black and Blue

Color carries special meaning in Thai culture. Thailand in particular has the custom of **day-of-the-week colors**, in which people wear the color matching the day they were born. It also helps to understand the cultural meaning of the following colors.

- **Yellow (Gold / Yellow):** The most important color, symbolizing the royal family, Buddhism and sacredness. It is also Monday's color and carries a positive image.
- **Red:** Sunday's color. It stands for vitality and passion, but depending on the context it can recall funerals, so avoid overusing it.
- **Black and dark navy (Black / Dark):** They strongly suggest mourning, and older people in particular may find them unlucky. It is safest to avoid heavy use on business sites.
- **Blue:** Friday's color, and also the symbol color of the late King Bhumibol. It is a color Thai people feel close to.

### 3-2. Thai Fonts: Sarabun or Noto Sans Thai, With line-height of 1.8 or More

Font selection is extremely important in Thai web design. If no suitable font is set, the page appears in the operating system's default font, which can look rough and leave the marks above and below letters cut off.

Thai also needs more line spacing than English or Japanese. Unless you set **line-height to 1.8 or more**, vowels and tone marks overlap the lines above and below and become illegible.

Recommended CSS font and line-height settings:
```
font-family: "Sarabun", "Noto Sans Thai", "Prompt", sans-serif;
line-height: 1.8;
```

Google Fonts offers Thai-supporting fonts such as "Sarabun", "Prompt" and "Kanit", and using them gives you attractive Thai text.

### 3-3. The Key Is Mobile-Only Design and Social-Media-Style Visuals

Internet use in Thailand is built on **smartphones (mobile first)**. As of 2024, mobile internet penetration in Thailand is very high, and many users browse, buy and make inquiries entirely on their phones.

As a design trend, simple, bright flat design is popular, along with a strong emphasis on **visual appeal**. Use high-quality banners and product images, and draw users in visually in the first view. Thai users are also used to social media interfaces, so a vertically scrolling layout and intuitive navigation suit them well.

---

## 4. Contact Options and Using Social Media

### 4-1. LINE Official Account and Facebook Messenger: Thailand's Two Main Contact Channels

Thai users overwhelmingly prefer **instant communication tools** to email. Design your contact channels to match the characteristics of the Thai market.

- **LINE (Official Account):** LINE is very widely used in Thailand (about 80% of smartphone users), so setting up a business "LINE Official Account" and displaying its QR code on your site is practically a must.
- **Facebook Messenger:** Facebook usage is also very high in Thailand, and handling inquiries through Messenger is a strong draw for users. Consider adding a chat plugin linked to your Facebook page.
- **Show your phone number:** Thai users also tend to prefer contacting companies by phone. Always put a phone number on your contact page.

### 4-2. Easy-to-Tap UI and Fast Loading: Meeting the Demands of a Mobile-Only Society

Thailand is a society that goes beyond "mobile first" to what could be called "mobile only". Most users have no PC and do all their information gathering, shopping and communication on a smartphone.

Responsive design is an absolute requirement, but users also expect **"buttons that are easy to tap", "a UI that works with scrolling alone" and "fast initial display"**. Always compress images and use the WebP format, so pages appear quickly even where mobile connections are unstable.

---

## How to Take a Thai Website International and Multilingual

To take a Thai website international and multilingual, give each language its own URL, connect the versions with hreflang, and adapt dates, line breaks and payments to Thailand (as of November 2026).

1. **Separate your URLs:** Google recommends a different URL for each language. The hreflang value is `th` for the Thai version and `ja` for the Japanese version. Use `x-default` for the page aimed at readers whose language you don't support.
2. **Consider an English version too:** Searches in Thailand are mostly in Thai, but English is also used in tourism and business. Don't place two languages side by side on one page.
3. **Choose a domain:** A country-code domain such as `.co.th` is tied to a specific country. If you plan to add more languages, a subdirectory such as `example.com/th/` is easier to manage.
4. **Align the calendar:** In CLDR (Unicode's locale data), Thailand's first-choice calendar is the Buddhist calendar. When we tested this in Node.js 24, `Intl.DateTimeFormat` showed the year 2026 as "2569" with `th-TH` and as the Gregorian year with `th-TH-u-ca-gregory`.
5. **Check line breaks:** Spaces in Thai separate phrases, and lines break at word boundaries. Check that product names aren't cut in the middle of a word.
6. **Check payments:** In Thailand, people use PromptPay (QR code transfers), TrueMoney (a digital wallet), cards and other methods. PromptPay on Stripe is for accounts in Thailand (limited availability for US accounts) and can't be used for cross-border payments.
7. **Compare marketplaces too:** Shopee and Lazada are the main online marketplaces in Thailand.

Leap, a cross-border ecommerce tool that lets AI handle marketing too, doesn't include Thailand among its main supported countries (22 countries). It is an option if you expand to other countries as well.

---

## FAQ

**Q. If I sell to Thailand from a Thai-language site, is import duty charged even on low-value parcels?**

A. Yes, low-value parcels are subject to duty too. Thailand abolished its low-value duty exemption for air and postal shipments on January 1, 2026, and duty now applies to all imports with a customs value of 1 baht or more. VAT is also charged, and some products, such as alcoholic beverages and electrical appliances, are also subject to excise tax (as of November 2026). Duty rates vary by product type, so check them before you sell and explain in Thai any costs the buyer will bear.

---

## 5. Summary and Key Takeaway

### Checklist for a Successful Thai Website

- Have you specified a font that displays Thai script correctly (such as Sarabun or Noto Sans Thai) and set line-height to 1.8 or more?
- Has a native speaker checked that content about the royal family, religion and politics doesn't violate Thailand's Computer Crime Act or lèse-majesté law?
- For PDPA compliance, have you set up a cookie consent banner and a Thai-language privacy policy page?
- Have you added a LINE Official Account QR code and Facebook Messenger as contact options?
- Is the site optimized for smartphones (responsive, easy-to-tap UI, fast loading)?

Handling all of this in-house takes specialized technical skills and knowledge.

Leap is a cross-border ecommerce tool that lets AI handle marketing too. Just chat with it to build a multilingual, multi-currency online store and run overseas marketing such as SEO and email newsletters.

## References

- [Localized versions of your pages - Google Search Central](https://developers.google.com/search/docs/specialty/international/localized-versions)
- [Managing multi-regional and multilingual sites - Google Search Central](https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites)
- [Thai Script Resources - W3C](https://www.w3.org/International/sealreq/thai/)
- [CSS3 and International Text - W3C](https://www.w3.org/International/articles/css3-text/)
- [Calendar preference data (CLDR) - Unicode](https://github.com/unicode-org/cldr-json/blob/main/cldr-json/cldr-core/supplemental/calendarPreferenceData.json)
- [PromptPay payments - Stripe Documentation](https://docs.stripe.com/payments/promptpay)
- [Simplified customs clearance for small consignments: Thailand - JETRO](https://www.jetro.go.jp/world/qa/04A-051025.html)
