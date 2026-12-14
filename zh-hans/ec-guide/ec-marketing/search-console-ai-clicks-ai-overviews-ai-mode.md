---
layout: ec-guide-post.njk
title: Search Console可查看AI模式和AI Overviews的点击了｜AI展示份额的看法与跨境电商网站的应对（2026年12月）
description: 2026年12月1日，Search Console的生成式AI报告新增了AI模式和AI Overviews的点击数与点击率。本文依据官方信息，说明在哪里查看、看不到什么、展示份额怎么读、数据没有时的排查点，以及跨境电商网站按国家和页面查看的方法。
thumbnail: https://images.unsplash.com/photo-1562577309-4932fdd64cd1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80
date: 2026-12-14
topic: ec-marketing
locale: zh-hans
tags:
  - ec-guide
  - Search Console
  - AI Overviews
  - AI模式
  - AIO
  - 跨境电商
author: Leap编辑部
author_image: https://placehold.co/100x100/e2e8f0/94a3b8?text=Leap
author_bio: 电商业务专家团队
---

## 【一分钟速览】在Search Console查看AI模式和AI Overviews点击的方法

在Search Console的“生成式AI效果报告”中，现在可以查看AI Overviews和AI模式带给自家网站的点击数和点击率（CTR）。Google于2026年12月1日宣布，在原本只有展示次数的报告中新增了点击数和平均点击率。

跨境电商网站运营者需要掌握以下4点：

1. **查看位置**：在左侧菜单“效果”下方打开“生成式AI”。可按页面、国家/地区、设备、日期细分
2. **看不到的内容**：不显示单个搜索词和平均排名。Google的帮助页面也没有说明如何把AI Overviews和AI模式分开查看
3. **统计方式**：AI点击同时包含在常规“网页”搜索的数据中，把它加到常规点击数上会重复计算
4. **按主题查看**：取代搜索词的是把相近搜索归并起来的“查询组”和“展示份额”（AI展示份额），目前从部分资源开始陆续提供

本文依据Google官方信息，说明数据的看法、注意事项以及在跨境电商网站上的使用方法（截至2026年12月）。

## 2026年12月1日Search Console发生了什么变化？

Google在2026年12月1日发布了4项更新，其中最大的变化是生成式AI报告新增了点击数和平均点击率。Google表示，在AI功能中每天都有展示的网站里，有50%的网站来自AI功能的点击率高于整体搜索。

| 更新 | 内容 | 提供情况 |
|---|---|---|
| AI点击数和点击率 | 新增到搜索（AI Overviews、AI模式）和Discover的生成式AI报告 | 12月1日起 |
| AI查询组和展示份额 | 把网站出现时的搜索归并为相近查询的主题 | 从全球部分资源开始，逐步提供 |
| 平台资源的生成式AI报告 | 已验证的YouTube、Instagram、TikTok、X账号也可查看 | 12月1日起 |
| 资源组 | 把网站和平台资源的数据汇总到一个概览中 | 从部分用户开始，逐步提供 |

根据Search Console帮助，生成式AI效果报告本身已于2026年8月31日向全球所有资源发布。

## 在哪里查看AI模式和AI Overviews的点击？

在Search Console左侧菜单“效果”下方的“生成式AI”中查看。帮助页面中的正式名称是“生成式AI效果报告（搜索）”。

### 打开方式与可查看的指标

1. 在Search Console中选择要查看的网站资源
2. 在左侧菜单“效果”下方打开“生成式AI”
3. 切换图表上方的“总点击次数”“总展示次数”“平均点击率”
4. 通过图表下方的标签（页面、国家/地区、设备、日期）查看细分

| 项目 | 含义 |
|---|---|
| 点击数 | 用户从Google搜索的生成式AI功能点击进入网站的次数 |
| 展示次数 | 在生成式AI功能中向用户显示网站链接的次数 |
| 点击率 | 点击数除以展示次数 |
| 国家/地区 | 进行搜索的国家或地区 |
| 搜索类型 | 网页（基于文字），以及使用Google智能镜头等图片搜索的网页（多模态） |

报告的对象是AI Overviews和AI模式。Search Labs的实验功能，以及Gemini应用等Google搜索以外服务的数据不包含在内。

### 数据的统计规则

- **图表按资源统计**：同一条AI回答中出现两个同一网站的链接，图表只算1次展示。表格中的“页面”按页面统计，所以合计可能不一致
- **最新数据为暂定值**：数小时内可能发生变化
- **日期为太平洋时间**：可能与本地日期相差一天，按周或月查看更不容易误读
- **导出后“~”和“-”会变成0**：屏幕上这样显示的值，在下载的数据中会显示为“0”

## Search Console看不到的内容

生成式AI报告中看不到单个搜索词、平均排名和AI回答的内容。Google解释说，使用AI的搜索往往较长、偏对话式，且每一条都很独特，为了满足严格的隐私标准，无法提供单个查询。

- 单个搜索词：改为提供查询组
- 平均排名：Google的公告说明不包含
- AI Overviews与AI模式的细分：帮助页面没有说明如何分开查看
- 来自ChatGPT、Perplexity等其他AI的流量：不在统计范围内，请在自己的访问分析中查看来源
- 没有链接的提及：展示次数的定义是“显示网站链接的次数”，所以无法得知AI回答中是否出现了品牌名

## 与常规效果报告的区别｜相加会重复计算

生成式AI报告的数据是常规“效果”报告中网页搜索类型数据的一部分。帮助页面写明，生成式AI效果报告包含搜索结果效果报告中网页搜索类型的数据。不要把AI点击加到常规点击上作为总数。

### 试算示例｜算出自家的“AI占比”

下面的数字是为说明步骤而设的假设示例。在同一时间段、同一搜索类型（网页，基于文字）下打开两份报告，记下合计后相除。

| 项目 | 常规搜索（网页） | 生成式AI | 生成式AI占比 |
|---|---|---|---|
| 展示次数 | 20,000次 | 4,000次 | 4,000 ÷ 20,000 = 20% |
| 点击数 | 500次 | 60次 | 60 ÷ 500 = 12% |
| 点击率 | 500 ÷ 20,000 = 2.5% | 60 ÷ 4,000 = 1.5% | 1.5 ÷ 2.5 = 0.6倍 |

在这个示例中，点击总数是500次（不是560次）。其中60次，即12%，来自AI功能。

## AI点击率更低吗？Google的说明与各公司的报告

AI点击率比常规搜索高还是低，因网站而异。Google所说的“50%的网站更高”是按网站数量统计的比例。另一方面，多家公司公布的统计中，展示量大的网站AI点击率偏低的情况较为突出。

| 发布方 | 对象与期间 | 报告内容 |
|---|---|---|
| Pivote | 15个网站，2026年11月2日至29日 | AI功能的点击率平均为1.59%，整体搜索为2.80%（约0.6倍）。AI功能更高的只有1个网站 |
| Gladcube | 自家运营的4个网站，2026年11月12日至12月1日 | AI搜索的点击率是整体的0.7至1.5倍。约8%至22%的点击来自AI搜索 |
| StudioHawk | 30个网站的中位数，2026年8月30日至11月29日 | AI点击率为1.7%。AI在Google点击中的占比，电商网站为8.1% |

StudioHawk还报告称，商品、分类和门店页面的AI点击率约为2%，博客文章约为1%。其解读是，AI回答往往能概括整篇博客文章，而商品这类页面，回答只能指向它。这些都是少量网站的统计，所以起点是自己的报告，而不是别人的平均值。

## 跨境电商网站的AI点击看法

在跨境电商网站上，通过“国家/地区”和“页面”两个维度，可以了解AI带来的访问来自哪里。

### 按国家/地区查看

“国家/地区”标签按进行搜索的国家汇总数据。把每个目标市场的展示次数、点击数和点击率并排比较，就能看出各市场的差异。下面的数字同样是为说明读法而设的假设示例。

| 国家 | 展示次数 | 点击数 | 点击率 |
|---|---|---|---|
| 美国 | 3,000次 | 45次 | 1.5% |
| 英国 | 800次 | 8次 | 1.0% |
| 德国 | 200次 | 5次 | 2.5% |

德国的点击率看起来最高，但只有5次点击，多1次点击比例就会大幅变动。对于展示次数少的国家，拉长到按月查看更不容易误读。

### 按页面查看

“页面”标签显示AI功能所链接的每个URL的数据。在多语言网站上，比较各语言版本的URL，就能看出哪个语言版本在AI功能中被展示、被点击。

1. 查看点击数多的页面，确认是商品页、分类页还是博客居多
2. 对展示多但点击少的页面，补充仅靠AI回答无法传达的信息，例如价格条件、运费、尺码表和自有数据
3. 将同一页面与常规效果报告对照，算出点击中来自AI的比例

### 每月按相同条件记录一次

报告可通过导出按钮下载。每月在相同时间段、相同搜索类型下保存一次页面维度的表格，就可以比较改版前后。自12月9日起，在Search Analytics API中把`scope`设为`generativeAi`，也可以获取点击数、展示次数和点击率。历史数据可追溯到2026年5月18日。

## AI展示份额（展示份额）的看法

展示份额是指，针对某个查询组的AI回答中，包含至少一个指向自家网站链接的回答所占的比例。

- 位置在Search Console Insights（分析洞察）报告的“Queries leading to your site”部分，是新增的“Generative AI features”卡片
- 把相近的搜索归并为“热门”“上升趋势”“下降趋势”的查询组，并按组显示展示次数和展示份额
- 份额以0-20%到80-100%共5个区间显示，对象是展示次数超过100次的查询组
- 从全球部分资源开始陆续提供，因此你的界面上可能还没有出现

Google的指南建议，把上升趋势的查询组作为接下来创作内容的线索；如果业务核心主题的份额较低，则考虑重新审视内容。

## 数据没有出现时的排查点

1. **报告没有显示**：根据帮助页面，通常是因为该资源在生成式AI功能中获得的展示次数不足
2. **收录设置**：确认“设置”中的“搜索的生成式AI”已设为包含网站的链接和内容。如果选择排除，这些功能中就不会产生展示或流量
3. **索引与展示条件**：Google表示，要在生成式AI功能中出现，页面必须已被编入索引、能在搜索结果中显示摘要，并满足搜索技术要求
4. **查询组还没出现**：由于是逐步提供，可能出现点击数报告已可见而卡片尚未出现的情况
5. **2026年11月9日至11日**：根据Google的数据异常页面，日志错误导致这段时间生成式AI报告的展示次数偏低。把这几天算进去比较，点击率可能看起来比实际更高

## Google建议的AI搜索应对方式

Google在官方指南中表示，生成式AI功能同样适用基本的SEO。核心是创作独特、有价值的内容，并保持重要信息准确、及时更新。指南明确指出，为了在Google搜索中出现，不需要llms.txt等特殊文件或标记，不需要把内容拆成小块，也不需要为AI系统改写内容。

## 用Leap查看海外网站的访问

连获客都能交给AI的跨境电商工具Leap配有访问分析功能，可以查看各国的访问量，可用于分国家的测试营销（市场调研）。

![Leap访问分析界面](https://res.cloudinary.com/duh6rnjba/image/upload/v1780396709/424a013d-81c9-412d-86ea-5dd63bb63738.png)

## 常见问题（FAQ）

**Q. 在日本等美国以外的地区，Search Console也能看到AI Overviews和AI模式的点击吗？**

A. 可以。Google宣布，自2026年12月1日起，全球网站都能在展示次数旁看到包括AI Overviews和AI模式在内的搜索AI功能的点击数和点击率。

**Q. 可以把AI Overviews和AI模式的点击分开查看吗？**

A. 不可以。帮助页面没有说明分开查看的方法，需要按两者合计的数字来看。

**Q. 可以把生成式AI报告的点击数加到常规搜索点击数上吗？**

A. 不可以。生成式AI报告包含常规效果报告中网页搜索类型的数据，相加会重复计算。

**Q. 能知道在AI模式中带来展示的搜索词吗？**

A. 不能。出于隐私原因，Google不显示单个查询，而是改为提供查询组和展示份额，并从部分资源开始逐步提供。

**Q. AI点击率比常规搜索低吗？**

A. 因网站而异。Google表示，在AI功能中每天都有展示的网站里，有50%的网站来自AI功能的点击率更高；而另一项针对15个网站的统计显示，平均约为整体点击率的0.6倍。请在自己的报告中，以相同时间段和搜索类型进行比较。

## 总结与思考

Search Console的生成式AI报告新增了AI模式和AI Overviews的点击数与点击率。过去只能凭感觉判断“好像出现在AI回答里”，现在可以用数字确认“被展示了多少次、被点击了多少次”。

由此可见，读懂数字很重要。AI点击是常规网页搜索的一部分，不能相加。能看到的只有Google搜索的AI功能，单个关键词和其他AI都不在范围内。在跨境电商网站上，按国家、按各语言版本的页面细分查看，就能看出哪些市场产生了来自AI的访问。

本月请在相同时间段内打开两份报告，把AI占比和各页面的点击导出并记录一次。

Leap是一款连获客都能交给AI的跨境电商工具。只需通过对话，即可完成多语言、多币种跨境电商网站的搭建，以及SEO、邮件营销等海外获客工作。

## 参考资料

- [Deeper insights into your Search generative AI and property group performance in Search Console - Google Search Central Blog](https://developers.google.com/search/blog/2026/12/search-generative-ai-insights)
- [Generative AI performance data and platform properties in the Search Console API - Google Search Central Blog](https://developers.google.com/search/blog/2026/12/search-console-api-ai-platforms)
- [Build your audience and measure performance with new Search updates - Google The Keyword](https://blog.google/products-and-platforms/products/search/discovery-updates-insights/)
- [生成式AI效果报告（搜索） - Search Console帮助](https://support.google.com/webmasters/answer/16984139?hl=zh-Hans)
- [搜索的生成式AI设置 - Search Console帮助](https://support.google.com/webmasters/answer/16908024?hl=zh-Hans)
- [Search Console数据异常 - Search Console帮助](https://support.google.com/webmasters/answer/6211453?hl=zh-Hans)
- [针对Google搜索的生成式AI功能优化您的网站 - Google搜索中心](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide?hl=zh-cn)
- [サーチコンソール生成AIレポートでクリック数が計測可能に｜15サイトの実データで見る割合とCTR - Pivote](https://pivo-te.co.jp/article/1062)
- [Search ConsoleでAIのクリック率が見られるように｜自社4サイトで検証 - INSIGHT CUBE（Gladcube）](https://www.glad-cube.com/insightcube/archives/4325)
- [AI Overview and AI Mode clicks are now in Search Console - StudioHawk](https://studiohawk.com.au/blog/google-search-console-ai-click-data)
