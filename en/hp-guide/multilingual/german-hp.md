---
layout: hp-guide-post.njk
title: "How to Build a German Website: Impressum, GDPR and SEO Complete Guide"
description: "A thorough guide to winning in Germany, the EU's largest economy: the Impressum requirement, GDPR, SEO specific to German, and the key design points to get right."
thumbnail: https://cdn.jsdelivr.net/npm/flag-icons@7.2.3/flags/4x3/de.svg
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

### Why Missing Legal Requirements Cost You Trust in the German Market

"We built a German website, but no inquiries come in from Germany." "German companies that visited our site came away distrustful." These cases have a clear cause.

Germany is the largest economy in the EU, and its rules on personal data protection and consumer protection are among the strictest in the world. A site that simply lacks a legally required page can be judged **"an untrustworthy company," and business is often declined as a result**.

This guide explains the legal, technical, design and cultural points that matter most for succeeding in the German-language market, with concrete details.

---

## 1. Understand the Online Environment and Local Rules

### 1-1. Choosing Your Spelling: German Differences Across the DACH Region

German is an official language mainly in **Germany, Austria and German-speaking Switzerland (the so-called DACH region)**. Even within the same language, vocabulary, expressions and spelling differ by region.

- **Standard German (Hochdeutsch):** The standard language used in Germany itself. This is the default for business documents and websites.
- **Austrian German:** It has many distinct vocabulary items. For example, "January" is "Januar" in Germany but "Jänner" in Austria.
- **Swiss German:** The written language is close to that of Germany, but it does not use "ß" (Eszett) and writes "ss" instead (for example, "Straße" becomes "Strasse").

**Note:** German has special characters such as the umlauts (ä, ö, ü) and the Eszett (ß). Substituting "ae, oe, ue, ss" for them is an old convention, and today's web can display them correctly with UTF-8 encoding. Be sure to check that your HTML includes `<meta charset="UTF-8">`.

### 1-2. Legal Disclosure: The Obligation to Provide an Impressum (Operator Information)

When you publish a website in Germany for commercial purposes, the law (Section 5 of the German Digital Services Act, DDG; as of November 2026) requires an operator information page called the **"Impressum."** Japanese companies that publish a site for Germany must meet this requirement as well.

What not to do

- Leave out the Impressum page (in Germany, it must be reachable with one click from every page)
- Omit contact details, including the company name, the name of the representative, an address and an email address (these are mandatory; as of November 2026)
- Write it in Japanese only (the Impressum is expected in the same language as the site, that is, German)

The Impressum must include the following: the company's official name, the name of its representative and its address (down to the street number), contact details including an email address, and, for a corporation, the registration number and the supervisory authority where applicable. A Japanese company can use its Japanese address and contact details, but the text should in principle be in German.

### 1-3. Laws and Licensing: GDPR, TDDDG and Strict Cookie Handling

Under the GDPR (General Data Protection Regulation) and Germany's own TDDDG (Telecommunications Digital Services Data Protection Act), Germany handles **cookie consent** more strictly than almost any other country.

Non-essential cookies (including tracking cookies such as Google Analytics) are **prohibited from being set before the user actively consents (opt-in)**. Methods such as "continuing to browse counts as consent" or "pre-checked checkboxes" are invalid.

**What to do:** Introduce a cookie consent management tool that supports the GDPR and TDDDG, such as Cookiebot, Usercentrics or Borlabs Cookie. The banner must offer a "Reject all" button with the same visibility as the "Accept all" button. Violations can bring fines of up to 300,000 euros under the TDDDG and, in some cases, up to 20 million euros under the GDPR.

---

## 2. Content and SEO That Earn Local Recognition

### 2-1. Localized Content: Expertise and Credibility Are the Core of Evaluation

German business users strongly expect Kompetenz (expertise) and Seriosität (credibility) from a website. Content based on concrete facts, figures and qualifications is valued over emotional appeals.

- **Detailed technical specifications:** Avoid vague wording and state the specifications of products and services with numbers and standard names.
- **Visible certifications and qualifications:** Display certifications you hold, such as ISO certification, the CE mark and compliance with DIN standards, in a prominent place. German companies value them.
- **Track record and case studies:** Showing objective results with numbers and company names, such as "adopted by Company X" or "X installations," leads directly to trust.

### 2-2. Search Engine Optimization (SEO): Handling German Compound Words

Google holds an overwhelming share of about 90% of search in German-speaking countries too, but German calls for its own SEO approach.

- **Handle compound words (Komposita):** German commonly joins several words into one (for example, "Qualitätsmanagementsystem" means "quality management system"). If you split words the way you would in Japanese, your pages will not match what people search for. Research in advance the keywords that native speakers actually search for.
- **Set hreflang tags:** If you roll out separate pages for Germany (de-DE; as of November 2026), Austria (de-AT) and Switzerland (de-CH), set hreflang tags correctly so Google recognizes the right page for each.
- **Favor long, detailed content:** German users tend to like comparison articles and detailed explanations. Substantial, expert content has an SEO advantage over short pages with thin content.

### 2-3. Long Words and Domains: Designing Button Widths and Choosing a .de Domain

German tends to have **longer words** than other languages, which directly affects how it works with web design.

For example, the English "Contact Us" (10 characters) becomes "Kontaktieren Sie uns" (20 characters) in German. Design the widths of navigation menus, buttons and text boxes with a generous layout that allows for German character counts. In CSS, do not rely on `overflow: hidden` alone; consider using the `word-break` and `hyphens: auto` properties.

As for domains, getting a `.de` (Germany's country-code domain) is advantageous for both SEO and credibility, but `.com` is also fine. The `.de` domain is managed by DENIC (Germany's domain registry) and is available to individuals as well.

---

## 3. The Right Design and Fonts for a German Website

### 3-1. Color Impressions and Cultural Meaning: Getting Colors Right in Germany

German web design favors a style that values functional beauty, clarity and information density. Understand the cultural meaning of colors as well.

- **Blue:** A color that symbolizes trust, stability and expertise, and the one used most on business sites. Leading German companies such as BMW and Bosch also use blue-based brand colors.
- **Black and white:** Gives a minimal, high-quality impression. This combination is common on brand sites for luxury products and precision equipment.
- **Green:** In Germany, where awareness of "Nachhaltigkeit" (sustainability) is high, green is favored by brands in the environment, eco and organic farming fields. It works well when you want to convey care for the environment.
- **Red:** Effective for drawing attention, as with sales and warnings, but it does not carry the positive meaning it has in Japan or China. Avoid overusing it.

### 3-2. Recommended Fonts and Text Sizes: Special Characters and the Google Fonts Problem

When choosing a web font, pick one that displays German's special characters (ä, ö, ü, ß) correctly. Most modern web fonts support them, but **custom fonts you make yourself and older font files can produce garbled characters.**

An example of a reliable font specification for a German website:

```
font-family: "Arial", "Helvetica Neue", "Roboto", sans-serif;
```

Google Fonts also **needs care** from a GDPR perspective. When Google Fonts is loaded directly from Google's servers, the user's IP address is sent to Google, and there is a court ruling in Germany that treated this as a privacy violation (the 2022 Munich Regional Court decision). As a countermeasure, we recommend downloading the Google Fonts files to your own server and delivering them from there (self-hosting), or using an equivalent system font.

### 3-3. Layout and Information Density: The Information-Focused German Style

German web users prefer **layouts with a lot of well-organized information.** The quality and completeness of content tend to be valued over design.

A text-based structure that lets people read the information thoroughly is the basic approach, rather than a design that puts visual impact first. Mobile use is also high in Germany (smartphone penetration of about 85% as of 2024), so responsive design is essential. Page speed greatly affects SEO and bounce rate, so optimize images and cut unnecessary scripts. In practice, it is also important to add `overflow-wrap: break-word` to your CSS so that long German words do not overflow on mobile screens without wrapping.

---

## 4. Using Contact Options and Social Media

### 4-1. Contact Channels That Lead to Conversions: Email, Phone and Xing

German business users tend to **prefer email forms and phone calls** as ways to get in touch. Messaging apps such as LINE and WeChat are not widespread, and business communication is mainly by email.

- **Email form:** Essential. Place a link to a GDPR-compliant privacy policy (Datenschutzerklärung) near the form to explain how the personal data collected through it is handled. We recommend adding an "I agree to the data protection policy" checkbox near the submit button.
- **Showing a phone number:** German companies sometimes prefer to confirm things by phone. Showing a number that connects directly to the person in charge raises the conversion rate.
- **Using Xing:** Xing is widely used as a business social network in German-speaking countries, and adding a link connected to your company page is effective for building B2B credibility (LinkedIn is also widely used).

### 4-2. Responding to Data Protection: A Permanent Privacy Policy and Deletion Requests

In Germany, awareness of "Datenschutz" (data protection) is extremely high, and users are sensitive about how companies handle their data. Place a permanent link to your privacy policy (Datenschutzerklärung) in the footer so that it can be reached from every page of the site.

Also, under the GDPR, users have **the right to ask for their data to be deleted (the right to be forgotten).** Set up a way to accept such requests through your contact form or by email, and state this in your privacy policy. Inadequate data protection can lead to a warning (Abmahnung) from German competitors or consumer organizations, so we recommend getting this in place early.

---

## Making Your German Website Ready for Overseas and Multilingual Use

To sell overseas with a German website, adapt your pages and order screens to each country's rules (as of November 2026).

1. **Separate common pages from country-specific pages:** For hreflang, use `de` for the common German pages and `de-DE`, `de-AT` and `de-CH` for country-specific pages.
2. **Decide how to ship to Germany:** Japan Post stopped accepting B2C (online sales) mail addressed to Germany from November 9, 2026. Consider an international courier such as UGX. For online orders of 150 euros or less, a customs duty of 3 euros per item type applies, and from November a handling fee (UHF) of 2 euros applies as well.
3. **Show prices as totals:** The Price Indication Ordinance requires showing the total price, including value-added tax (standard rate 19%) and similar charges, and separately the shipping costs that can be calculated in advance. For orders of 150 euros or less, you can also collect the tax at the time of sale and pay it through the IOSS scheme.
4. **Register your packaging:** A company with no base in Germany that sells directly to end users must register itself in the LUCID register and appoint an authorised representative (mandatory from August 12, 2026). Depending on the packaging, you must also join a take-back system.
5. **Choose payment methods:** In a 2026 survey by EHI, 28.7% of online sales were paid with PayPal, 26.1% by invoice and 13.7% by card.
6. **State the return conditions:** When a purchase is withdrawn, the refund is in principle made within 14 days, including standard shipping costs. The buyer bears the cost of return shipping if they were told so in advance.
7. **Treat Switzerland separately:** Customs duties, value-added tax and the carrier's customs clearance fees are billed to the recipient together.

Leap, a cross-border ecommerce tool that lets AI handle marketing too, supports Germany in its cross-border ecommerce, but Austria and Switzerland are not among the supported countries. Payment is by credit card (Visa and Mastercard).

---

## FAQ

**Q. Does a site that sells to German consumers need a button to withdraw from a contract?**

A. Yes, if the site concludes distance-selling contracts that carry a right of withdrawal on an online screen. Section 356a of the German Civil Code requires a clearly worded withdrawal function, such as "Vertrag widerrufen" (withdraw from the contract), to be placed in a prominent location and to be usable at any time during the withdrawal period. The withdrawal period is in principle 14 days. When the consumer presses a confirmation button such as "Widerruf bestätigen" (confirm withdrawal), send a confirmation stating the content of the declaration and the date and time it was received right away, in a form that can be saved, such as email. Some contracts carry no right of withdrawal, such as made-to-order goods and perishable goods, so check with a specialist whether your products fall under them (as of November 2026).

---

## 5. Summary and Key Takeaway

### Checklist for Succeeding with a German Website

- Have you created the Impressum (operator information page) in German and placed it so that it is one click from every page?
- Have you introduced a cookie consent banner that complies with the GDPR and TDDDG, with a "Reject" button as visible as the "Accept" button?
- Have you switched Google Fonts to self-hosting or changed to a system font?
- Have you set the HTML character encoding to UTF-8 so that German's special characters (ä, ö, ü, ß) display correctly?
- Have you checked the CSS wrapping settings so that long German words do not break the layout on mobile screens?

Handling all of this in-house takes expertise in both legal and technical matters.

Leap is a cross-border ecommerce tool that lets AI handle marketing too. Just chat with it to build a multilingual, multi-currency online store and run overseas marketing such as SEO and email newsletters.

## References

- [Localized versions of your pages - Google Search Central](https://developers.google.com/search/docs/specialty/international/localized-versions)
- [Changes to the International Mail Conditions Table (November 4, 2026; in Japanese) - Japan Post](https://www.post.japanpost.jp/service/send/oversea/information/2026/1104_01.html)
- [Country and Region Information (International Mail Conditions Table): Germany (in Japanese) - Japan Post](https://www.post.japanpost.jp/cgi-kokusai/country.php?cid=6)
- [(Update 5) Notice on the Abolition of the EU Duty Exemption for Goods of 150 Euros or Less (October 30, 2026; in Japanese) - Japan Post](https://www.post.japanpost.jp/service/send/oversea/information/2026/1030_01.html)
- [Price Indication Ordinance (PAngV), Section 2 (in German) - Gesetze im Internet](https://www.gesetze-im-internet.de/pangv_2022/__2.html)
- [Price Indication Ordinance (PAngV), Section 3 (in German) - Gesetze im Internet](https://www.gesetze-im-internet.de/pangv_2022/__3.html)
- [Price Indication Ordinance (PAngV), Section 6 (in German) - Gesetze im Internet](https://www.gesetze-im-internet.de/pangv_2022/__6.html)
- [Customs System | Germany (in Japanese) - JETRO](https://www.jetro.go.jp/world/europe/de/trade_03.html)
- [Packaging Act Implementation Act (VerpackDG), Section 5 (in German) - Gesetze im Internet](https://www.gesetze-im-internet.de/verpackdg/__5.html)
- [Packaging Act Implementation Act (VerpackDG), Section 6 (in German) - Gesetze im Internet](https://www.gesetze-im-internet.de/verpackdg/__6.html)
- [Packaging Act Implementation Act (VerpackDG), Section 7 (in German) - Gesetze im Internet](https://www.gesetze-im-internet.de/verpackdg/__7.html)
- [At a glance: appointing an authorised representative - Zentrale Stelle Verpackungsregister](https://www.verpackungsregister.org/en/ppwr/authorised-representative)
- [Smartphone statt Portemonnaie: Mobile Payment boomt (in German) - EHI Retail Institute](https://www.ehi.org/presse/smartphone-statt-portemonnaie-mobile-payment-boomt/)
- [General information on online shopping, mail and courier consignments - Swiss Federal Office for Customs and Border Security](https://www.bazg.admin.ch/en/online-purchases-mail-consignement-informations)
- [German Civil Code (BGB), Section 312g (in German) - Gesetze im Internet](https://www.gesetze-im-internet.de/bgb/__312g.html)
- [German Civil Code (BGB), Section 355 (in German) - Gesetze im Internet](https://www.gesetze-im-internet.de/bgb/__355.html)
- [German Civil Code (BGB), Section 356a (in German) - Gesetze im Internet](https://www.gesetze-im-internet.de/bgb/__356a.html)
- [German Civil Code (BGB), Section 357 (in German) - Gesetze im Internet](https://www.gesetze-im-internet.de/bgb/__357.html)
- [German Digital Services Act (DDG), Section 5 (in German) - Gesetze im Internet](https://www.gesetze-im-internet.de/ddg/__5.html)
