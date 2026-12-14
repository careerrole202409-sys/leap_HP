---
layout: ec-guide-post.njk
title: WordPress母公司收购AI设计代理“Miles”｜WooCommerce跨境电商建站会有什么变化？（2026年12月）
description: 运营WordPress.com的Automattic收购了专为WordPress打造的AI设计代理“Miles”。本文依据官方信息，梳理收购公告的内容、目前能用与尚不能用的功能，以及用WooCommerce搭建跨境电商网站时Miles不负责的部分。
thumbnail: https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80
date: 2026-12-14
topic: cross-border
locale: zh-hans
tags:
  - ec-guide
  - 跨境电商
  - WordPress
  - WooCommerce
  - AI
  - Miles
author: Leap编辑部
author_image: https://placehold.co/100x100/e2e8f0/94a3b8?text=Leap
author_bio: 电商业务专家团队
---

## 【一分钟速览】Automattic收购Miles是怎么回事

Miles是专为WordPress打造的AI设计代理（按照指令构思并制作网站设计的AI）。运营WordPress.com的Automattic于2026年12月2日（当地时间）宣布收购了Miles。

- **Miles能做什么**：设计新网站、改版现有网站，并以可编辑的区块主题（通过排列区块来编辑的WordPress设计格式）制作WordPress网站
- **目前的状况**：可以在Miles官网使用，包括免费方案。Automattic的公告和我们能确认的官方页面，都没有写明何时整合进WordPress.com
- **关于网店**：Miles官方FAQ写明，商店、预约、会员等功能需要另行设置和确认。Miles不会一手包办WooCommerce（用WordPress开网店的扩展插件）的店铺搭建
- **对跨境电商而言**：多语言、多币种、支付和海外获客，仍需在Miles之外自行完善

本文依据官方信息梳理已确认的内容，并解说用WordPress或WooCommerce搭建面向海外网站的商家该如何判断。信息截至2026年12月14日。

## Automattic公告的内容

Automattic的公告是：收购了专为WordPress打造的AI代理Miles，并迎回创始人Andy Peatling。该文章发布在Automattic官方博客上，日期为2026年12月2日。

公告中可以确认的要点如下。

- Miles是可以设计新网站、改版现有网站，并以可编辑的区块主题搭建真正WordPress网站的AI代理
- 使用方式包括：在浏览器中使用、在WordPress后台中使用，或与Claude Code、Codex、Cursor等编程代理（编写程序的AI）搭配使用
- 针对Miles的付费用户，提供接下来90天的免费使用，以及1年的WordPress.com Business免费使用
- Peatling于2008年加入Automattic，工作17年后离开去创办Miles。今后他将继续支持Miles，并研究如何用AI让WordPress更容易搭建

Automattic的公告中没有写收购金额。CEO Matt Mullenweg在自己的博客中写道，Peatling会把积累的经验带到WordPress.com等产品中，但没有给出时间。

## Miles是什么，以及目前还做不到什么

Miles可以根据创意、客户需求资料、现有网站或品牌素材提出设计方案，并导出为WordPress区块主题。官网称，从创意到定制区块主题用不到十五分钟。这个时间是Miles自己的说法，页面没有说明测算方法。

### 流程与使用场所

流程分为四个阶段：提供素材并生成网站需求说明（brief）、从多个设计方向中选一个、继续打磨、导出为区块主题。最先出现的是供查看的静态设计，选择“开始编辑”后，才会转换为可编辑的WordPress首页和区块主题的基础。据官方FAQ，其余页面和功能由“Site Plan”管理。

使用场所有三种：与线上网站隔离的设计沙盒、在开发用或测试用网站后台中使用的Miles插件，以及与编程代理搭配使用。使用插件时，会为支持的编辑创建还原点，受保护的网站在上线前需要经过批准。

### 官方写明的限制

- AI的输出需要人工确认
- 可自动构建的功能从联系表单、咨询表单开始。商店、预约、会员等功能需要另行设置和确认

我们能确认的Miles官方页面均为英文，没有找到支持日语的说明。

## 目前能用的功能与尚不能用的功能

结论是：Miles现在就可以试用，但在我们找到的官方信息中，没有整合进WordPress.com以及自动构建WooCommerce购物功能的内容。整理如下（截至2026年12月14日）。

| 功能 | 状况 | 官方信息可确认的内容 |
|---|---|---|
| Miles（独立使用） | 可用 | 可从官网使用，有免费方案 |
| Miles整合进WordPress.com | 未写明时间 | Mullenweg的博客写到会把成果带到WordPress.com等产品，但没有日期 |
| 用Miles搭建商店 | 不在自动构建范围内 | 官方FAQ写明商店需要另行设置和确认 |
| WordPress.com的AI网站构建器 | 可用（付费方案） | 需要Personal、Premium、Business、Commerce之一。据称也支持用WooCommerce创建商店 |
| WordPress.com的WordPress Agent | 可用（付费方案） | 在编辑器中协助创建页面、文字和图片 |
| WordPress.com的MCP连接 | 可用（包含免费方案在内的所有方案） | 通过MCP（AI连接其他服务的通用机制）连接ChatGPT、Claude等。AI工具的费用另计 |
| WooCommerce的MCP | 开发者预览 | 可以搜索、添加、更新商品和订单。另需MCP Adapter插件 |

WooCommerce的MCP在官方开发者文档中明确标注为“开发者预览”，规格今后可能变化。文档提示，订单等操作可能涉及个人信息，要求使用只拥有必要权限的专用用户进行连接。

WooCommerce官方博客（2025年10月）写道，已开始对接Stripe的Agentic Commerce Protocol（让AI代替用户完成购买的规范）。目前的提供情况我们没有确认到，因此不以“可以使用”为前提。

## Miles的价格与积分的估算

Miles是按积分（AI工作量的单位）计费的月付制。官方价格页面显示的内容如下（美元计价，截至2026年12月14日）。

| 方案 | 月费 | 包含积分 |
|---|---|---|
| Free | 0美元 | 起始1,500，之后每月500 |
| Pro | 39美元 | 5,000 |
| Business | 129美元 | 17,000 |
| Agency | 249美元 | 33,000（席位不限） |

有两点需要注意。Free方案的数字，价格页面写的是“起始1,500，之后每月500”，而FAQ写的是“每月1,500”，两处表述不一致，注册前请确认最新的显示。另外，Automattic的公告也没有写收购后价格是否会变化。

### 估算示例：积分能做多少事

价格页面给出了各项工作所需积分的大致数字：提问约3，编辑1次约90，制作1个页面约250，包含修改在内的多页面完整网站约2,000。用各方案的月积分除以这些数字，得到下面的示例。这是根据官方估算算出的示例，实际消耗会因内容而异。

| 方案 | 积分 | 制作页面（约250） | 编辑（约90） | 完整网站（约2,000） |
|---|---|---|---|---|
| Free（第2个月起） | 500 | 约2页 | 约5次 | 不够 |
| Pro | 5,000 | 约20页 | 约55次 | 约2.5个网站 |

价格页面的估算中，没有写制作多语言页面时的消耗量。增加语言后消耗量会增加多少，我们没有确认到。

## 用WooCommerce搭建时，Miles不负责的部分

跨境电商网站所需的多语言、多币种、支付和获客中，Miles官方页面能确认的功能只有设计的制作与编辑，以及联系表单。其余部分要靠WooCommerce或其他工具来完善。

### 多语言

WooCommerce支持翻译文件。设置网站语言后，如果有对应的翻译文件，商店就会以该语言显示。据官方文档，若要做成让顾客自己选择语言的店面，需要使用多语言插件。文档以Webis Multilingual for WooCommerce的步骤作为示例。

### 多币种与支付

WooCommerce官方支付服务WooPayments，可注册的国家中包含日本。据官方文档，注册后的商家可以用100多种货币，接收来自全球顾客的付款。

启用多币种功能后，顾客可以从商家设定的货币列表中选择显示价格的货币。但官方文档写明，这个功能改变的只是价格的显示方式，并不意味着可以用多种货币收款入账。入账货币是另一项设置。

WooPayments没有月费和初始费用，按每笔交易收取手续费。费率请在官方页面确认。

### 物流、税费与海外获客

我们使用的官方信息中，没有写明Miles会负责物流、税费、SEO、邮件营销等工作。

## WordPress＋Miles＋WooCommerce与Leap的比较

使用WordPress的方案，在设计和扩展上自由度高。如果希望连海外获客也一并交给AI，Leap这类一体化工具更合适。比较如下。

| 项目 | WordPress＋Miles＋WooCommerce | Leap |
|---|---|---|
| 搭建方式 | 用Miles制作设计，用WooCommerce添加商店功能。商店功能不在Miles的自动构建范围内 | 回答对话中的访谈问题，从设计模板中选择即可创建 |
| 费用 | Miles每月0至249美元。支付服务WooPayments无月费，按交易收费。主机和插件的费用因方案而异，另行产生 | 月费0至98,000日元（不含税，企业版需咨询）。跨境电商手续费为销售额的6%（含信用卡支付手续费）。截至2026年11月 |
| 多语言 | 支持翻译文件。语言切换需要多语言插件 | 语言数由方案决定（Free 1种、Starter 3种、Basic 5种、Standard 10种）。提供本地化建议和自动修改 |
| 多币种与支付 | 通过WooPayments可用100多种货币收款。多币种显示价格是另一项设置 | 美元、欧元、日元。信用卡（Visa、Mastercard）。B2B专用电商还支持银行转账和发票付款 |
| 获客功能 | Miles官方页面没有获客功能的说明 | 多语言博客自动生成（Basic及以上）、邮件营销、CRM、访问分析 |
| 可定制性 | 高。WordPress.com表示付费方案可使用60,000多个插件 | Leap较弱的项目。在对话和模板的范围内搭建 |

### 适合什么样的人

- **想精细打磨设计和功能、或已在用WordPress运营的人**：适合WordPress加Miles。商店功能、多语言和支付需要自己设计并完善
- **缺乏专业知识和人手、希望连海外获客一并交给AI的人**：适合Leap

## 日本商家需要确认的3件事

收购Miles让借助AI推进设计工作变得更容易，但仅凭这一点还无法满足跨境销售的条件。请确认以下3点。

1. **测试的地方**：不要在线上网站直接测试，使用沙盒或测试用网站，并先做好备份。价格、表单和链接要在发布前由人工检查
2. **WordPress的类型**：是WordPress.com，还是自己准备服务器的WordPress，可用的AI功能会不同。Miles插件支持哪些环境，请以官方信息为准
3. **多语言与支付**：确定翻译插件、各语言商品页面的管理方式，以及支付服务支持的国家、货币、手续费和入账货币，并逐一以官方信息确认

## 用Leap可以做什么

连获客都能交给AI的跨境电商工具Leap，在选择语言和目标国家后，AI会提出本地化建议，并可直接修改。访问分析可以查看各国的访问量。

![Leap访问分析界面](https://res.cloudinary.com/duh6rnjba/image/upload/v1780396709/424a013d-81c9-412d-86ea-5dd63bb63738.png)

## 常见问题（FAQ）

**Q. Miles（AI设计代理）是什么？**

A. 它是专为WordPress打造的AI代理，可以设计新网站或改版现有网站，并导出为可编辑的区块主题。Automattic于2026年12月2日（当地时间）宣布收购。

**Q. Miles可以在WordPress.com上使用吗？**

A. 在我们找到的官方信息中，不能说可以。Miles可以从自己的官网使用。Automattic的公告和Mullenweg的博客，都没有写明整合进WordPress.com的时间。

**Q. 可以用Miles搭建WooCommerce网店吗？**

A. 自动构建从设计和联系表单开始。Miles官方FAQ写明，商店、预约、会员等功能需要另行设置和确认。

**Q. Miles的价格是多少？**

A. 有免费方案，付费方案为每月39美元（Pro）、129美元（Business）、249美元（Agency）。这是截至2026年12月14日价格页面的内容，收购后可能变化。

**Q. 用WooCommerce做跨境电商需要什么？**

A. 要做成多语言店面，除翻译文件外还需要多语言插件。支付方面，使用WooPayments等服务，并以官方信息确认支持的国家、货币和手续费。WooPayments可注册的国家中包含日本。

## 总结与思考

Automattic收购Miles，表明由AI制作网站结构和设计的潮流，正靠近WordPress的核心。不过目前Miles是从独立官网使用的服务，我们能确认的公告中没有写明整合进WordPress.com的时间。

值得注意的是，Miles的对象是“外观与结构”，而不是跨境电商的核心——多语言、多币种、支付、物流和获客。设计做得越快，需要花时间的地方就越会转向店面的内容，以及触达海外顾客的机制。

用WordPress深度打造，还是把一切交给一个工具，没有优劣之分，要根据自己的人手和目标来选择。建议先在免费的沙盒中试用，把仍需自己完成的工作列出来。

Leap是一款连获客都能交给AI的跨境电商工具。只需通过对话，即可完成多语言、多币种跨境电商网站的搭建，以及SEO、邮件营销等海外获客工作。

## 参考资料

- [Automattic Acquires Miles–a WordPress Design AI Agent - Automattic](https://automattic.com/2026/12/02/automattic-acquires-miles/)
- [Automattic Acquires Miles - Matt Mullenweg](https://ma.tt/2026/12/miles/)
- [Miles - Design it. Refine it. Make it real.](https://bymiles.ai/)
- [Miles - Frequently Asked Questions](https://bymiles.ai/faq/)
- [Miles - Plans & Pricing](https://bymiles.ai/plans/)
- [AI Website Builder - WordPress.com](https://wordpress.com/ai-website-builder/)
- [WordPress AI: Edit Your Site With ChatGPT, Claude, and More - WordPress.com](https://wordpress.com/ai/)
- [Model Context Protocol (MCP) Integration - WooCommerce developer docs](https://developer.woocommerce.com/docs/features/mcp/)
- [AI & Agentic Commerce in WooCommerce（2025年10月3日） - The WooCommerce Developer Blog](https://developer.woocommerce.com/2025/10/03/ai-agentic-commerce-in-woocommerce/)
- [Translating WooCommerce Documentation - WooCommerce](https://woocommerce.com/document/woocommerce-localization/)
- [WooPayments in Your Country Documentation - WooCommerce](https://woocommerce.com/document/woopayments/compatibility/countries/)
- [Multi-currency with WooPayments Documentation - WooCommerce](https://woocommerce.com/document/woopayments/currencies/multi-currency-setup/)
- [WooPayments - WooCommerce](https://woocommerce.com/products/woopayments/)
- [Automattic buys Miles, an AI design agent for WordPress sites（2026年12月3日） - Web Leveling](https://webleveling.com/blog/automattic-miles-ai-wordpress-design-agent/)
- [Automattic Acquires Miles Design Agent - App Developer Magazine](https://appdevelopermagazine.com/automattic-acquires-miles-design-agent/)
- [Automattic Buys WordPress AI Agent Miles（2026年12月3日） - webhosting.today](https://webhosting.today/2026/12/03/automattic-buys-ai-design-tool-miles-and-brings-back-its-founder/)
- [Automattic Buys Miles, an AI Design Agent for WordPress Sites - The Brief](https://www.thebrief.news/en/standard/article/49912/automattic-buys-miles-an-ai-design-agent-for-wordpress-sites)
- [AI This Week: Encryption Flaws, Safer Agents and AI Web Designers（2026年12月11日） - Trew Knowledge](https://trewknowledge.com/2026/12/11/ai-this-week-encryption-flaws-safer-agents-and-ai-web-designers)
