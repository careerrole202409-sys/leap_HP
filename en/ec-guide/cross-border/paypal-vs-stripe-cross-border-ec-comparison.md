---
layout: ec-guide-post.njk
title: "PayPal vs Stripe for Cross-Border Ecommerce: Fees, Currencies, and Ease of Setup"
description: A cross-border ecommerce comparison of PayPal and Stripe covering fees on overseas payments, currency conversion, supported currencies, payouts, and setup, with a same-sales fee calculation based on official information.
thumbnail: https://images.unsplash.com/photo-1601597111158-2fceff292cdc?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80
date: 2026-12-21
topic: cross-border
locale: en
tags:
  - ec-guide
  - cross-border ecommerce
  - PayPal
  - Stripe
  - payment processing
  - fees
author: Leap Editorial Team
author_image: https://placehold.co/100x100/e2e8f0/94a3b8?text=Leap
author_bio: A team of ecommerce business experts
---

## Quick Overview: PayPal vs Stripe Comes Down to Whether You Receive Yen or Convert Foreign Currency

A PayPal vs Stripe comparison looks at two payment services for receiving money from overseas buyers, judged on fees, currencies, payouts, and ease of setup.

- When you receive Japanese yen, Stripe charges 3.6% and PayPal charges 4.10% plus a fixed fee (40 yen per transaction in yen). On 10,000 yen of sales, Stripe deducts 360 yen and PayPal deducts 450 yen (as of December 2026).
- When you receive foreign currency and convert it to yen, Stripe adds a 2% currency conversion fee. PayPal adds a 3% markup to the base exchange rate (4% for some types of conversion). In the calculation for 100 US dollars converted to yen, the difference in what you keep is about 250 yen (assuming 1 dollar = 150 yen).
- On currencies, Stripe can charge customers in more than 135 currencies. PayPal sets a fixed fee for each currency you receive.
- On payouts, Stripe does not offer daily payouts in Japan. PayPal pays into a balance that you withdraw to a bank account, and withdrawals under 50,000 yen cost 250 yen.
- As a rule of thumb: add PayPal if you sell to countries where buyers are familiar with it, and choose Stripe if you prioritize the cost of payments alone and ease of development. Both are payment services, so you still need to prepare the website and marketing separately.

## What Is the Difference Between PayPal and Stripe?

The biggest difference between PayPal and Stripe is how the buyer pays. PayPal lets buyers pay with the payment methods registered in their PayPal account. Stripe lets buyers pay on the seller's own site with a card (Visa, Mastercard, and others), Apple Pay, Google Pay, and similar methods.

| Item | PayPal | Stripe |
|---|---|---|
| Setup and monthly fees | None (fees apply only when you receive payments, per PayPal) | No setup fees or cancellation fees (per Stripe) |
| How buyers pay | PayPal account, cards, and others | Cards, Apple Pay, Google Pay, Alipay, WeChat Pay, and others |
| Best suited for | Selling to countries where buyers know PayPal; billing by invoice | Embedding in your own site, customizing the checkout, recurring billing |

## Comparing PayPal and Stripe Fees

On payments from overseas buyers, Stripe charges 3.6% and PayPal charges 4.10% plus a fixed fee. Both rates assume you receive yen, and the cost of currency conversion is charged separately.

### Fees on Payments From Overseas Buyers

| Item | PayPal | Stripe |
|---|---|---|
| Card payment rate | Domestic transactions 3.60% plus a fixed fee. International transactions add 0.50%, making 4.10% plus a fixed fee | 3.6% (Stripe's pricing page lists no extra rate for overseas-issued cards) |
| Fixed fee | Per transaction. 40 yen in Japanese yen, 0.30 USD, 0.35 EUR | None (in the card payment row) |
| When currency conversion is needed | 3.00% added to the base exchange rate (4.00% for some types of conversion) | 2% |
| When you refund | No refund fee. The fee paid when you received the payment is not returned | No refund fee (except bank transfers). The payment fee and currency conversion fee are not returned |
| Chargebacks (a buyer asking the card company to reverse a payment) | A fee of 1,300 yen per case may be charged | The disputed amount and the applicable fee are deducted from your balance |

Note: As of December 2026. PayPal's figures are the standard commercial transaction rates in its official fee table (updated January 22, 2026). Stripe's figures are the rates on its official pricing page for Japan.

PayPal treats a transaction as international based on the registered markets of the sender and the recipient, not on the country where the card was issued. On Stripe's official pricing page, the only extra charge listed in the card payment row is the 2% for currency conversion. Some comparison articles say that 1% or 1.5% is added for overseas cards on Stripe, but this does not appear in the official card pricing. Some payment methods, such as direct debit, do list a 1.5% charge "for international transactions", so do not mix them up.

### Adding Other Payment Methods on Stripe

On Stripe's official pricing page, the rates for Alipay, WeChat Pay, Apple Pay, and Google Pay are the same as for cards: 3.6% (plus 2% when currency conversion is needed). If you want to add Alipay or WeChat Pay for buyers in China, the rate is the same as for cards.

### Other PayPal Fees

When you withdraw your PayPal balance to a Japanese bank account, withdrawals under 50,000 yen cost 250 yen. Withdrawals of 50,000 yen or more have no fee (when no currency conversion is involved).

## Calculating Fees on the Same Sales

Even on the same sales, what you keep changes depending on whether you receive yen or convert foreign currency. Here are two cases calculated from the official rates.

### Case 1: Receiving Yen From an Overseas Buyer

| Sale amount | Stripe (3.6%) | PayPal (4.10% + 40 yen) | Leap (6%) |
|---|---|---|---|
| 2,000 yen | Fee 72 yen, you keep 1,928 yen | Fee 122 yen (6.1%), you keep 1,878 yen | Fee 120 yen, you keep 1,880 yen |
| 10,000 yen | Fee 360 yen, you keep 9,640 yen | Fee 450 yen (4.5%), you keep 9,550 yen | Fee 600 yen, you keep 9,400 yen |
| 50,000 yen | Fee 1,800 yen, you keep 48,200 yen | Fee 2,090 yen (about 4.2%), you keep 47,910 yen | Fee 3,000 yen, you keep 47,000 yen |

PayPal charges a fixed fee per transaction, so the cost share is higher on low-priced items. On a 2,000 yen item, PayPal's cost rises to 6.1%.

### Case 2: Receiving 100 US Dollars and Converting to Yen

This calculation assumes 1 dollar = 150 yen (sales equal to 15,000 yen).

| Service | Calculation | What you keep (in yen) |
|---|---|---|
| Stripe | 3.6% + 2% conversion = 5.6% (840 yen) | About 14,160 yen (cost 5.6%) |
| PayPal | Fee of 4.10 USD + 0.30 USD = 4.40 USD. The remaining 95.60 USD (equal to 14,340 yen) loses 3% (about 430 yen) in conversion | About 13,910 yen (cost about 7.3%) |

Note: The exchange rate is an assumption for calculation. If PayPal's conversion carries a 4% markup, you keep even less. Withdrawal fees are not included.

In this calculation, Stripe leaves about 250 yen more on the same 100 US dollars of sales. The more you receive in foreign currency and convert to yen, the larger the share that conversion costs take of the total.

### A Rough Guide for 100 Orders a Month

Fees for 100 overseas orders a month at an average of 10,000 yen (1 million yen in sales), received in yen:

- Stripe: 36,000 yen (3.6%)
- PayPal: 45,000 yen (41,000 yen at 4.10%, plus 4,000 yen for the 40 yen fixed fee x 100 orders)

The difference is 9,000 yen a month. On the other hand, PayPal helps you avoid losing buyers who want to pay with PayPal. Compare the fee difference with the effect on sales using your own numbers.

## Supported Currencies and Payouts

Stripe can charge customers in more than 135 currencies. However, only yen is paid into a Japanese bank account, and foreign currency is converted to yen by Stripe before payout.

### Stripe Currencies and Payouts

- Currencies: you can charge customers in more than 135 currencies (per Stripe).
- Payout account: an ordinary or checking account at a Japanese financial institution. Virtual account services that do not open an account in your name, such as Wise and Payoneer, cannot be used as a payout destination in Japan.
- Payout schedule: daily payouts are not available in Japan. The default is manual, and weekly and monthly schedules are also available.
- First payout: scheduled, in general, within 7 to 14 days after the first successful payment in the live environment (depending on industry, country, and risk level).

### PayPal Currencies and Payouts

- Currencies: a fixed fee is set for each currency you receive (Japanese yen, US dollar, euro, British pound, Hong Kong dollar, and others). For other currencies, check the official fee table.
- Payouts: payments first go into your PayPal balance. You then withdraw to a bank account. Withdrawals under 50,000 yen cost 250 yen.

## Ease of Setup and Day-to-Day Differences

Ease of setup depends on the cart you use and how far you want to customize the checkout yourself.

### Setup Steps

With PayPal, you open a business account, complete identity verification, and set PayPal as a payment method in your cart. On Shopify, a PayPal Express Checkout account is prepared automatically when you create a store.

With Stripe, you create an account and register identity documents and a bank account. If you want to start without embedding anything in your site, you can create a Payment Link and send the URL. For embedding in your own site or for recurring billing, you use the API or official integrations.

### The Buyer's View

- PayPal: buyers with a PayPal account can pay without entering a card number. It is a reassuring option for buyers who know PayPal.
- Stripe: buyers do not need to create a Stripe account and can pay with a card, Apple Pay, and similar methods. You can design the checkout to match your site.

### Protection for Sellers

PayPal has a seller protection program. It covers transactions that meet conditions, such as selling a physical item with a Japanese-address account, shipping to the delivery address, and providing valid proof of delivery. Stripe has Radar for fraud detection. Neither fully eliminates fraud or chargeback losses, so preparation such as choosing shipping methods with tracking numbers is essential.

## How to Choose for Cross-Border Ecommerce, and How Leap Differs

The basic choice depends on whether you only want to set up payments, or also want to build the site and run marketing. PayPal and Stripe are both payment services and do not cover site creation or overseas marketing.

| Item | PayPal | Stripe | Leap |
|---|---|---|---|
| Positioning | Payment service | Payment service | A tool that takes you from building a cross-border store to marketing and operations |
| Pricing | No setup or monthly fee | No setup fee | Free plan at 0 yen a month. Starter and above from 9,800 yen a month (excl. tax, as of November 2026) |
| Fees | 4.10% + fixed fee on international transactions. Currency conversion extra | 3.6%. Plus 2% when currency conversion is needed | 6% of sales (including credit card processing fees) |
| Cross-border support | Can receive multiple currencies. Does not cover site multilingualization | Can charge in 135+ currencies. Does not cover site multilingualization | Multilingual and multi-currency. Per-country product settings and automatic conversion at the previous day's exchange rate |
| Payment methods | PayPal account, cards, and others | Cards, Apple Pay, Google Pay, Alipay, WeChat Pay, and others | Credit cards (Visa and Mastercard). Bank transfer and invoice payment for B2B stores |
| Marketing features | Not covered | Not covered | Automated SEO blog creation, email newsletters, CRM, analytics (varies by plan) |
| B2B support | Can bill with its invoicing tool | Invoicing feature available. 0.4% per paid invoice | B2B cart (quote requests, per-company pricing) |

Here is how to choose by situation.

- If you sell to countries where buyers are used to PayPal and want to add a payment method to your current cart, choose PayPal.
- If you want to keep payment costs down and want to customize the checkout, use recurring billing, or accept Alipay and WeChat Pay for China, choose Stripe.
- You can also offer both. When buyers can choose their payment method, you may reduce drop-offs at checkout.
- If you want AI to handle everything from building the site to overseas marketing, choose Leap, a cross-border ecommerce tool that lets AI handle marketing too. Its payment method is credit cards (Visa and Mastercard), and PayPal and Stripe are not included.
- If you want to customize design and features in detail, Shopify and similar platforms are a better fit.

On a 10,000 yen sale, Leap's fee is 600 yen. That looks higher than PayPal's 450 yen or Stripe's 360 yen, but Leap's 6% includes card processing fees and is a price combined with the site-building and operations features.

## FAQ

**Q. Which is cheaper, PayPal or Stripe?**

A. When you receive yen, Stripe's 3.6% is lower than PayPal's 4.10% plus a fixed fee (40 yen in yen). When converting foreign currency to yen, Stripe adds 2% and PayPal adds 3% (4% for some types of conversion), so Stripe is lower there too (as of December 2026).

**Q. Does Stripe's fee go up for overseas buyers' cards?**

A. Stripe's official card pricing does not list an extra rate for overseas-issued cards. The extra charge is the 2% when currency conversion is needed. Some comparison articles say 1% or 1.5% is added, so check Stripe's official pricing page.

**Q. Can I use both PayPal and Stripe?**

A. Yes. Buyers can choose how to pay, so you can serve both buyers who want to use PayPal and buyers who want to pay by card. Fees and payouts are split across two services, so you need to check the statements separately.

**Q. Which pays out faster?**

A. It cannot be said in general. Stripe does not offer daily payouts in Japan: the default is manual, and weekly and monthly schedules are available. PayPal lets you withdraw from your balance at any time, but withdrawals under 50,000 yen cost 250 yen.

**Q. Are the fees returned when I refund a buyer?**

A. In neither case. Stripe states officially that the original payment fee and currency conversion fee are not refunded. PayPal also charges no fee for refunds to buyers, but the fee paid when you received the payment is not returned.

## Summary and Key Takeaway

When comparing PayPal and Stripe, looking only at the gap between 3.6% and 4.10% is not enough. What you keep depends on whether you receive yen or convert foreign currency. Even on the same 100 US dollars of sales, you keep about 13,910 yen with PayPal and about 14,160 yen with Stripe, and conversion costs make up a large part of that gap.

At the same time, the lower fee does not always mean better sales. If the payment method does not match what buyers in the target country use, they may leave at checkout. Decide your target countries, average order value, and receiving currency first, then calculate with your own numbers before choosing, and you will have less to revisit later.

Leap is a cross-border ecommerce tool that lets AI handle marketing too. Just chat with it to build a multilingual, multi-currency online store and run overseas marketing such as SEO and email newsletters.

## References

- [Pricing - Stripe](https://stripe.com/jp/pricing)
- [Pricing for local payment methods - Stripe](https://stripe.com/jp/pricing/local-payment-methods)
- [Supported currencies - Stripe Documentation](https://docs.stripe.com/currencies)
- [Receive payouts - Stripe Documentation](https://docs.stripe.com/payouts)
- [How disputes work - Stripe Documentation](https://docs.stripe.com/disputes/how-disputes-work)
- [PayPal Business Account Premier fees (updated January 22, 2026) - PayPal](https://www.paypalobjects.com/marketing/ua/pdf/JP/ja/jp-merchant-fees-22-jan-2026.pdf)
- [PayPal Business Account Premier fees - PayPal](https://www.paypal.com/jp/business/paypal-business-fees)
- [PayPal Seller Protection (last updated June 13, 2024) - PayPal](https://www.paypalobjects.com/marketing/ua/pdf/JP/ja/seller-protection-061324.pdf)
- [PayPal Express Checkout - Shopify Help Center](https://help.shopify.com/ja/manual/payments/paypal)
- [Pricing - Leap](https://www.leap.site/ja/pricing/)
