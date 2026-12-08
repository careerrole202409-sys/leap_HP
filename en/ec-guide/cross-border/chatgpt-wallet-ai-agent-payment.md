---
layout: ec-guide-post.njk
title: "What Is ChatGPT Wallet? How AI Agents Pay at Your Checkout and What It Means for Japanese Ecommerce Sellers (December 2026)"
description: "OpenAI launched ChatGPT Wallet on November 13, 2026. Based on OpenAI's announcement and help center, we explain how it works, who can use it, what merchants need to check, and what Japanese sellers shipping to the US should know."
thumbnail: https://images.unsplash.com/photo-1621761191319-c6fb62004040?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80
date: 2026-12-08
topic: cross-border
locale: en
tags:
  - ec-guide
  - ChatGPT
  - ChatGPT Wallet
  - AI agents
  - payments
  - cross-border ecommerce
author: Leap Editorial Team
author_image: https://placehold.co/100x100/e2e8f0/94a3b8?text=Leap
author_bio: A team of e-commerce business experts
---

## Quick Overview: What Is ChatGPT Wallet?

ChatGPT Wallet is a payment feature that lets ChatGPT's AI agents, called "dots," pay on a user's behalf at a merchant's website. OpenAI announced it on November 13, 2026, and built it with American Express, Chase, Mastercard and Visa.

Here are the three points cross-border sellers should know (as of December 2026).

1. **How it works**: The user adds a card once, reviews each purchase, and approves it with Face ID or a fingerprint. The merchant and the agent receive a token issued by the payment network (a stand-in for the card details), not the real card number
2. **Who can use it**: According to OpenAI's help center, users must live in the US, be 18 or older, and have an eligible US-issued card and a US billing address. Neither OpenAI's announcement nor its help center says anything about availability in Japan
3. **What merchants must do**: No Wallet-specific payment integration is needed, and your existing checkout is used as is. However, bot protection and fraud detection can block agent purchases, so OpenAI recommends reviewing those settings

This article uses OpenAI's official information to explain what ecommerce sellers in Japan who sell to the US or other overseas markets should check now.

## What Is ChatGPT Wallet?

ChatGPT Wallet is a mechanism that lets an agent pay without holding the user's actual card details. OpenAI describes it as the first wallet that lets agents pay without access to the user's real card details, and says each purchase requires a security check.

### What are dots?

Dots are always-on AI agents that OpenAI introduced on September 29, 2026. Each dot has its own cloud computer and browser and operates websites and apps for the user. Wallet works inside conversations with your dot and is not available in regular chats.

### Timeline

| Date | What happened |
|---|---|
| November 13, 2026 | OpenAI announced ChatGPT Wallet, rolling out gradually through dots, starting with ChatGPT Pro users aged 18+ in the US |
| December 2, 2026 | The ChatGPT release notes say eligible Plus and Pro users in the US can use Wallet as soon as they have a dot |

The announcement covered only Pro users, but by December it had extended to eligible Plus users in the US.

### How it differs from Instant Checkout

OpenAI launched Instant Checkout, which completed purchases inside ChatGPT, in September 2025 and shifted in March 2026 toward transactions through merchants' apps (reported by Digital Commerce 360). Wallet keeps the transaction on the merchant's own checkout.

## How ChatGPT Wallet Works

A Wallet purchase runs in this order: add a card, review the purchase, approve with biometrics, and pay with a token. Based on OpenAI's announcement and help center, the flow is as follows.

1. **Add a card once**: Ask your dot, or go to Wallet in the app settings. Card details go into a secure form, not into the chat
2. **The dot shops**: The dot selects items on the merchant's site and moves through checkout
3. **The user reviews**: The user checks the merchant, items, total, selected card, and any shipping or recurring-payment terms
4. **The user approves with biometrics**: Using Face ID or Touch ID. Each approval creates a record of what the user authorized
5. **Payment by token**: The payment network issues a token in place of the card details, and the charge goes to the selected card. Neither the merchant nor the agent receives the real card details

OpenAI says the card's rewards and protections for eligible disputes, such as a defective item, still apply. The user transacts directly with the merchant, which keeps pricing, fulfillment, returns and customer service.

The number entered at checkout is a virtual card number linked to the selected card, so it can differ from the number on the physical card (help center). Cards saved in Wallet are managed separately from the ChatGPT subscription payment method and from any gift card or prepaid balance.

### What it cannot do yet

OpenAI describes letting users delegate purchases to an agent within spending limits, categories and time periods as a future plan. For now, every purchase requires approval.

The "Ready to check out" message after approval only means the user has approved. It does not mean the merchant has accepted the order. The help center says to confirm the order through the merchant's confirmation email or order history.

The help center also says Wallet may not be able to complete checkout at every store. Digital Commerce 360 reports that Amazon blocked Meta's AI agent Muse from shopping on its site in September 2026.

## Who Can Use ChatGPT Wallet, and Is It Available in Japan?

According to OpenAI's help center (as of December 2026), ChatGPT Wallet is for eligible users who live in the US. OpenAI's announcement, help center and release notes contain no statement about availability in Japan.

### Eligibility

| Item | Details (OpenAI help center and release notes, December 2026) |
|---|---|
| Plan | Eligible ChatGPT Plus or Pro users who have a dot |
| Age and residence | 18 or older, living in the US, with a US billing address for the card |
| Cards | US-issued American Express, Chase, Mastercard or Visa. Some debit cards are supported, but Chase debit cards are not. Virtual cards are not supported at launch |
| Chase cards | Primary cardholder only. Authorized users are not eligible |
| Device | A device that supports Face ID or Touch ID |

The official materials do not say whether users in Japan or cards issued in Japan are covered.

## How Does It Affect Japanese Ecommerce Sellers?

The effect on Japanese sellers comes when a US shopper uses Wallet to buy from your own online store. Because Wallet users are limited to the US, the sellers affected are those who already sell, or plan to sell, to US customers.

OpenAI's "Accept payments" guide explains the following.

- Customers can pay with Wallet or a saved payment method, approve in ChatGPT, and your existing checkout processes the payment
- Your business handles the order, fulfillment, customer support and fraud decisions
- No Wallet-specific integration is required. Your checkout and payment forms work as they are
- OpenAI's announcement does not mention fees for users or merchants (as of December 2026)

### What the merchant receives

In a Wallet purchase, the merchant receives a network token, not a card number. OpenAI's guide says to use the Payment Account Reference (PAR) to link the token to the underlying account.

The customer consents to a single transaction only, so the guide says not to store and reuse that credential for another purchase. Subscriptions are allowed if your checkout supports recurring billing and you have the customer's consent.

### Who handles returns, refunds and inquiries

The Wallet help center separates contacts by the type of problem.

| Problem | Who to contact |
|---|---|
| Order status, cancellations, returns, refunds | The merchant (its own policy applies) |
| Declined, pending or disputed charges, unrecognized charges | The card issuer |
| Wallet errors, or a purchase different from what was approved | OpenAI Support |

For orders placed through an agent, returns and refunds are still handled by the merchant.

## Three Things Merchants Should Check

OpenAI says agent purchases mainly fail when site security blocks the agent by mistake or when fraud detection rejects a legitimate purchase. The Commerce Partner Playbook published with the announcement lists the following actions for businesses.

### 1. Do not block the agent (Web Bot Auth)

If a dot's cloud browser is stopped by your firewall or bot protection, the purchase cannot finish. According to OpenAI's Agent Access guide, a dot's requests carry a Web Bot Auth signature (a way to verify a bot's identity by signature, based on the HTTP Message Signatures standard, RFC 9421).

A signed request includes three headers: `Signature`, `Signature-Input` and `Signature-Agent`, and `Signature-Agent` is set to "https://chatgpt.com". The public keys are published at `chatgpt.com/.well-known/http-message-signatures-directory`.

How to allow the agent depends on your CDN (content delivery network).

| Service | What the guide says |
|---|---|
| Cloudflare | Set "dots, OpenAI" to Allow, or create a WAF rule using the bot tag `chatgpt-agent`. Signatures are verified automatically |
| Akamai, HUMAN | Set the "ChatGPT Agent" entry to Allow |
| Vercel | No change needed unless your security rules block the traffic |
| Others | Verify the signature against the public key first, then add an allowlist exception |

An exception applies site-wide, so the guide advises keeping page-level access controls. The guide also says no product feed or plugin is needed.

### 2. Review fraud detection with your payment provider

Operations by ChatGPT's cloud browser can trigger bot detection. OpenAI says it is gradually rolling out the passing of user signals, such as IP country, locale and time zone, through the HTTP `Forwarded` header. If you run your own risk systems, the guide says to start observing this header.

OpenAI says it is working with fraud prevention partners Forter, Riskified, Sardine and Signifyd, and payment providers Adyen, Checkout.com and Stripe, so they can recognize legitimate agent purchases. If you use one of these, asking your provider is the quickest route.

### 3. Prepare product information (optional)

The Playbook also recommends claiming your business in ChatGPT, getting it verified, and uploading a current product feed with pricing and availability. The steps and feed fields are covered in "[What Is ChatGPT Business Hub?](/en/ec-guide/ec-marketing/chatgpt-business-hub-cross-border-ec/)". Plugins and WebMCP tools for checking availability or managing carts are listed as options, but neither is required.

## What Japanese Sellers Can Do Now

The thing to do now is not to adopt Wallet but to check that your own site does not wrongly reject AI agents' purchases. Wallet users are limited to the US, so there is no need to rush.

1. **Decide whether you sell, or plan to sell, to the US**: If not, the near-term effect is likely small
2. **Ask your CDN and payment providers**: Check whether bot protection and fraud detection block signed agent traffic, and how the `Forwarded` header is handled
3. **Prepare English product pages, USD prices, and shipping and return policies**: What an agent reads when it searches and compares products is the information on your own site
4. **Decide who handles returns and refunds**: For orders placed through an agent, the merchant is still the contact point

## What Leap Offers for Cross-Border Stores

Leap is a cross-border ecommerce tool that lets AI handle marketing too. Its specifications for payments, currencies and sales countries are as follows (as of November 2026). This article does not cover support for purchases made through ChatGPT agents.

| Item | Leap specification |
|---|---|
| Payment methods | Credit cards (Visa and Mastercard). Bank transfer and invoice payment are also available for B2B-only stores |
| Fees | 6% of sales (including credit card processing fees) |
| Currencies | US dollars, euros and Japanese yen. Choose a base currency per product and prices in the other currencies are converted automatically at the previous day's rate |
| Sales countries | Set per product. Products are not shown in other countries |

See the [pricing page](https://www.leap.site/en/pricing/) for plans.

## FAQ

**Q. Is ChatGPT Wallet available in Japan?**

A. OpenAI's announcement, help center and release notes say nothing about availability in Japan. The help center says users must live in the US and have a US billing address and an eligible US-issued card.

**Q. Which plans can use ChatGPT Wallet?**

A. At announcement, only Pro users were eligible. The December 2, 2026 release note says eligible Plus and Pro users in the US can use Wallet as soon as they have a dot.

**Q. Do merchants need a new payment integration for Wallet?**

A. No. OpenAI's guide says no Wallet-specific integration is required and your existing checkout and payment forms work as they are. It does recommend checking that bot protection and fraud detection do not block agent purchases.

**Q. Can the AI buy things without asking me?**

A. Not at present. The user reviews each purchase and approves it with biometrics. Letting an agent buy within preset limits and periods is described by OpenAI as a future plan and is not available yet.

**Q. Who should handle returns and refunds?**

A. The merchant. The help center says to contact the card issuer about declined charges or charges you do not recognize, and OpenAI Support about Wallet errors or a purchase that differs from what was approved.

## Summary and Key Takeaway

ChatGPT Wallet shows that AI is moving from choosing products to getting right up to the payment. For now, it is limited to US users, and availability in Japan has not been announced. Because the user approves every purchase, it also differs from fully automatic buying.

The key insight is that even when an agent does the shopping, the payment is still collected at the merchant's own checkout. Rather than building a new payment integration, the work that pays off first is keeping agents from being blocked, reviewing fraud detection, and setting up a returns and refunds contact. Sellers who ship to the US should check their own site now, along with English product information that AI can read.

Leap is a cross-border ecommerce tool that lets AI handle marketing too. Just chat with it to build a multilingual, multi-currency online store and run overseas marketing such as SEO and email newsletters.

## References

- [Introducing ChatGPT Wallet - OpenAI](https://openai.com/index/introducing-chatgpt-wallet/)
- [Making purchases with ChatGPT Wallet - OpenAI Help Center](https://help.openai.com/en/articles/20001654-making-purchases-with-chatgpt-wallet)
- [ChatGPT release notes - OpenAI Help Center](https://help.openai.com/en/articles/6825453-chatgpt-release-notes)
- [Introducing dots - OpenAI](https://openai.com/index/introducing-dots/)
- [Accept payments - OpenAI Developers](https://developers.openai.com/commerce/guides/accept-payments.md)
- [Agent Access - OpenAI Developers](https://developers.openai.com/commerce/agent-access.md)
- [Commerce - OpenAI Developers](https://developers.openai.com/commerce)
- [OpenAI launches ChatGPT Wallet for AI purchases through retailer checkouts - Digital Commerce 360](https://www.digitalcommerce360.com/2026/11/16/openai-chatgpt-wallet-for-ai-purchases-through-retailer-checkouts/)
- [OpenAI launches ChatGPT Wallet for agentic payments in the US - The Paypers](https://thepaypers.com/payments/news/openai-launches-chatgpt-wallet-for-agentic-payments-in-the-us)
- [Pricing - Leap](https://www.leap.site/en/pricing/)
