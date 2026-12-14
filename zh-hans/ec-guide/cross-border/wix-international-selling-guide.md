---
layout: ec-guide-post.njk
title: Wix如何做海外销售｜多语言、多币种、海外发货的设置与费用
description: 仅依据Wix官方帮助中心确认的信息，整理Wix Stores海外销售的方法。包括日本无法使用Wix Payments的限制，多语言、多币种、海外发货与税费的设置步骤，所需费用，以及与Leap的比较。
thumbnail: https://images.unsplash.com/photo-1556155092-490a1ba16284?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80
date: 2026-12-14
topic: cross-border
locale: zh-hans
tags:
  - ec-guide
  - Wix
  - 跨境电商
  - 海外销售
author: Leap编辑部
author_image: https://placehold.co/100x100/e2e8f0/94a3b8?text=Leap
author_bio: 电商业务专家团队
---

## 【一分钟速览】用Wix做海外销售，需要自己设置"支付、多语言、发货"

Wix可以做海外销售。Wix Stores提供用于翻译的"Wix Multilingual"、用于显示当地货币的"多币种"功能、按国家和地区设置的配送，以及通过Avalara自动计算税费。不过，日本的用户无法使用Wix Payments，因此需要接入Stripe或PayPal等外部服务来收款。

主要注意点有3个：

1. 要接收订单，需要订阅支持收款的付费Premium套餐。
2. 只有接入Stripe或PayPal后，顾客才能用其他货币付款。
3. 多语言网站无法为每种语言显示不同的货币。

本文依据2026年12月时点的Wix官方帮助中心，整理设置步骤、费用，以及如何弥补不足。

## Wix能做海外销售吗？

可以。Wix官方页面"跨境电商"（Cross Border eCommerce）介绍了海外销售的5个方面：店铺翻译、国际支付、税费自动计算、跨境配送、网络市场对接。Wix Stores可以免费添加到网站，但要让顾客下单，必须升级到支持收款的套餐。

设置按"支付、多语言、多币种、配送、税费"的顺序进行，下文也按此顺序说明。

## 1. 支付：日本无法使用Wix Payments

日本的用户无法使用Wix自有的支付服务Wix Payments。Wix官方帮助"Wix Payments的手续费"中明确写明，目前日本用户无法使用Wix Payments。从日本做海外销售时，需要接入第三方支付服务。

| 支付服务 | Wix帮助中心的说明（2026年12月时点） |
|---|---|
| Stripe | 日本在支持国家之列。支持信用卡、借记卡、Google Pay、Apple Pay、Klarna、AliPay等（可用方式因国家而异）。支付手续费为"每笔交易2.9% + $0.30，因国家而异" |
| PayPal | 支持200多个国家。需要PayPal商家账户。交易手续费因地区而异，详情需向PayPal确认 |

使用Stripe时，Wix账户的货币必须与Stripe账户的货币一致。货币不一致时，交易可能被拒绝。

此外，Wix帮助中心还写明，经由GMO的Pay-easy（ペイジー）和便利店支付已无法设置。旧的介绍文章中列出的日本支付方式，现在可能已不能使用。请务必以Wix后台和帮助中心为准。

### 关于接收订单所需的套餐

要在Wix Stores接收订单，需要支持收款的Premium套餐。Premium套餐的价格因所在地区而异。Wix帮助中心说明提供14天全额退款保证，套餐可随时升级或降级。另外，每个Premium套餐只对一个网站有效。

本文不列出各套餐的月费，因为各介绍网站给出的数字并不一致。订阅前请在Wix的价格页面确认。

## 2. 多语言化：Wix Multilingual的使用方法

Wix Multilingual是用于以多种语言显示Wix网站的官方应用。根据Wix官方帮助，可以手动或自动将网站翻译成180多种语言。

### 设置步骤

1. 从Wix App Market将"Wix Multilingual"添加到网站。
2. 在网站后台打开"Multilingual"，选择主语言和第二语言。
3. 选择翻译方式（手动，或AI自动翻译）。
4. 在"翻译编辑器"中检查译文，并按需修改。
5. 将语言切换为"显示"，然后发布网站。

翻译完成之前，可以先将第二语言保持隐藏。

### 费用与限制

应用本身免费。机器翻译会消耗"可翻译字数"，用完后可购买翻译包（3,000字、10,000字、50,000字）。购买的字数没有有效期，但翻译包不可退款。免费字数在帮助中心的设置步骤中为5,000字，在App Market的应用页面中为3,000字，两处说明并不一致。翻译包的价格请在购买页面确认。

日常运营中需要注意：

- **主语言之后无法更改**：选定网站的主语言后，不能再改成其他语言。
- **每次更新都需要翻译**：新增的页面、元素以及主语言中的修改，不会自动同步到其他语言。可在翻译编辑器中按"未翻译""需要更新"筛选后处理。
- **机器翻译支持130多种语言**：不支持的语言需要手动翻译。
- **可按语言调整SEO**：URL结构可从子目录、子域名、语言参数3种中选择。

## 3. 多币种：显示当地货币价格，并让顾客用当地货币付款

多币种功能让顾客以本国货币查看价格，并用该货币付款。根据Wix官方帮助，多币种功能适用于符合条件的Wix Payments网站，以及接入PayPal或Stripe的网站。因此，日本的用户需要接入PayPal或Stripe。

### 设置步骤

1. 接入Wix Payments、PayPal或Stripe之一。
2. 在网站中添加"货币转换器"。
3. 在后台打开"多币种"，点击"管理货币"，添加要显示的货币。
4. 发布网站。

价格按XE的汇率自动换算，每天更新。

### 需要了解的限制

- **有些货币仅用于显示**：所接入的支付服务不支持的货币会成为"仅显示"。顾客可以看到该货币的价格，但付款仍使用网站的主货币。
- **可用货币由支付服务决定**：PayPal多币种支付可使用的货币共23种，包括日元、美元、欧元、英镑。Stripe的信用卡支付则支持包括JPY在内的100多种货币（Wix帮助中心，2026年12月时点）。
- **无法按语言设置不同货币**：多语言网站的各个语言版本不能显示各自的货币。更改网站货币后，会应用到所有语言。

Wix Payments的多币种交易会产生货币换算费（以美国为例为1%）等费用，但日本的用户无法使用Wix Payments，因此实际费用取决于Stripe或PayPal的收费标准。

## 4. 海外发货：配送地区与运费设置

新建的Wix店铺默认带有两个配送地区："本国（国内）"和"其他所有地区（海外）"，两者的初始设置都是免运费。要向海外顾客销售，需要重新设置"海外"的运费。

### 设置步骤

1. 在网站后台打开"配送管理与履约"。
2. 选择"创建配送地区"，用国家、多个国家或州、都道府县等创建地区（例如美国，或美国+加拿大+墨西哥）。
3. 为每个地区设置配送方式和运费。运费类型可选固定费率、按重量、按购买金额、免运费。
4. 也可以像"普通配送"和"加急"一样，提供多种配送方式。

没有设置配送规则的地区，其顾客无法在店铺购买。如果不想向海外销售，可以删除或停用"海外"地区。

也可以实时显示承运商运费。Wix官方页面介绍了Envia、Shippo、ShipStation等应用。帮助中心中的USPS实时运费计算仅限美国。能否用于从日本发货，请在各应用中确认。承运商和运费的选择方法，请参阅[海外承运商比较](/zh-hans/ec-guide/cross-border/overseas-carrier-comparison-dhl-fedex-ems/)。

## 5. 税费：用Avalara自动计算海外税率

Wix使用第三方应用Avalara自动计算税费。根据Wix帮助中心，使用Avalara后会自动应用各地区的正确税率，税率变动时网站上的税率也会自动更新。

注意事项：

- 使用Avalara不收手续费，但并非所有Premium套餐都能使用，需要包含税费自动计算功能的套餐。
- 印度、巴西等部分地区无法使用。
- 遵守税法的责任在卖家，Wix也建议咨询专业人士。

在哪些国家需要征税或登记，因国家而异。关于日本出口涉及的消费税，请参阅[跨境电商的消费税](/zh-hans/ec-guide/cross-border/cross-border-ec-consumption-tax/)。

## 用Wix做海外销售的费用

费用分为以下几项（2026年12月时点）。

| 项目 | 内容 |
|---|---|
| Premium套餐 | 接收订单所必需。价格因地区和合约期限而异。提供14天全额退款保证 |
| Wix Multilingual | 应用免费。机器翻译的可翻译字数用完后需购买翻译包 |
| 支付手续费 | 按Stripe或PayPal的收费标准。Wix帮助中心对Stripe的说明为"2.9% + $0.30，因国家而异" |
| 税费自动计算（Avalara） | 无手续费。需要支持该功能的套餐 |
| 海外运费 | 自行设置。需承担承运商的实际费用 |

## Wix与Leap的比较

Wix是在网站制作工具上加入了网店功能（Wix Stores）。海外销售所需的主要功能都已具备，但设置和运营基本由自己完成。下表中，Wix一栏为官方帮助中心确认的内容，Leap一栏为官方价格页面和功能范围（2026年12月时点）。

| 项目 | Wix | Leap |
|---|---|---|
| 月费 | 需要Premium套餐（金额请在价格页面确认） | 免费版0日元、Starter 9,800日元、Basic 39,000日元、Standard 98,000日元（不含税） |
| 手续费 | 日本无法使用Wix Payments，需承担Stripe、PayPal等的手续费 | 跨境电商为销售额的6%（含信用卡支付手续费） |
| 多语言 | 支持180多种语言。翻译和更新需自行管理 | 按套餐支持1至10种语言（Enterprise不限）。提供本地化建议和自动修正 |
| 多币种 | 接入Stripe或PayPal后可用当地货币显示和付款。无法按语言设置货币 | 美元、欧元、日元。按前一日汇率自动换算 |
| 支付 | 接入Stripe、PayPal等 | 信用卡（Visa、Mastercard）。B2B专用电商还支持银行转账和发票付款 |
| 获客功能 | 帮助中心确认到的是按语言的SEO设置 | 内置多语言博客（SEO/AIO）、多语言邮件营销、CRM和访问分析 |
| B2B支持 | 在本次查阅的官方页面中未见记载 | B2B专用购物车（按企业设定价格、报价请求） |
| 可定制性 | 可在编辑器中编辑网站设计 | 以模板和AI对话编辑为主，精细定制有限 |

如果已经用Wix运营国内网站，想直接扩展到海外，Wix比较合适。如果还希望把海外内容创作和邮件营销一并交给AI，可以考虑连获客都能交给AI的跨境电商工具Leap。

## 弥补Wix海外销售不足的方法

Wix的多语言和多币种功能，是让海外顾客"能够购买"的功能。让海外顾客"找到"网站，则需要另外下功夫。可以考虑以下3种方法：

1. **按语言调整SEO设置**：Wix Multilingual可以为每种语言单独调整SEO，让翻译后的页面能在当地搜索中被找到。
2. **用当地语言发布内容**：除了翻译商品页面，还要准备当地语言的文章和说明。
3. **先从一个市场试起**：先确认哪些国家和商品有反应，再扩大配送的国家范围。

## 常见问题（FAQ）

**Q. Wix可以做海外销售吗？**

A. 可以。Wix Stores提供多语言（Wix Multilingual）、多币种、按国家和地区的配送设置以及税费自动计算。接收订单需要支持收款的Premium套餐，在日本则需要接入Stripe或PayPal等支付服务。

**Q. 在日本可以使用Wix Payments吗？**

A. 不可以。Wix帮助中心写明，目前日本用户无法使用Wix Payments。在日本需要接入Stripe、PayPal、KOMOJU等第三方支付服务。

**Q. 用Wix做多语言网站需要费用吗？**

A. 添加应用是免费的。机器翻译会消耗可翻译字数，超出免费额度后需购买3,000、10,000或50,000字的翻译包。如果手动翻译，则不需要翻译包。

**Q. 可以为每种语言显示不同的货币吗？**

A. 不可以。多语言网站无法为各语言版本显示不同货币，更改网站货币会应用到所有语言。访客需要通过货币转换器自行选择货币。

**Q. 在Wix上如何设置向海外顾客发货？**

A. 在"配送管理与履约"中创建配送地区，并为各地区设置运费。新店铺已带有"海外"地区，但默认免运费，所以需要重新设置。没有规则的地区，其顾客无法购买。

## 总结与思考

Wix具备海外销售所需的支付、多语言、多币种、配送和税费功能。但日本无法使用Wix Payments、无法按语言设置货币等限制，只有阅读官方帮助中心才能发现。如果只参考旧的介绍文章，可能会按已经不能使用的支付方式来设计。

把海外销售分成"能够购买"和"被人找到"两部分来考虑，思路会更清晰。前者可以靠Wix的功能完成，后者需要持续用当地语言发布内容。请根据团队的人手和擅长的领域，决定哪些自己做、哪些交给他人。想与其他购物车比较，可以参阅[四大购物车比较](/zh-hans/ec-guide/cross-border/four-carts-cross-border-comparison/)。

Leap是一款连获客都能交给AI的跨境电商工具。只需通过对话，即可完成多语言、多币种跨境电商网站的搭建，以及SEO、邮件营销等海外获客工作。

## 参考资料


- [升级网站套餐（Wix Stores） - Wix帮助中心](https://support.wix.com/ja/article/wix-ストア：ストアのプレミアムプランをアップグレードする)
- [Wix Premium套餐价格 - Wix帮助中心](https://support.wix.com/ja/article/wix-プレミアムプランの料金)
- [Wix Payments的手续费 - Wix帮助中心](https://support.wix.com/ja/article/wix-payments-の手数料)
- [将Stripe设置为支付方式 - Wix帮助中心](https://support.wix.com/ja/article/stripe-を決済方法として設定する)
- [将PayPal接入为第三方支付服务 - Wix帮助中心](https://support.wix.com/ja/article/paypal-をサードパーティの決済代行サービスとして接続する)
- [第三方支付服务 - Wix帮助中心](https://support.wix.com/ja/third-party-payment-providers)
- [Wix Multilingual：概览 - Wix帮助中心](https://support.wix.com/ja/article/wix-multilingual-an-overview)
- [Wix Multilingual：添加与设置 - Wix帮助中心](https://support.wix.com/ja/article/wix-multilingual-adding-and-setting-up-wix-multilingual)
- [Wix Multilingual：机器翻译网站 - Wix帮助中心](https://support.wix.com/ja/article/wix-マルチリンガル：多言語サイトを機械翻訳する)
- [Wix Multilingual - Wix App Market](https://www.wix.com/app-market/web-solution/wix-multilingual)
- [多币种：概览 - Wix帮助中心](https://support.wix.com/ja/article/多通貨対応について)
- [多币种：设置多币种 - Wix帮助中心](https://support.wix.com/ja/article/多通貨対応を設定する)
- [多币种：支持的货币 - Wix帮助中心](https://support.wix.com/ja/article/多通貨対応：対応通貨)
- [Wix Stores：创建配送地区 - Wix帮助中心](https://support.wix.com/ja/article/wix-ストア：配送地域を作成する)
- [Wix Stores：在Wix应用中设置运费 - Wix帮助中心](https://support.wix.com/ja/article/wix-ストア：wix-アプリを使用して配送料を設定する)
- [Wix Stores：设置固定费率运费 - Wix帮助中心](https://support.wix.com/ja/article/wix-ストア：一律料金の配送料を設定する-429955)
- [关于税费计算自动化 - Wix帮助中心](https://support.wix.com/ja/article/税金計算の自動化について)
- [税费征收：概览 - Wix帮助中心](https://support.wix.com/ja/article/税金の徴収：概要)
- [Cross Border eCommerce: Sell Worldwide with Wix eCommerce - Wix](https://www.wix.com/ecommerce/sell/cross-border)
- [价格方案 - Leap](https://www.leap.site/ja/pricing/)
