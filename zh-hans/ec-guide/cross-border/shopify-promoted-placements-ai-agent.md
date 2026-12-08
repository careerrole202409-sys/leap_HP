---
layout: ec-guide-post.njk
title: Shopify在AI代理搜索结果中新增付费展示位｜Promoted Placements的机制与商家的准备（2026年12月）
description: Shopify在AI代理搜索的商品目录中新增了付费展示位“Promoted Placements”。本文依据Shopify官方文件，梳理开发者0.3%的佣金、商家出资的追加部分、仅限美国的条件以及邀请制开发者预览的现状，并介绍日本商家可以做的准备。
thumbnail: https://images.unsplash.com/photo-1518770660439-4636190af475?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80
date: 2026-12-08
topic: cross-border
locale: zh-hans
tags:
  - ec-guide
  - 跨境电商
  - Shopify
  - AI代理
  - Promoted Placements
  - AI
author: Leap编辑部
author_image: https://placehold.co/100x100/e2e8f0/94a3b8?text=Leap
author_bio: 电商业务专家团队
---

## 【一分钟速览】Shopify的Promoted Placements是什么

Promoted Placements是一项在Shopify商品目录“Global Catalog”的搜索结果中混入付费展示位的机制。AI代理（代替用户查找商品并协助购物的AI）会搜索这个目录。该机制已载入Shopify的开发者文件，2026年12月初，海外营销类媒体陆续做了报道。

- **资金流向**：开发者开发的AI代理促成购买后，可获得基础佣金率0.3%。商家出资追加后，佣金率会提高
- **商家的负担**：追加部分通过Shopify的按订单付费广告服务“Shop Campaigns”出资。在Shop Campaigns中开启向其他平台投放后，Catalog API（面向使用Shopify目录的AI代理和应用的投放）也包含在内
- **适用地区**：追加部分仅限于美国有效活动中、以美元计价的商品。Shop Campaigns的Catalog API投放仅限美国
- **现状**：邀请制的开发者预览。Shopify表示，费率和行为在正式提供前可能变更

本文只整理Shopify官方文件能够确认的内容，并介绍从日本向海外销售的企业现在可以做的准备。信息截至2026年12月8日。

## Promoted Placements的机制

Promoted Placements的机制是：开发者在AI代理搜索时附上已保存目录的ID，Shopify把付费商品混入按排序返回的搜索结果，发生购买后开发者获得佣金。

### Global Catalog是什么

Global Catalog是Shopify向开发者开放的商品目录，可以跨Shopify商家搜索商品。AI代理使用三项功能查找商品：搜索（search_catalog）、按商品ID获取（lookup_catalog）、获取商品详情（get_product）。

### 付费展示位出现之前的流程

1. 开发者在已保存的目录中开启“Earn commission（赚取佣金）”设置
2. 代理搜索时附上该目录的ID
3. Shopify返回混合了付费商品（Promoted）和普通商品（Organic）的排序结果。付费商品附有显示佣金率的信息
4. 购买者按Shopify返回的URL原样被引导到商品页。购买完成后，开发者获得佣金

付费商品的类型始终标注为“affiliate（推荐佣金）”，普通商品没有这项信息。

### 谁能获得多少

| 项目 | 官方文件的内容 |
|---|---|
| 基础佣金率 | 对象商品购买额的0.3%（30bps） |
| 商家可追加的部分 | 商家通过Shop Campaigns出资追加后，会叠加在基础佣金率之上。合计佣金率以一个数字显示，文件中的示例为1.5% |
| 追加部分的支付条件 | 仅当购买者在Shop（Shop应用或shop.com）完成购买时 |
| 追加部分的对象 | 美国有效活动中、以美元计价的商品 |
| 购物车与结账API | 通过Shopify面向代理的购物车、结账功能发起的购买，只适用基础佣金率 |
| 产生佣金的商品 | 订单中可在Global Catalog购买的所有对象商品，而不仅是被点击的商品 |
| 归因方式 | 最后一次非直接点击，期限为7天 |
| 支付 | 每月一次，通过与其他Shopify合作伙伴付款相同的支付机制发放。购买需经过Shopify确认的保留期后才最终确定 |
| 不适用的商品 | 在Shopify之外销售的商品不会成为付费展示位，也不产生佣金 |
| 不产生佣金的情况 | 被取消、退货、退款的订单，欺诈流量，开发者本人或关联人员的购买，以及URL参数缺失或被更改的购买 |

对于有商家追加部分的商品，Shopify返回的商品URL指向Shop（shop.com）的页面，而不是商家的网店。开发者被要求原样使用该URL。

### 开发者需要披露的内容

Shopify对开发者提出以下四点要求。

- 告知用户开发者可能获得佣金
- 标注付费展示位，使其能与普通结果区分开
- 不要把披露内容藏在页脚或隐私政策里
- 不得对商品、价格、商家或Shopify作虚假或容易引起误解的说明

Shopify列举了美国联邦贸易委员会（FTC）的规则以及欧盟、英国的广告相关规则，具体措辞和位置由开发者自行决定。

## 商家的费用：Shop Campaigns的机制

商家承担的费用，是Shop Campaigns（Shopify的按成果付费广告服务）在订单被归因时收取的获客成本（CAC）。Shopify的文件中没有提到单独针对Promoted Placements本身收取费用。

在Shopify帮助中心可以确认的主要条件如下。

| 项目 | 内容 |
|---|---|
| 收费方式 | 按成果付费。顾客看到广告后使用优惠或下单时收费。单次金额可能高于或低于设定的平均值，但整体会趋近设定值 |
| 预算 | 设定每日预算。未用完的金额在周日至周六的一周内结转，每周支出上限为每日预算的7倍 |
| 退款与取消 | 即使被归因的订单被取消或退款，获客成本也不会退还 |
| 归因期限 | 点击后7天内的订单可被归因，因此在活动暂停或结束后，最长7天内仍可能收到扣费 |
| 向其他平台投放 | 可选，但要么全开要么全关。会在列出的所有平台上投放，不能逐个退出 |
| 支持的国家 | Catalog API、ChatGPT、Microsoft Monetize、Pinterest、Snapchat、X：仅限美国。Bing、Google、Meta：澳大利亚、加拿大、英国、美国 |

需要注意的是，已在Shop Campaigns中开启向其他平台投放的店铺，可能已经在Catalog API上投放了。如需确认，请在Shopify后台打开“设置”中的“账单”，打开账单后点击“查看费用”，即可看到Shop Campaigns的费用。

## 对日本等美国以外的商家意味着什么

结论是，这不是日本企业现在就能立刻使用的广告功能。理由有三点。

1. **这是邀请制的开发者预览**：参与者是从候补名单中受邀的AI代理开发者。在我们查阅的官方文件中，没有看到商家自行申请的入口
2. **追加部分仅限美国**：商家出资的追加部分，只适用于美国有效活动中、以美元计价的商品。在Shop Campaigns的其他平台投放中，Catalog API也仅限美国
3. **在我们查阅的文件中，没有写明日本企业能否使用**：帮助中心没有写明可使用Shop Campaigns的货币和套餐。能否使用，需要在Shopify后台和帮助中心确认

另一方面，无论有没有付费展示位，让AI代理发现商品的入口已经在扩大。Shopify在2026年12月1日公布，来自AI渠道的订单是上年的6.6倍（参见[BFCM 2026解读文章](/zh-hans/ec-guide/cross-border/shopify-bfcm-2026-results-cross-border-prep/)）。Shopify的Agentic storefronts（在AI渠道销售商品的机制）对符合条件的店铺默认开启，渠道包括ChatGPT、Google AI模式与Gemini、Microsoft Copilot以及Meta的界面等。可用国家以各渠道的条件为准。这些渠道的整体情况，请参阅[Shopify Editions Fall '26的解读文章](/zh-hans/ec-guide/ec-marketing/shopify-editions-fall-2026-ai-agent/)。

### 付费展示位能买到排名吗

Shopify的文件没有写明佣金率高是否会让商品排名上升，只说明会把付费商品混入按排序返回的结果。Agentic storefronts的帮助页面也没有保证在AI渠道结果中的排名或展示。能否买到排名，官方并未明确。

## 测算示例：0.3%的佣金与获客成本

下面依据Shopify文件中的条件，用假设的数字来说明。这不是实际金额，仅用于理解机制。

### 开发者获得的佣金

假设通过AI代理完成了一笔200美元的订单。

| 情形 | 佣金率 | 开发者的佣金 |
|---|---|---|
| 仅基础佣金率 | 0.3% | 0.60美元 |
| 商家出资追加，且在Shop购买（文件示例中的合计值） | 1.5% | 3.00美元 |

佣金率相差1.2个百分点，金额相差2.40美元。出资追加的商家，需要通过Shop Campaigns的设置承担这部分差额的费用。

### 商家的获客成本与退款

假设商家把平均获客成本设为20美元。点击后7天内有10笔订单被归因，其中1笔被退款。

- 10笔订单的费用平均约为200美元（单笔金额会上下浮动）
- 被退款的那1笔的费用不会退还
- 实际留下销售额的订单为9笔，因此每笔留存订单的费用约为22.2美元（200美元 ÷ 9笔）

退货、退款越多的商品，实际负担比设定的获客成本越重。退货率低，是判断是否使用的标准之一。此外，这个计算不包含开发者的0.3%，因为Shopify的文件没有写明由商家支付基础佣金。

## 商家的准备

即使是无法使用付费展示位的店铺，为了被AI代理发现而做的准备也是相同的。请整理以下五点。

1. **用买家的语言，具体写明商品信息**：用目标市场的语言写明商品名、材质、尺寸、用途、可配送的国家和退货条件。AI代理是通过阅读商品信息的文字来比较商品的，而不是看横幅
2. **设置好店铺政策**：Agentic storefronts的帮助页面把“服务条款”“隐私政策”“退货与退款政策”列为条件
3. **掌握退货与退款情况**：帮助中心写明，店铺的广告推荐状态依据履约速度、物流跟踪、送达天数、退款、取消、评价评分等信号，状态为“Critical”时广告触达范围会受限。符合条件的店铺应定期查看
4. **记录流量来源**：Shopify文件写明，经由Global Catalog的URL会带有`utm_source=shopify`和`utm_medium=catalog`。请在流量分析中确认是否有这类流量，并把付费路径与自然路径分开记录。不过，在shop.com完成的购买不会出现在自家网店的分析中
5. **付费的AI代理相关方案先小规模试用**：当它对你开放时，先限定部分商品，并以包含退货和退款在内的实际费用来衡量效果

## 用Leap可以做什么

Leap是一款连获客都能交给AI的跨境电商工具。选择语言和目标国家后，AI会提出本地化建议，并可直接修改。多语言博客文章（SEO/AIO）也可以通过对话来创建。访问分析可以查看各国的访问量，因此可用来确认访客来自哪些国家。

![Leap访问分析界面](https://res.cloudinary.com/duh6rnjba/image/upload/v1780396709/424a013d-81c9-412d-86ea-5dd63bb63738.png)

## 常见问题（FAQ）

**Q. Shopify Promoted Placements是什么？**

A. 这是在AI代理搜索的Shopify商品目录（Global Catalog）中混入付费展示位的机制。开发AI代理的开发者可对购买获得基础0.3%的佣金，商家出资追加后佣金率会提高。截至2026年12月8日，它是邀请制的开发者预览。

**Q. 日本企业也可以把自己的商品放进付费展示位吗？**

A. 依据我们查阅的官方文件，无法说可以。商家出资追加的途径是Shop Campaigns，其中Catalog API投放仅限美国，追加部分只适用于美国有效活动中、以美元计价的商品。文件中没有写明日本企业能否使用。

**Q. 商家需要为Promoted Placements支付使用费吗？**

A. 在我们查阅的官方文件中，没有以Promoted Placements为名的费用。商家的费用是在Shop Campaigns中订单被归因时支付的获客成本。Shopify的文件也没有写明由商家支付基础的0.3%。

**Q. 提高佣金率，搜索结果的排名会上升吗？**

A. Shopify的文件没有这样写。文件只说明会把付费商品混入按排序返回的结果。对排名的影响，官方并未明确。

**Q. 没有付费展示位，AI代理也能发现我的商品吗？**

A. 有可能被发现。对符合条件的Shopify店铺，Agentic storefronts默认开启，商品可能出现在ChatGPT、Google AI模式等渠道中。不过，Shopify并不保证展示或排名。

## 总结与思考

Promoted Placements表明，AI代理的商品搜索，正从免费的入口开始转变为包含付费展示位的场所。不过目前它仍是邀请制的开发者预览，商家出资追加的途径也仅限于该展示位仅限美国的Shop Campaigns。对日本的企业来说，现阶段重点是了解动向，而不是立刻编列预算。

值得关注的一点是，追加部分只在购买于Shop完成时才会支付。在这条付费路径上，购买在shop.com而不是商家自己的网店完成，因此需要考虑如何维系与顾客的关系。Shopify的文件没有谈到顾客数据的处理，这是当该选项对你开放时应当确认的地方。

现在能做的事，不论有没有付费展示位都一样：用目标市场的语言具体写明商品信息，设置好店铺政策，掌握退货与退款情况，并记录流量来源。

Leap是一款连获客都能交给AI的跨境电商工具。只需通过对话，即可完成多语言、多币种跨境电商网站的搭建，以及SEO、邮件营销等海外获客工作。

## 参考资料

- [Earn with promoted placements - Shopify Developer Docs](https://shopify.dev/docs/agents/catalog/promoted-placement)
- [Promoted Placements beta now includes Shop Campaigns（2026年10月27日） - Shopify developer changelog](https://shopify.dev/changelog/posts/promoted-placements-beta-now-includes-shop-campaigns)
- [About Catalogs - Shopify Developer Docs](https://shopify.dev/docs/agents/catalog)
- [Global Catalog MCP - Shopify Developer Docs](https://shopify.dev/docs/agents/catalog/global-catalog)
- [Understanding Shop Campaigns - Shopify Help Center](https://help.shopify.com/en/manual/online-sales-channels/shop/shop-campaigns/understanding-campaigns)
- [Shop Campaigns payment - Shopify Help Center](https://help.shopify.com/en/manual/online-sales-channels/shop/shop-campaigns/payment)
- [Shop Campaigns Merchant Terms - Shopify](https://www.shopify.com/legal/shop-campaigns-merchant-terms)
- [Agentic storefronts - Shopify Help Center](https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts)
- [Shopify Adds Paid Placements to the Catalog AI Agents Search（2026年12月5日） - The Keyword](https://www.thekeyword.co/news/shopify-catalog-promoted-placements)
- [Shopify will pay AI shopping agents commission on promoted products - Relevant Audience](https://www.relevantaudience.com/ecommerce-marketing/shopify-promoted-placements-ai-agent-commission/)
- [Shopify Now Lets Stores Pay The Company Behind Your AI Shopping Agent - No Hacks](https://nohacks.co/blog/shopify-promoted-placements-pay-ai-shopping-agents)
