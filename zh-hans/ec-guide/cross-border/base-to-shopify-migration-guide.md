---
layout: ec-guide-post.njk
title: 从BASE迁移至Shopify！挑战越境EC与数据迁移步骤解析
description: 解析从BASE迁移至Shopify的时机判断、海外销售不可或缺的Shopify功能、商品与顾客数据的CSV迁移步骤、通过URL重定向保留SEO评价的方法，以及迁移时多语言与配送设置的注意事项。
thumbnail: https://images.unsplash.com/photo-1557838923-2985c318be48?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80
date: 2026-10-21
topic: cross-border
locale: zh-hans
tags:
  - ec-guide
  - BASE
  - Shopify
  - 迁移
  - 越境EC
author: Leap编辑部
author_image: https://placehold.co/100x100/e2e8f0/94a3b8?text=Leap
author_bio: 海外业务专家团队
---

## 【一分钟速览】迁移不是系统搬家，而是挑战越境EC的开始

搜索"从BASE迁移至Shopify"的用户，大多不只是想了解单纯的系统迁移步骤，而是希望获得一条从国内销售跃升至正式海外拓展的具体路径。本文将解析应在什么时机真正考虑从BASE迁移至Shopify、海外销售不可或缺的Shopify功能、商品与顾客数据的CSV迁移步骤、通过URL重定向保留搜索评价的方法，以及迁移时多语言与配送设置的注意事项，将其作为一条通往越境EC的路线图来呈现。

## 应在什么时机考虑从BASE迁移至Shopify

自2026年3月起，BASE已将"简单海外销售"作为所有店铺的标准功能，无需基本使用费即可接受海外买家的订单（海外售出的订单需支付订单总额（商品金额与日本国内运费）5%的使用费，以及与所用套餐信用卡支付相同的手续费，截至2026年11月）。也就是说，如果单纯只是想开始海外销售，目前阶段仅凭BASE本身也能实现。

真正值得认真考虑迁移的时机，是当经营者的需求已经超越"尝试海外销售"这一阶段，开始希望针对每个海外市场，分别打磨价格展示、语言和配送体验的时候。BASE的标准功能，是将海外发货与海外买家应对委托给代理商的设计，上手容易，但在针对当地顾客细致打磨价格展示和商品页面方面存在一定局限。Shopify则将多语言、多币种对应作为平台自身的标准功能内置其中，因此当海外销售规模达到一定程度、针对各地区进行优化投入开始具有价值时，便是考虑迁移的现实时机。

## 海外销售不可或缺的Shopify功能：Shopify Markets

在Shopify上应对越境EC时，核心功能是"Shopify Markets"。根据Shopify官方网站介绍，只需选择目标地区和商品即可创建市场，并可以预览该市场买家实际看到的商品与价格展示效果。可以将店铺本地化以匹配当地语言，使用Shopify Payments时，顾客还可以用当地货币完成结算。各市场可以使用独立的URL，也可以按子文件夹方式管理，据称这种设计可以将对SEO的影响控制在较小范围内。各市场也可以分别设置税务规则，也可以在结账时收取预估的关税与进口税（截至2026年11月）。不过，收取的只是预估金额，根据所售商品和目标国家的不同，建议另行咨询专业人士确认。

## 商品与顾客数据的CSV迁移步骤

### 商品数据的迁移

Shopify官方博客（2020年9月发布）介绍过名为"BASE店铺信息迁移App"的专用应用程序，但该应用目前已不在Shopify App Store提供（截至2026年11月）。现在迁移时，可以把商品数据整理成Shopify示例商品CSV的格式，再用CSV文件手动导入，也可以考虑使用其他迁移应用或委托Shopify合作伙伴。作为参考，专用App的基本流程如下：

1. 使用BASE自身的App功能，将店铺数据下载为CSV文件
2. 将该CSV文件原样上传至"BASE店铺信息迁移App"
3. 点击导入按钮，将数据注册到Shopify中

使用专用App时，可以按相同步骤迁移订单信息和商品分类，也可以只迁移商品信息，但库存数量、配送状态等部分项目无法迁移。另外，历史订单无法通过Shopify的标准CSV在后台直接导入。如需迁移，要使用迁移应用或API，或委托Shopify合作伙伴（截至2026年11月）。

### 顾客数据的迁移

关于顾客数据，根据Shopify官方帮助中心的说明，可以在Shopify管理后台的"顾客"页面点击"导入"，上传CSV文件进行迁移。除姓名、邮箱地址、电话号码、地址之外，还可以指定邮件营销与短信营销的接收意愿、标签等列。邮箱地址列为必填列，但其值本身可以留空。另一方面，"累计消费金额"和"累计订单数"等汇总类项目不会作为顾客信息被导入，订单信息本身也无法通过该顾客CSV进行迁移。最需要注意的一点是：顾客密码无法通过CSV迁移。迁移完成后，需要通知现有顾客重新设置密码。

## 通过URL重定向保留搜索评价

BASE店铺的页面URL，与迁移至Shopify后的URL，通常结构并不相同。如果此前被搜索引擎收录并获得排名评价的URL，在没有设置重定向的情况下发生变化，那么此前积累的搜索评价将无法延续，可能导致访问量下降。

根据Shopify官方帮助中心的说明，可以在Shopify管理后台的"内容"中打开"URL重定向"，分别指定"重定向来源（原URL）"与"重定向目标（新URL）"，即可设置301重定向。设置完成并保存后会立即生效。需要注意的是：无法为当前能正常显示页面的有效URL设置重定向，只能为已经失效、出现错误的URL设置转发；`/products`、`/collections`等固定路径无法转发；可创建的重定向数量存在上限（通常为10万条）。如果需要迁移的商品页面数量较多，不妨考虑使用第三方App来处理。

## 迁移时多语言与配送设置的注意事项

迁移过程中容易被忽略的一点，是多语言对应与配送设置。此前在BASE的"简单海外销售"中使用的海外发货机制，并不会自动延续到Shopify。需要通过Shopify Markets重新设置市场和本地化后的店铺URL。配送设置方面，国内配送与海外配送各自的配送方式和运费，也需要在Shopify管理后台重新设置。在迁移完成后正式公开店铺之前，建议先模拟海外访问时的页面显示效果，并通过测试订单进行核实。

对于从国内小规模起步的店铺而言，当真正踏入海外拓展这一新阶段时，迁移作业本身的重要性，远不及迁移完成后如何打磨多语言、多币种体验——后者才是真正决定长期成效的关键。使用连获客都能交给AI的跨境电商工具Leap等工具，可以让AI根据语言和目标国家提出本地化建议并直接修改。

## 迁移到Shopify后如何同时面向海外销售

从BASE迁移到Shopify后要面向海外销售，需要自行设置销售国家、语言、货币、关税和配送，并自行安排国际发货和客户咨询（以下内容截至2026年11月）。在BASE的"かんたん海外販売"（简易海外销售）中，国际发货、配送咨询以及退货退款都由代理商want.jp株式会社负责。

1. **销售国家**：在"简易海外销售"的订单中可以查看海外买家的国家和州/地区，先把订单较多的国家添加到Shopify的市场。由于收货地址是want.jp株式会社，买家的联系方式无法迁移。
2. **语言**：添加语言后，自带翻译的只有受支持的主题和结账页面。商品等内容要用Translate & Adapt应用或第三方翻译应用翻译。
3. **货币与支付**：通过Shopify Payments以当地货币收款时，日本店铺需支付2%的货币换算手续费，这部分会包含在展示给买家的价格中。也要确认目标市场使用的当地支付方式。
4. **关税与进口税**：可以在结账时收取预估金额。如需收取，请为商品登记HS编码（国际贸易商品分类编码）和原产国，并使用DDP（含关税的条件）运单发货。计算了关税等费用的订单会产生交易手续费（暂时为0.5%）。
5. **配送**：按国家或地区分组设置配送区域和运费，并用测试订单确认。
6. **税务与法规**：确认各国禁止进口的商品。在英国没有据点的商家直接向英国消费者销售时，应税价格不超过135英镑的商品由商家申报并缴纳VAT（增值税）。

如果想把网站搭建到海外获客一并交出去，也可以考虑连获客都能交给AI的跨境电商工具Leap。

## 常见问题（FAQ）

**Q. 从BASE迁移至Shopify，大约需要预留多长的作业周期？**

A. 这取决于商品数量、顾客数量，以及迁移后希望将多语言、多币种对应打磨到何种程度。由于"BASE店铺信息迁移App"已不再提供（截至2026年11月），需要先把商品数据整理成Shopify的CSV格式。再加上URL重定向设置、配送设置的重新配置，以及通过Shopify Markets进行的本地化作业，建议预留足够的验证时间，按计划稳步推进。

**Q. 迁移后，BASE时代的顾客能否直接在Shopify上登录？**

A. 不能。顾客数据可以通过CSV迁移，但密码无法迁移。迁移完成后，需要向现有顾客发送通知，引导其重新设置密码。

**Q. 如果没有设置URL重定向，会发生什么？**

A. 此前被搜索引擎收录并获得评价的页面URL，在迁移后可能变为不存在的页面（错误页面），导致该页面积累的搜索评价无法延续。建议优先为此前搜索流量较多的商品页面和博客文章设置重定向。

**Q. 从BASE迁移到Shopify后，国际发货需要做哪些设置？**

A. 把销售国家加入已启用的市场，并设置包含该国家的配送区域和运费。在Shopify后台的"设置"中打开"Shipping and delivery"（配送设置）即可设置（截至2026年11月）。未加入已启用市场的国家，即使设有配送区域和运费，买家也无法下单。BASE的"简易海外销售"不需要设置面向海外的配送方式，因此这是迁移后新增的工作。

## 总结与思考

"从BASE迁移至Shopify"并不仅仅是更换系统的作业，而是一项将经营重心从以国内销售为主，转向针对各海外市场精细打磨的运营方式的决策。通过CSV进行数据迁移、设置URL重定向，是迁移过程中步骤相对明确的部分；而真正重要的，是迁移完成后，借助Shopify Markets能够将海外顾客体验打磨到何种程度——这才是真正的阶段所在。将迁移本身理解为并非终点，而是正式开始打磨越境EC的起点，是让迁移真正取得成效的关键。

如果想进一步了解，也可以参考我们从越境EC应对能力角度，比较BASE、STORES、卡拉米店铺与Shopify四家服务的文章。

Leap是一款连获客都能交给AI的跨境电商工具。只需通过对话，即可完成多语言、多币种跨境电商网站的搭建，以及SEO、邮件营销等海外获客工作。

## 参考资料

- [从BASE迁移至Shopify的方法解析 - Shopify官方博客](https://www.shopify.com/jp/blog/migrate-base-to-shopify)
- [Shopify Markets - Shopify官方](https://www.shopify.com/jp/markets)
- [导入与导出顾客 - Shopify帮助中心](https://help.shopify.com/ja/manual/customers/import-export-customers)
- [管理URL重定向 - Shopify帮助中心](https://help.shopify.com/ja/manual/online-store/menus-and-links/url-redirect)
- [多语言销售的要求与注意事项（日语） - Shopify帮助中心](https://help.shopify.com/ja/manual/international/languages/requirements)
- [使用Translate & Adapt应用添加翻译（日语） - Shopify帮助中心](https://help.shopify.com/ja/manual/international/languages/translate-adapt-app)
- [以当地货币销售的手续费与费用（日语） - Shopify帮助中心](https://help.shopify.com/ja/manual/international/pricing/fees)
- [关税与进口税（日语） - Shopify帮助中心](https://help.shopify.com/ja/manual/international/duties-and-import-taxes)
- [关于"かんたん海外販売"（日语）- BASE帮助中心](https://help.thebase.in/hc/ja/articles/52804478331929)
- [网站主机迁移方法及迁移到Shopify的步骤（日语） - Shopify官方博客](https://www.shopify.com/jp/blog/migrate)
- [BASE店铺信息迁移App（日语） - Shopify App Store](https://apps.shopify.com/base?locale=ja)
- [在结账时收取国际关税和进口税（英语） - Shopify帮助中心](https://help.shopify.com/en/manual/international/duties-and-import-taxes/charging-duties)
- [在结账时收取关税和进口税的注意事项（英语） - Shopify帮助中心](https://help.shopify.com/en/manual/international/duties-and-import-taxes/considerations)
- [设置配送区域和运费（英语） - Shopify帮助中心](https://help.shopify.com/en/manual/fulfillment/setup/shipping-rates/setting-up-shipping-rates)
- [测试订单（英语） - Shopify帮助中心](https://help.shopify.com/en/manual/checkout-settings/test-orders)
- ["かんたん海外販売"订单的查看与发货方法（日语） - BASE帮助中心](https://help.thebase.in/hc/ja/articles/52804505173657)
- [BASE自3月18日起将"かんたん海外販売"设为标准功能（日语） - ネットショップ担当者フォーラム（PR TIMES）](https://netshop.impress.co.jp/r/prtimes/items/000000288.000030814)
- [用Shopify进行国际发货的方法与推荐应用（日语） - Shopify官方博客](https://www.shopify.com/jp/blog/apps-for-crossborder-ec)
- [跨境电商入门与用Shopify开展海外销售的方法（日语） - Shopify官方博客](https://www.shopify.com/jp/blog/how-to-start-ekkyoec)
- [跨境电商销售的VAT：面向欧盟与英国的出口（日语） - JETRO](https://www.jetro.go.jp/world/qa/F-220812.html)
