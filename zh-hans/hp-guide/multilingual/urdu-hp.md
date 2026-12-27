---
layout: hp-guide-post.njk
title: 乌尔都语网站制作注意事项与完整指南
description: 详解面向巴基斯坦市场的乌尔都语网站的重点，包括RTL（从右到左）布局的正确实现、Nastaliq字体设置、PTA监管以及WhatsApp Business的运用。
thumbnail: https://cdn.jsdelivr.net/npm/flag-icons@7.2.3/flags/4x3/pk.svg
date: 2026-06-09
topic: multilingual
topic_label: 多语言化
locale: zh-hans
tags: ['hp-guide']
author: Leap编辑部
author_image: https://placehold.co/100x100/e2e8f0/94a3b8?text=Leap
author_bio: 海外业务专家团队
---

## 0. 前言

### RTL布局与伊斯兰文化：乌尔都语网站的两大陷阱

“明明做了乌尔都语网站，巴基斯坦的用户却完全不用”，这种情况背后往往有一个容易被忽视的根本原因。

最大的陷阱是**文字方向**。乌尔都语以阿拉伯文字为基础，**从右到左（RTL：Right to Left）**阅读和书写。如果只是把普通的日语或英语网站直接翻译成乌尔都语，文字的走向就会反过来，整个布局随之崩坏。

此外，在主要使用乌尔都语的巴基斯坦，WhatsApp和YouTube拥有压倒性的影响力，是否照顾到当地独特的移动使用习惯和伊斯兰文化，直接关系到网站的可信度。

本指南将全面讲解让乌尔都语网站正常运作所必须掌握的技术、设计和文化方面的要点。

---

## 1. 了解当地网络环境与规则

### 1-1. Nastaliq字体、UTF-8、dir="rtl"：必须最先完成的三项设置

乌尔都语使用在阿拉伯文字基础上扩展而成的**Nastaliq（波斯体）**书写。它与阿拉伯语、波斯语共用部分字母，但增加了乌尔都语特有的字母（如 ٹ、ڈ、ڑ、ں、ہ 等），直接使用阿拉伯语字体无法正确显示。

- **务必指定UTF-8字符编码：** 如果没有 `<meta charset="UTF-8">`，乌尔都语字符会显示为乱码。
- **同时设置lang属性和dir属性：** 写成 `<html lang="ur" dir="rtl">`，浏览器就能正确识别乌尔都语的RTL显示。
- **不要与阿拉伯语混淆：** 阿拉伯语（`lang="ar"`）与乌尔都语（`lang="ur"`）是不同的语言。请根据内容正确区分使用lang属性。

**注意：** 用机器翻译工具转换为乌尔都语时，语法上的格变化和敬语表达经常出错。尤其是商务场合的礼貌表达，必须由母语者确认。

### 1-2. 整个RTL布局的翻转：只改文字方向仍会版面错乱

乌尔都语网站最容易被忽视的技术问题，是**RTL（从右到左）布局**的实现。不能只改变文字方向，而是需要把整个页面的结构都翻转过来。

**常见的实现错误：**

- 只对文本指定了 `direction: rtl;`，导航和边距（padding/margin）的左右仍没有翻转
- 图标和箭头（→）仍按LTR方向使用，在RTL中意思正好相反
- 表单输入框仍然靠左，输入乌尔都语时文字会从右端溢出

文字方向应使用 `html` 元素的 `dir="rtl"` 来指定，而不是用CSS，同时把padding和margin的左右也互换（截至2026年11月）。更高效的做法是使用CSS逻辑属性（如 `margin-inline-start`），或能自动切换LTR/RTL的**RTLCSS库**。另外，电话号码这类从左向右读的字符串，在RTL文本中排列可能会错乱，因此要用带有 `dir="ltr"` 的元素把它们包起来（截至2026年11月）。

### 1-3. PTA监管与网速对策：互联网普及率约46%的市场

在巴基斯坦，负责通信和内容监管的机构**PTA（Pakistan Telecommunication Authority，巴基斯坦电信管理局）**会监控网络内容。涉及伊斯兰教价值观或批评国家的内容，可能成为监管对象。

此外，截至2025年，巴基斯坦的互联网普及率约为46%，仍处于发展阶段，**许多地区网速不稳定**，因此页面的显示速度会直接影响用户的流失率。

**推荐的应对方法：** 基本做法是把图片压缩为WebP格式，并对不需要的JavaScript采用延迟加载（Lazy Load）。服务器放在日本或东南亚也没有问题，但要使用从巴基斯坦访问速度快的CDN，并优化首屏使其快速显示。必须部署SSL（HTTPS化）。

---

## 2. 在当地受认可的内容与SEO对策

### 2-1. “可信度”与“诚信”：符合伊斯兰价值观的企业信息

巴基斯坦用户对网站强烈要求“可信度”和“诚信”。出于宗教和文化背景，以下几点尤为重要。

- **详细记载企业信息：** 明确写出地址、电话号码、负责人姓名等，表明这是一家“真实存在的企业”。
- **尊重伊斯兰教：** 在相关情况下（食品、药品）展示清真（Halal）认证，并确保表达和图片不违背伊斯兰价值观。应避免暴露较多肌肤的照片以及宗教上敏感的内容。
- **展示业绩：** 用数字展示用户数量和交易业绩，可以提升信赖感。另外，用户评价和推荐语（testimonial）对巴基斯坦用户非常有效。

### 2-2. 乌尔都语长尾搜索快速增长：hreflang与Google的运用

在巴基斯坦，Google是主流搜索引擎，因此**面向Google的SEO对策**是基础。近年来，乌尔都语的长尾搜索迅速增加，充实乌尔都语内容是获客的关键。

- **调研乌尔都语关键词：** 仅仅把英语关键词直接翻译是不够的。请与母语者一起确认巴基斯坦当地实际用什么词来搜索。
- **设置hreflang标签：** 在乌尔都语版页面设置 `<link rel="alternate" hreflang="ur">`，向Google正确传达语言和地区定位。
- **运用Google商家资料：** 在巴基斯坦，“near me（附近的〇〇）”搜索正在迅速增加。在商家资料中登记乌尔都语信息，可以大幅提升本地搜索中的曝光。

### 2-3. 比.pk域名更重要的是LCP得分：Core Web Vitals对策

在巴基斯坦，`.pk` 域名能让当地用户更有亲切感和信任感。不过，使用全球通用的 `.com` 域名也完全没有问题。

比域名更重要的是页面速度。巴基斯坦的平均移动网速在很多情况下比日本慢，因此针对**Core Web Vitals（尤其是LCP：最大内容绘制）**得分的优化会直接关系到搜索排名。建议注册Google Search Console，定期确认乌尔都语网站的收录情况。

---

## 3. 乌尔都语网站的设计与字体的正确做法

### 3-1. 以绿、白、金为主：巴基斯坦与伊斯兰文化的配色设计

在巴基斯坦和伊斯兰文化中，颜色也传达着重要的信息。设计乌尔都语网站时，请先了解以下颜色的含义。

- **绿色（Green）：** 最重要的颜色。它是伊斯兰教的象征色，也用于巴基斯坦国旗。象征“信仰”“繁荣”“和平”，作为主色广受喜爱。请积极把它用作商务网站的强调色。
- **白色（White）：** 巴基斯坦国旗中的白色代表“与少数民族共存”，是清洁与诚实的象征。它被广泛用作背景色，没有负面含义。
- **金色、黄色（Gold）：** 作为高贵与富足的象征而受到喜爱。与绿色搭配可以营造高品质的印象。
- **红色、黑色（Red / Black）：** 可用于强调和警示，但整页大量使用会给人不吉利的印象。请仅限于CTA按钮等局部使用。

### 3-2. 自托管Noto Nastaliq Urdu：line-height必须设为2.0～2.5

显示乌尔都语必须指定专用字体。使用面向日语、英语的默认字体时，乌尔都语字母的连字（ligature）无法正确绘制，文字会散开、变形。

推荐的CSS字体设置：
```
font-family: "Noto Nastaliq Urdu", "Jameel Noori Nastaleeq", "Mehr Nastaliq Web", serif;
```

“Noto Nastaliq Urdu”是Google开发的开源字体，可以作为网络字体自托管（放在自己的服务器上）。乌尔都语字体的文件往往较大，因此请进行只截取所用字形的**子集化**，把对显示速度的影响降到最低。另外，乌尔都语文本在纵向需要更大的空间，把**line-height设为2.0～2.5**左右的较宽数值，会更易于阅读。

### 3-3. RTL移动端设计：汉堡菜单也要放在右端

在巴基斯坦，通过智能手机上网的人占绝大多数，因此**移动优先的设计**是绝对条件。RTL布局的移动端显示，在汉堡菜单的位置（放在右端比较自然）和滚动方向等细节上与LTR网站不同，请务必在智能手机上确认运行情况。

设计方向上，简洁易读的布局更受欢迎。乌尔都语内容的文字量往往较多，因此要留出适当的空白（由于是RTL，以右侧空白为主），提高可读性。另外，从伊斯兰文化的角度出发，**选择人物照片**时要格外慎重，尤其要避免女性暴露较多的图片。

---

## 4. 联系方式与社交媒体的运用

### 4-1. WhatsApp Business、YouTube、Facebook：巴基斯坦的三大工具

在巴基斯坦，大部分商务咨询和洽谈都通过**WhatsApp**进行。与邮件表单相比，直接引导到WhatsApp的转化率要高得多。

- **WhatsApp Business：** 必备工具。请在联系页面的显眼位置设置直接链接到WhatsApp Business的按钮（`https://wa.me/国家代码+电话号码`）。巴基斯坦的国家代码是**+92**。
- **YouTube：** 巴基斯坦覆盖面最大的视频平台（用户数超过5,590万）。把产品介绍和品牌介绍视频发布到YouTube并嵌入网站，效果很好。
- **Facebook：** 巴基斯坦第二大社交媒体（用户数超过4,940万）。设置指向企业官方Facebook主页的链接，可以提升当地用户的信赖感。

### 4-2. 移动优先加字体子集化：适应巴基斯坦的网络状况

巴基斯坦是移动优先的社会，大多数用户没有电脑，只用智能手机上网。响应式设计是必备条件。

由于许多地区网速不稳定，页面轻量化尤其重要。请把图片压缩为WebP格式，除首屏所需图片外，其余都用Lazy Load延迟加载。另外，自托管乌尔都语字体时，把字体文件的子集化与 `font-display: swap;` 的设置结合起来，可以防止字体加载期间的版面偏移。

---

## 如何让乌尔都语网站面向海外并支持多语言

要让乌尔都语网站面向海外并支持多语言，就要把URL与英语版等分开，并根据不同国家调整文字方向、数字写法和清关说明（截至2026年11月）。

1. **与英语版分开URL**：巴基斯坦宪法规定国语为乌尔都语，在完成替换的准备之前也允许官方使用英语。Google建议每种语言使用单独的URL，并用hreflang（用于指定各语言页面的标记）来标示。标题也要使用与正文相同的语言和文字来写。
2. **确定各国专属页面**：乌尔都语也被列入印度宪法第八附表。如果内容因国家而异，巴基斯坦用 `ur-PK`，印度用 `ur-IN`，同时再准备一个面向无法确定地区的用户的 `ur`。
3. **用HTML指定方向**：W3C（制定网络标准的组织）建议用 `dir` 属性而不是CSS来指定方向，并用 `start`、`end` 来书写边距和文字对齐。英文商品名和电话号码要用 `dir="ltr"` 的元素包起来，徽标和照片不要翻转。还要确认主题和插件是否支持RTL（从右到左）。
4. **按国家确认数字**：本文在Node.js 24中显示1234567印度卢比时，`ur-PK` 为“₹1,234,567.00”，`ur-IN` 为“₹ ۱۲٬۳۴٬۵۶۷٫۰۰”，数字的字形和千分位的分隔方式都发生了变化。日期的数字也会改变。
5. **为购买者说明清关事宜**：据DHL巴基斯坦称，个人收件人需要提供身份证（CNIC）复印件等，姓名必须与运单一致。据日本贸易振兴机构（JETRO）称，除关税外还要缴纳销售税等，并且存在禁止进口和限制进口的品类。

如果想把网站制作和海外获客放在一起完成，可以选择连获客都能交给AI的跨境电商工具Leap。不过，巴基斯坦不在销售的支持国家之列。

---

## 常见问题（FAQ）

**Q. 向巴基斯坦销售时，应该准备乌尔都语网站还是英语网站？**

A. 如果是寻找企业客户，建议先从英语开始；如果是面向普通消费者销售，建议同时准备乌尔都语和英语两个版本。同时准备时，不要把原文和译文并排放在同一个页面上，而是分开URL并把正文也翻译出来。这是因为Google是根据页面显示的内容来判断语言的，而不是根据lang属性或URL。在开始销售之前，还请确认所使用的电商工具是否支持向巴基斯坦销售。

---

## 5. 总结与思考

### 乌尔都语网站制作成功的检查清单

- 是否已设置 `<html lang="ur" dir="rtl">`，并把RTL布局应用到整个页面？
- 是否已自托管并指定支持乌尔都语的字体（如Noto Nastaliq Urdu），并把line-height设得较宽？
- 导航、边距、图标等整个页面的布局是否都已按RTL翻转？
- 在图片选择和表达上是否已照顾到伊斯兰文化？
- 是否已设置hreflang标签（`hreflang="ur"`）和Google Search Console？
- 是否已在显眼位置设置直接链接到WhatsApp Business的按钮？

RTL布局的实现需要与LTR网站根本不同的设计，要求具备较高的技术知识。

Leap是一款连获客都能交给AI的跨境电商工具。只需通过对话，即可完成多语言、多币种跨境电商网站的搭建，以及SEO、邮件营销等海外获客工作。

## 参考资料

- [Constitution of Pakistan（第251条） - Constitute](https://www.constituteproject.org/constitution/Pakistan_2018?lang=en)
- [Constitution of India（第八附表） - Constitute](https://www.constituteproject.org/constitution/India_2016?lang=en)
- [网页的本地化版本 - Google 搜索中心](https://developers.google.com/search/docs/specialty/international/localized-versions?hl=zh-cn)
- [管理多区域和多语言网站 - Google 搜索中心](https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites?hl=zh-cn)
- [影响 Google 搜索结果中的标题链接 - Google 搜索中心](https://developers.google.com/search/docs/appearance/title-link?hl=zh-cn)
- [Structural markup and right-to-left text in HTML - W3C](https://www.w3.org/International/questions/qa-html-dir)
- [Inline markup and bidirectional text in HTML - W3C](https://www.w3.org/International/articles/inline-bidi-markup/)
- [RTL Guidelines - Firefox Source Docs（Mozilla）](https://firefox-source-docs.mozilla.org/code-quality/coding-style/rtl_guidelines.html)
- [Bidirectionality - Codex（Wikimedia）](https://doc.wikimedia.org/codex/main/style-guide/bidirectionality.html)
- [cldr-json: Urdu (India) numbers, version 47 - Unicode CLDR (GitHub)](https://github.com/unicode-org/cldr-json/tree/47.0.0/cldr-json/cldr-numbers-full/main/ur-IN)
- [Importing a Parcel in Pakistan? - DHL Pakistan](https://www.dhl.com/discover/en-pk/logistics-advice/import-export-advice/importing-a-parcel-in-pakistan-)
- [贸易管理制度 | 巴基斯坦 - 日本贸易振兴机构（JETRO）](https://www.jetro.go.jp/world/asia/pk/trade_02.html)
- [关税制度 | 巴基斯坦 - 日本贸易振兴机构（JETRO）](https://www.jetro.go.jp/world/asia/pk/trade_03.html)
