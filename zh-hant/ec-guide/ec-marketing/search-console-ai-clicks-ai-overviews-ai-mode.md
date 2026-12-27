---
layout: ec-guide-post.njk
title: "Search Console 現在可查看 AI 模式與 AI Overviews 的點擊｜AI 曝光占比的看法與跨境電商網站的因應之道（2026 年 12 月）"
description: "2026 年 12 月 1 日，Search Console 的生成式 AI 報表新增了 AI 模式與 AI Overviews 的點擊次數與點閱率。本文依據官方資訊，整理查看位置、看不到的資料、AI 曝光占比，以及數據沒有出現時的檢查重點，並說明跨境電商網站如何按國家與頁面解讀。"
thumbnail: https://images.unsplash.com/photo-1562577309-4932fdd64cd1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80
date: 2026-12-14
topic: ec-marketing
locale: zh-hant
tags:
  - ec-guide
  - Search Console
  - AI Overviews
  - AI 模式
  - AIO
  - 跨境電商
author: Leap 編輯部
author_image: https://placehold.co/100x100/e2e8f0/94a3b8?text=Leap
author_bio: 電商業務專家團隊
---

## 【一分鐘速覽】在 Search Console 查看 AI 模式與 AI Overviews 點擊的方法

在 Search Console 的「生成式 AI 成效報表」中，現在可以查看從 AI Overviews 與 AI 模式導向自家網站的點擊次數與 CTR（點閱率）。Google 於 2026 年 12 月 1 日宣布，在原本只有曝光次數的報表中，新增了點擊次數與平均 CTR。

請先掌握以下 4 個重點：

1. **查看位置**：Search Console「搜尋成效」底下的「生成式 AI」。可依頁面、國家／地區、裝置、日期查看明細
2. **看不到的資料**：不會顯示個別搜尋關鍵字與排名。AI Overviews 與 AI 模式也無法分開查看，官方說明文件中沒有相關的檢視方式
3. **計算方式**：AI 的點擊同時也包含在一般「網頁」搜尋的資料中，若與一般點擊次數相加，就會重複計算
4. **主題層級的檢視**：取代搜尋關鍵字，意思相近的搜尋會彙整為「查詢群組」，並提供「曝光占比」（AI 曝光占比），目前從部分資源開始陸續推出

本文依據 Google 的官方資訊，整理查看方式、注意事項，以及跨境電商網站的運用方法（截至 2026 年 12 月）。

## 2026 年 12 月 1 日 Search Console 有哪些變化？

Google 在 2026 年 12 月 1 日發表的更新共有 4 項，其中最大的變化是生成式 AI 報表新增了點擊次數與平均 CTR。Google 說明，在每天都有 AI 功能曝光的網站中，有 50% 的網站在 AI 功能的 CTR 高於整體搜尋。

| 更新項目 | 內容 | 提供狀況 |
|---|---|---|
| AI 的點擊次數與 CTR | 新增至搜尋（AI Overviews、AI 模式）與 Discover 的生成式 AI 報表 | 自 12 月 1 日起 |
| AI 查詢群組與曝光占比 | 將自家網站出現時的搜尋，依意思相近彙整成群組顯示 | 從全球部分資源開始陸續推出 |
| 平台資源的生成式 AI 報表 | YouTube、Instagram、TikTok、X 的已驗證帳號也能查看 | 自 12 月 1 日起 |
| 資源群組 | 將網站與平台資源的數據彙整成一份總覽 | 從部分使用者開始陸續推出 |

生成式 AI 成效報表本身已於 2026 年 8 月 31 日向全球所有資源推出。

## 在哪裡查看 AI 模式與 AI Overviews 的點擊？

AI 模式與 AI Overviews 的點擊，可在 Search Console「搜尋成效」底下的「生成式 AI」查看。在說明文件中的正式名稱為「生成式 AI 成效報表（搜尋）」。

### 開啟方式與可查看的指標

1. 在 Search Console 中選擇要查看的網站資源
2. 在左側選單的「搜尋成效」底下開啟「生成式 AI」
3. 切換圖表上方的「總點擊次數」「總曝光次數」「平均 CTR」
4. 在圖表下方的分頁（頁面、國家／地區、裝置、日期）查看明細

| 項目 | 內容 |
|---|---|
| 點擊次數 | 使用者從 Google 搜尋的生成式 AI 功能點擊進入網站的次數 |
| 曝光次數 | 在生成式 AI 功能中，向使用者顯示網站連結的次數 |
| CTR | 點擊次數除以曝光次數所得的值 |
| 國家／地區 | 進行搜尋的國家或地區 |
| 搜尋類型 | 網頁（文字型），以及使用 Google 智慧鏡頭等圖片的網頁（多模態） |

涵蓋的功能為 AI Overviews（AI 摘要）與 AI 模式。Search Labs 的實驗性功能，以及 Gemini 應用程式等非搜尋的 Google 服務資料，則不包含在內。

### 計算規則

- **圖表以資源為單位**：即使同一則 AI 回答中出現兩個同一網站的連結，圖表上仍算 1 次曝光。表格中的「頁面」是以頁面為單位，因此合計可能不一致
- **最新資料為暫時數值**：可能在數小時內變動
- **日期為太平洋時間**：可能與台灣時間相差 1 天，以週或月為單位查看，比較不容易讀錯
- **匯出後會變成「0」**：畫面上顯示的「~」或「-」，在匯出的資料中會變成「0」

## Search Console 看不到的資料

在生成式 AI 報表中，看不到個別搜尋關鍵字、排名，以及 AI 回答的內容。Google 說明，使用 AI 的搜尋多半較長、具對話性，而且每一筆都很獨特，為了符合嚴格的隱私標準，因此不提供個別查詢。

- 個別搜尋關鍵字：改為提供查詢群組
- 排名：Google 的公告說明不包含平均排名
- AI Overviews 與 AI 模式的明細：說明文件中沒有分開查看的檢視方式
- 來自 ChatGPT、Perplexity 等其他公司 AI 的流量：不在涵蓋範圍內，請用自家流量分析中的參照來源確認
- 沒有連結的提及：由於曝光次數的定義是「顯示自家網站連結的次數」，因此無法得知 AI 回答中是否提到自家品牌名稱

## 與一般搜尋成效的差異｜相加會重複計算

生成式 AI 報表的數字，是一般「搜尋成效」中網頁搜尋類型資料的一部分。說明文件指出，生成式 AI 成效報表包含搜尋結果成效報表中網頁搜尋類型的資料。因此，不能把 AI 的點擊加到一般點擊上當作總數。

### 試算範例｜算出自家的「AI 占比」

以下數字是為了示範計算步驟而假設的範例。請針對相同期間、相同搜尋類型（網頁的文字型）開啟兩份報表，記下合計值後再相除。

| 項目 | 一般搜尋（網頁） | 生成式 AI | 生成式 AI 的占比 |
|---|---|---|---|
| 曝光次數 | 20,000 次 | 4,000 次 | 4,000 ÷ 20,000 = 20% |
| 點擊次數 | 500 次 | 60 次 | 60 ÷ 500 = 12% |
| CTR | 500 ÷ 20,000 = 2.5% | 60 ÷ 4,000 = 1.5% | 1.5 ÷ 2.5 = 0.6 倍 |

在這個範例中，點擊合計為 500 次（不是 560 次）。其中 60 次，也就是 12%，可解讀為來自 AI 功能的點擊。

## AI 的點擊率比較低嗎？官方說明與各公司的報告

AI 的點擊率比一般搜尋高或低，會因網站而異。Google 說的「50% 的網站較高」，是以「網站數量」計算的比例。另一方面，在各公司公開的統計中，曝光次數較多的網站，AI 的 CTR 偏低的案例比較明顯。

| 發布單位 | 對象與期間 | 報告內容 |
|---|---|---|
| Pivote | 15 個網站，2026 年 11 月 2 日至 29 日 | AI 功能的 CTR 平均為 1.59%，整體搜尋為 2.80%（約 0.6 倍）。AI 功能較高的只有 1 個網站 |
| Gladcube | 自家營運的 4 個網站，2026 年 11 月 12 日至 12 月 1 日 | AI 搜尋的 CTR 為整體搜尋的 0.7 至 1.5 倍。約 8% 至 22% 的點擊來自 AI 搜尋 |
| StudioHawk | 30 個網站的中位數，2026 年 8 月 30 日至 11 月 29 日 | AI 的 CTR 為 1.7%。在 Google 的點擊中，AI 所占的比例在電商網站為 8.1% |

StudioHawk 也報告，商品、類別與店鋪頁面的 AI CTR 約為 2%，部落格文章約為 1%。其看法是：只看 AI 的回答就能解決問題的文章較不容易被點擊，而像商品這種作為回答指向目的地的頁面則較容易被點擊。這些都是少數網站的統計，因此重點不在其他公司的平均值，而是先從自家的報表確認。

## 跨境電商網站的 AI 點擊看法

在跨境電商網站中，從「國家／地區」與「頁面」這兩個角度，就能掌握 AI 帶來的訪客是從哪裡產生的。

### 按國家／地區查看

「國家／地區」分頁會依進行搜尋的國家彙整資料。把想銷售的各個國家的曝光次數、點擊次數與 CTR 並排，就能確認各市場的差異。以下數字同樣是為了示範讀法而假設的範例。

| 國家／地區 | 曝光次數 | 點擊次數 | CTR |
|---|---|---|---|
| 美國 | 3,000 次 | 45 次 | 1.5% |
| 英國 | 800 次 | 8 次 | 1.0% |
| 德國 | 200 次 | 5 次 | 2.5% |

德國的 CTR 看起來最高，但點擊只有 5 次，差 1 次比例就會大幅變動。曝光次數較少的國家，拉長期間、以月為單位查看，比較不容易讀錯。

### 按頁面查看

在「頁面」分頁中，可以看到成為 AI 連結目的地的各個 URL 的數字。在多語言網站中，比較各語言版本的 URL，就能確認哪個語言版本在 AI 功能中獲得曝光與點擊。

1. 先確認點擊次數較多的頁面，看看是商品頁、類別頁還是部落格較多
2. 對於曝光次數多但點擊少的頁面，補上價格條件、運費、尺寸表、自家調查等只看 AI 回答無法得知的資訊
3. 將同一個頁面與一般搜尋成效對照，算出點擊中來自 AI 的比例

### 每月以相同條件記錄一次

報表可用匯出按鈕下載。每月以相同期間、相同搜尋類型儲存一份按頁面彙整的表格，就能在改寫前後等時間點進行比較。12 月 9 日起，Search Analytics API 也可以在 `scope` 指定 `generativeAi`，取得點擊次數、曝光次數與 CTR。可回溯的過往資料到 2026 年 5 月 18 日為止。

## AI 曝光占比（曝光占比）的看法

曝光占比是指，針對某個查詢群組，在 AI 的回答中，包含至少 1 個自家網站連結的回答所占的比例。

- 位置在 Search Console Insights（洞察報表）的「Queries leading to your site」區塊中，新加入的「Generative AI features」卡片
- 將意思相近的搜尋彙整為「熱門」「上升趨勢」「下降趨勢」的群組，並依群組顯示曝光次數與占比
- 占比以 0 至 20% 到 80 至 100% 共 5 個級距的範圍顯示。對象是曝光次數超過 100 次的查詢群組
- 目前先從全球部分資源開始陸續提供，因此你的畫面上可能還沒有出現

Google 的指南建議，把上升趨勢的群組當作下一批內容的靈感，而如果核心業務主題的占比偏低，則可考慮檢視內容。

## 數據沒有出現時的檢查重點

1. **沒有顯示報表**：依說明文件，通常是因為在生成式 AI 功能中尚未獲得足夠的曝光次數
2. **刊登設定**：確認「設定」中的「搜尋的生成式 AI」是否為「在搜尋的生成式 AI 功能中包含網站的連結與內容」。若選擇「排除」，在 AI 功能中就不會有曝光或流量
3. **索引與顯示條件**：Google 說明，要在生成式 AI 功能中顯示，頁面必須已編入索引、在搜尋結果中會顯示摘要，並符合技術要求
4. **沒有出現查詢群組**：由於是陸續推出，即使看得到點擊次數報表，卡片也可能尚未出現
5. **2026 年 11 月 9 日至 11 日**：依據 Google 的資料異常頁面，因記錄錯誤，這段期間的曝光次數被記錄得偏少。若包含這段期間做比較，CTR 可能會比實際看起來更高

## Google 建議的 AI 搜尋因應之道

Google 在官方指南中說明，即使在生成式 AI 功能中，基本的 SEO 依然有效。重點是製作獨特且高價值的內容，並讓重要資訊保持正確且最新；llms.txt 等特殊檔案或標記、將內容切碎、為 AI 改寫內容，對於在 Google 搜尋中顯示並非必要，官方也已明確說明。

## 用 Leap 查看海外網站的流量

連招攬客戶都能交給 AI 的跨境電商工具 Leap，提供可查看各國訪問數的流量分析，可用於按國家進行的測試行銷（市場調查）。

![Leap 的流量分析畫面](https://res.cloudinary.com/duh6rnjba/image/upload/v1780396709/424a013d-81c9-412d-86ea-5dd63bb63738.png)

## 常見問題（FAQ）

**Q. 在台灣使用的 Search Console，也能看到 AI Overviews 與 AI 模式的點擊嗎？**

A. 可以。Google 宣布，自 2026 年 12 月 1 日起，全球網站都能將包含 AI Overviews 與 AI 模式在內的 AI 功能的點擊次數與 CTR，與曝光次數並排查看。

**Q. 能分開查看 AI Overviews 與 AI 模式的點擊嗎？**

A. 無法分開查看。官方說明文件中沒有分開查看的檢視方式，只能以兩者合併的數字來確認。

**Q. 生成式 AI 報表的點擊次數，可以加到一般搜尋的點擊次數上嗎？**

A. 請不要相加。生成式 AI 報表包含搜尋結果成效報表中網頁搜尋類型的資料，相加會造成重複計算。

**Q. 能知道在 AI 模式中顯示的搜尋關鍵字嗎？**

A. 無法得知個別搜尋關鍵字。Google 以隱私標準為由不提供個別查詢，而是從部分資源開始陸續提供查詢群組與曝光占比。

**Q. AI 的點擊率比一般搜尋低嗎？**

A. 因網站而異。Google 說明，在每天都有曝光的網站中，有 50% 的網站在 AI 功能的 CTR 較高。另一方面，也有針對 15 個網站的統計報告指出，平均約為整體搜尋的 0.6 倍。請在相同期間、相同搜尋類型下，用自家的報表比較確認。

## 總結與思考

Search Console 的生成式 AI 報表，新增了 AI 模式與 AI Overviews 的點擊次數與 CTR。從「好像有顯示在 AI 裡」的感覺，進展到可以用數字確認「顯示了幾次、被點擊了幾次」的階段。

由此可見，讀懂數字非常重要。AI 的點擊是一般網頁搜尋的一部分，不能相加。能查看的只有 Google 搜尋的 AI 功能，個別關鍵字與其他公司的 AI 都不在範圍內。在跨境電商網站中，按國家與語言的頁面分開查看，就能看出哪個市場產生了來自 AI 的訪客。

請先從本月開始，用相同期間開啟兩份報表，算出 AI 的占比，並匯出一次按頁面的點擊資料加以記錄。

Leap 是一款連招攬客戶都能交給 AI 的跨境電商工具。只要透過對話，就能完成多語言、多幣別跨境電商網站的建置，以及 SEO、電子報等海外招攬客戶的工作。

## 參考資料

- [Deeper insights into your Search generative AI and property group performance in Search Console - Google Search Central Blog](https://developers.google.com/search/blog/2026/12/search-generative-ai-insights)
- [Generative AI performance data and platform properties in the Search Console API - Google Search Central Blog](https://developers.google.com/search/blog/2026/12/search-console-api-ai-platforms)
- [Build your audience and measure performance with new Search updates - Google The Keyword](https://blog.google/products-and-platforms/products/search/discovery-updates-insights/)
- [生成式 AI 成效報表（搜尋）- Search Console 說明](https://support.google.com/webmasters/answer/16984139?hl=zh-Hant)
- [搜尋的生成式 AI 設定 - Search Console 說明](https://support.google.com/webmasters/answer/16908024?hl=zh-Hant)
- [Search Console 的資料異常 - Search Console 說明](https://support.google.com/webmasters/answer/6211453?hl=zh-Hant)
- [為 Google 搜尋的生成式 AI 功能最佳化網站 - Google 搜尋中心](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide?hl=zh-tw)
- [Search Console 生成式 AI 報表可計測點擊次數｜以 15 個網站的實際數據看占比與 CTR - Pivote](https://pivo-te.co.jp/article/1062)
- [Search Console 可查看 AI 點閱率｜以自家 4 個網站驗證 - INSIGHT CUBE（Gladcube）](https://www.glad-cube.com/insightcube/archives/4325)
- [AI Overview and AI Mode clicks are now in Search Console - StudioHawk](https://studiohawk.com.au/blog/google-search-console-ai-click-data)
