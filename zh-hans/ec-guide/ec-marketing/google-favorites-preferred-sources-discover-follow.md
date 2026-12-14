---
layout: ec-guide-post.njk
title: 谷歌“Favorites（收藏）”是什么？首选来源与Discover关注合并，对博客和自有媒体的影响（2026年12月）
description: 谷歌于2026年12月1日发布的“Favorites”，把搜索中的“首选来源”和Discover中的“关注”合并成了一个功能。本文基于谷歌官方信息，讲解其运作方式、显示位置、按钮的添加方法，以及对多语言博客的影响。
thumbnail: https://images.unsplash.com/photo-1499750310107-5fef28a66643?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80
date: 2026-12-14
topic: ec-marketing
locale: zh-hans
tags:
  - ec-guide
  - 谷歌
  - Favorites
  - 自有媒体
  - AIO
  - 跨境电商
author: Leap编辑部
author_image: https://placehold.co/100x100/e2e8f0/94a3b8?text=Leap
author_bio: 电商业务专家团队
---

## 【一分钟速览】Favorites是“读者自己选择想多看的网站”的机制

谷歌于2026年12月1日（美国时间）发布了新功能“Favorites（收藏）”，把搜索中的“首选来源（Preferred Sources）”和Discover中的“关注”合并成了一个设置。读者把某个网站或创作者加入收藏后，这一选择会在三个地方生效：搜索的Top Stories、搜索的AI功能（AI Overviews和AI模式）以及Discover。此前已设置过首选来源或Discover关注的选择，会自动转为Favorites。

对运营自有博客的企业来说，要点有三个。

1. 加入收藏的是读者本人，企业无法自行登记自己的网站
2. 效果是“对收藏了你的读者，内容更容易显示”，并不是提高所有人看到的排名
3. 引导读者添加的按钮和链接由谷歌提供，是否设置由你决定

本文基于谷歌官方信息（截至2026年12月14日），整理其运作方式、设置方法，以及面向海外读者的多语言博客的思路。

## 谷歌的“Favorites”是什么

Favorites是一项功能：读者选出自己想多看的网站和创作者，谷歌搜索、AI功能和Discover会使用这一选择。谷歌官方博客的说明是，把“搜索中的首选来源和Discover中的关注合并为Favorites这一个简单的功能”。

### 合并了什么

合并之前，搜索和Discover的设置是分开的。合并后，一次设置会在多个位置生效。

| 项目 | 合并前 | 合并后（Favorites） |
|---|---|---|
| 搜索中的设置 | 首选来源（Preferred Sources） | 并入Favorites |
| Discover中的设置 | 关注 | 并入Favorites |
| 设置生效的位置 | 仅限各自功能内 | Top Stories、搜索的AI功能、Discover |
| 已有的设置 | - | 自动转为Favorites |

读者无需重新设置。不过，据Search Engine Roundtable报道，谷歌的负责人在12月2日表示，该功能仍在推出过程中。

### 谷歌给出的数字

谷歌表示，首选来源的使用量今年增长了7倍以上，人们点击自己所选网站的可能性是原来的2倍。这两个数字都来自谷歌，计算基准并未公开。

## Favorites会显示在哪里

Favorites的设置会用于Top Stories、AI模式和AI Overviews，以及Discover。谷歌搜索中心（Google Search Central，谷歌搜索的官方文档）对显示方式的说明如下。

- **Top Stories**：读者把网站加入收藏后，该网站的内容更容易出现在Top Stories中，并带有“Favorite”徽章
- **AI模式和AI Overviews**：网站内容更容易作为支持回答的“参考链接”出现，同样带有“Favorite”徽章。对象是把该网站设为收藏的读者
- **Discover**：根据谷歌的发布，收藏设置同样适用于Discover

支持的语言和地区也有官方说明。Top Stories在所有可使用谷歌搜索的语言中提供。AI模式和AI Overviews中，在这些功能可用的所有语言和地区，都可能显示Favorites。

### “更容易显示”的含义

搜索中心把效果限定在“收藏了该网站的用户”身上，而且只写了“更容易显示”，并没有写一定会显示。谷歌的Danny Sullivan在官方博客中，把Favorites描述为一种统一的信号，告诉搜索系统“收藏了你的人希望在结果中看到更多你的内容”。

也就是说，Favorites并不是“提高还不认识你的人看到的排名”的功能，而是“让已经喜欢你的读者更容易再次遇到你”的功能。

## 企业需要了解的三个要点

使用Favorites时，请注意以下三点。

### 1. 以域名或子域名为单位

可以被收藏的只有域名级或子域名级的网站。官方文档的示例中，`https://www.example.com/` 和 `https://code.example.com/` 符合条件，而子目录 `https://www.example.com/blog` 不符合。如果博客位于 `example.com/blog/` 这样的路径，读者收藏的是整个网站，而不是单独的博客。

### 2. 要在AI功能中显示，需要Search Console的设置

要在AI模式和AI Overviews中作为收藏显示，网站必须被包含在“Search generative AI features（搜索的生成式AI功能）”中。可以在Search Console的“设置”下的“Search generative AI”中确认。据Search Console帮助说明，“包含”是所有资源的默认设置，截至2026年8月31日，该设置已向全球所有网站推出。如果你有意选择了“排除”，网站就不会在AI功能中作为收藏显示。

### 3. 是否设置按钮由你决定

官方文档把按钮和链接定位为扩大读者群的示例，并写明“并非作为收藏显示所必需”。在设置之前，谷歌建议先在收藏工具的搜索框中输入自己的网站，确认是否能显示出来。

## “Add to favorites”按钮的添加方法

谷歌介绍了三种引导读者添加收藏的实现方式。

| 方法 | 适合的情况 | 工作量 |
|---|---|---|
| 标准JavaScript（推荐） | 可以向页面添加标签的网站 | 在HTML中添加2行 |
| 高级JavaScript | 想使用自己的设计或按钮的网站 | 需要开发 |
| 深度链接（Deeplink） | 因CMS限制等无法使用JavaScript的网站 | 文字链接或图片链接 |

### 标准JavaScript（推荐）

在HTML中添加下面两行，就会显示自动翻译成读者语言的谷歌样式按钮。读者通过按钮添加后，会回到原来的页面。

1. 在 `<head>` 中添加用于加载库的脚本
2. 在想显示按钮的位置添加按钮用的 `<div>`

```html
<script async src="https://news.google.com/swg/js/v1/publisher.js"></script>

<div google-favorites-btn></div>
```

外观和显示语言可以通过给 `div` 添加属性来调整。

- `data-theme`：`light`（默认）或 `dark`
- `data-lang`：用语言代码指定按钮的显示语言（默认按浏览器的语言设置）
- `data-label`：可选 `default`（Add to favorites）、`source`（Add source to favorites）、`creator`（Add creator to favorites）

### 深度链接

如果无法使用JavaScript，可以用下面格式的链接，把读者带到谷歌收藏工具中你的网站页面。

```
https://www.google.com/preferences/favorites?q=你的域名
```

文字链接和图片链接都可以，也可用于社交媒体帖子、邮件通讯和宣传物料（官方文档）。

### 请修改“Preferred Sources”的表述

如果使用的是旧的按钮属性 `google-add-preferred-source-btn`，无需修改代码，按钮会自动变为“Add to favorites”的表述。如果你自己设计了按钮图片，或深度链接的文案中写着“Preferred Sources”，官方文档要求改为“Add to favorites”。

## 面向海外的多语言博客该怎么想

想吸引海外读者的博客，在网站结构和与读者建立关系两个方面，都值得关注Favorites。

### 语言的结构会改变收藏的单位

多语言网站的做法主要有三种：子目录（`example.com/en/`）、子域名（`en.example.com`）和国家域名（`example.co.uk`）。由于Favorites以域名或子域名为单位，按子目录区分语言的网站，各语言的读者收藏的是同一个网站。如果用子域名或独立域名区分，收藏的单位也会按语言分开。

### 按钮的语言与邮件通讯

标准按钮会根据读者的浏览器语言自动翻译。如果想与页面语言一致，可以像 `data-lang="en"` 这样指定语言代码。深度链接也可以用在邮件通讯中，因此可以放在面向海外买家和客户的多语言邮件通讯末尾。

### 用Search Console的新指标来衡量

谷歌在同一天，即12月1日，在Search Console的生成式AI报告中加入了来自AI Overviews和AI模式的点击量和点击率。整理相似搜索的“查询组”，以及显示AI回答中包含你网站链接比例的“展示份额”，也将陆续提供（查询组将在未来几周内推出）。本文参考的官方文档中，没有介绍查看有多少读者收藏了你网站的方法。

## 对博客和自有媒体的影响，以及现在就能做的准备

Favorites不会直接提高博客的排名。但读者会反复访问的媒体，更容易从中受益。

### 现在就能做的5项准备

1. **确认网站是否出现在收藏工具中**：在工具的搜索框中输入自己的域名
2. **确认Search Console的设置**：确认“设置”中的“Search generative AI”是“包含”
3. **把按钮或链接放在文章末尾和邮件通讯里**：适合刚读完文章的读者
4. **修改旧表述**：如果自己做的按钮或链接中有“Preferred Sources”，改为“Add to favorites”
5. **在Search Console中查看来自AI功能的点击**：确认哪些文章能从AI回答带来访问

谷歌还宣布，把网站、社交账号和视频集中显示在搜索中的“Search profile（搜索个人资料）”，现已向全球符合条件的发布者和创作者开放。

### 文章是第一位的

读者会不会收藏，取决于他们是否想再读这个博客。面向海外读者，基础是持续用目标国家的语言，发布回答该国读者疑问的文章。

连获客都能交给AI的跨境电商工具Leap，只需选择语言和目标国家，AI就会通过对话生成多语言博客文章（SEO/AIO）。此外，访问分析可以按国家查看网站的访问情况，因此可以一边看哪个国家的读者在访问，一边决定写什么文章。

![Leap的访问分析界面，可按国家查看访问量](https://res.cloudinary.com/duh6rnjba/image/upload/v1780396709/424a013d-81c9-412d-86ea-5dd63bb63738.png)

## 常见问题（FAQ）

**Q. 已经设置过首选来源或Discover关注的读者，需要重新设置吗？**

A. 不需要。据谷歌介绍，已在Discover中关注，或在搜索中选择过首选来源的选择，会自动变为Favorites。不过刚发布时仍在推出过程中，部分显示可能尚未统一。

**Q. 放置“Add to favorites”按钮，搜索排名会提高吗？**

A. 谷歌没有说会提高。官方文档的说明是，读者收藏你的网站后，对该读者而言，你的内容更容易出现在Top Stories中，以及AI模式和AI Overviews的参考链接里。文档也没有保证一定会显示。

**Q. 我的博客位于example.com/blog/，可以被收藏吗？**

A. 博客本身不行。只有域名级或子域名级的网站才符合条件。example.com/blog这样的子目录不在其列，因此读者收藏的是整个example.com网站。

**Q. 以前的“Preferred Sources”按钮需要改代码吗？**

A. 标准按钮（`google-add-preferred-source-btn`属性）无需修改代码，就会变为“Add to favorites”的表述。如果自己设计的按钮图片或深度链接文案中写着“Preferred Sources”，请手动改为“Add to favorites”。

## 总结与思考

Favorites把原本分散在搜索和Discover中的“想多看这个网站”的读者意愿，变成了可在Top Stories、AI功能和Discover三处使用的功能。对企业来说，重要的是：这并不是提高排名的机制，而是把与读者的关系带进谷歌界面的机制。

AI回答越多，人们在结果中遇到的来源，就越会从“谷歌选出来的某个人”，扩展到“读者自己选的某个人”。正因如此，用读者的语言、持续地提供值得收藏的博客，比以往更加重要。添加按钮只是入口。

Leap是一款连获客都能交给AI的跨境电商工具。只需通过对话，即可完成多语言、多币种跨境电商网站的搭建，以及SEO、邮件营销等海外获客工作。

## 参考资料

- [New Google Search updates for audience and AI insights - The Keyword（Google）](https://blog.google/products-and-platforms/products/search/discovery-updates-insights/)
- [Help your readers find your site through favorites in Google Search - Google Search Central](https://developers.google.com/search/docs/appearance/favorites)
- [How to be heard within the AI search conversation - Google Search Central Blog](https://developers.google.com/search/blog/2026/12/the-ai-search-conversation)
- [Optimizing your website for generative AI features on Google Search - Google Search Central](https://developers.google.com/search/docs/appearance/ai-features)
- [Search generative AI control - Search Console Help](https://support.google.com/webmasters/answer/16908024)
- [Google Favorites Combines Preferred Sources & Follow Features - Search Engine Roundtable](https://www.seroundtable.com/google-favorites-combines-preferred-sources-and-follow-42647.html)
