---
layout: ec-guide-post.njk
title: "Shopify 在 AI 代理的搜尋結果中新增付費版位｜Promoted Placements 的運作方式與店家的準備（2026 年 12 月）"
description: Shopify 在 AI 代理搜尋的商品目錄中，新增了付費刊登版位「Promoted Placements」。本文依據 Shopify 官方文件，整理開發者 0.3% 的佣金、商家額外負擔的部分、僅限美國的條件，以及僅限受邀者的開發者預覽現況，並說明日本業者現在能做的準備。
thumbnail: https://images.unsplash.com/photo-1518770660439-4636190af475?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80
date: 2026-12-08
topic: cross-border
locale: zh-hant
tags:
  - ec-guide
  - 跨境電商
  - Shopify
  - AI 代理
  - Promoted Placements
  - AI
author: Leap 編輯部
author_image: https://placehold.co/100x100/e2e8f0/94a3b8?text=Leap
author_bio: 電商專家團隊
---

## 【一分鐘速覽】Shopify 的 Promoted Placements 是什麼

Promoted Placements 是一種機制，會在 AI 代理（代替使用者尋找商品並協助購物的 AI）所搜尋的 Shopify 商品目錄「Global Catalog」的搜尋結果中，混入付費的刊登版位。這項機制刊載於 Shopify 的開發者文件，2026 年 12 月初，海外的行銷類媒體相繼報導。

- **金流**：打造 AI 代理的開發者，會就該代理帶來的購買，獲得 0.3% 的基本佣金率。若商家負擔額外費用，佣金率就會提高
- **商家的負擔**：額外費用須透過 Shopify 的廣告服務「Shop Campaigns」支付。在 Shop Campaigns 中啟用投放至其他平台後，Catalog API（向使用 Shopify 目錄的 AI 代理等對象投放）也會納入範圍
- **適用地區**：額外費用僅適用於美國的有效廣告活動，且以美元計價的商品。Shop Campaigns 的 Catalog API 投放僅限美國
- **現況**：目前是僅限受邀者的開發者預覽。Shopify 表示，費率與規格在正式開放前可能會變動

本文只整理 Shopify 官方文件能確認的內容，並說明從日本向海外銷售的業者現在可以做的準備。資訊截至 2026 年 12 月 8 日。

## Promoted Placements 的運作方式

Promoted Placements 的運作方式是：開發者在 AI 代理的搜尋中附上目錄 ID 來呼叫，Shopify 便會把付費商品混入一般搜尋結果後回傳，一旦發生購買，開發者就能獲得佣金。

### 什麼是 Global Catalog

Global Catalog 是 Shopify 向開發者公開的商品目錄，可跨 Shopify 上的商家橫向搜尋商品。AI 代理透過三項功能尋找商品：搜尋（search_catalog）、以商品 ID 取得（lookup_catalog）、取得商品詳情（get_product）。

### 付費版位混入結果的流程

1. 開發者在已儲存的目錄中，開啟「Earn commission（賺取佣金）」設定
2. 代理在搜尋時，附上該目錄的 ID
3. Shopify 回傳混合了付費商品（Promoted）與一般商品（Organic）的排序結果。付費商品附有顯示佣金率的資訊
4. 購買者會依 Shopify 回傳的網址原樣被導向商品頁面。購買成立後，開發者即可獲得佣金

付費商品的資訊中，類型一律標示為「affiliate（推薦佣金）」，一般商品則沒有這項資訊。

### 誰能拿到多少

| 項目 | 官方文件的內容 |
|---|---|
| 基本佣金率 | 適用商品購買金額的 0.3%（30bps） |
| 商家可追加的部分 | 在 Shop Campaigns 中支付追加費用後，會加在基本佣金率之上。合計佣金率以單一數字呈現，範例為 1.5% |
| 追加費用的支付條件 | 僅限購買者在 Shop（Shop 應用程式或 shop.com）完成購買時 |
| 追加費用的適用對象 | 僅限美國有效廣告活動中、以美元計價的商品 |
| 購物車與結帳 API | 從 Shopify 供代理使用的購物車、結帳功能開始的購買，只適用基本佣金率 |
| 佣金適用的商品 | 已購買訂單中，在 Global Catalog 可購買的適用商品全部，並非只有被點擊的商品 |
| 歸因方式 | 以最後一次非直接點擊為準，期間為 7 天 |
| 付款 | 每月一次，透過 Shopify 的合作夥伴付款機制支付。購買需經過 Shopify 確認的保留期間後才會確定 |
| 不適用的商品 | 在 Shopify 以外銷售的商品，不會成為付費版位，也不會產生佣金 |
| 不計佣金的情形 | 已取消、退貨、退款的訂單，不正當的流量，開發者本人或關係人的購買，網址參數消失或遭更改的購買 |

在有追加費用的商品上，Shopify 回傳的商品網址不會指向商家的線上商店，而是指向 Shop（shop.com）的頁面。開發者被要求不得更改該網址，須原樣使用。

### 對開發者的揭露要求

Shopify 要求開發者做到以下三點。

- 告知使用者可能會獲得佣金
- 讓付費版位能與一般結果區分開來顯示
- 不要把揭露內容埋沒在頁尾或隱私權政策之中

Shopify 提到美國 FTC（聯邦貿易委員會）的規定，以及歐盟、英國的廣告相關規定，同時表示用語與位置由開發者自行決定。

## 商家的費用：Shop Campaigns 的運作方式

商家負擔的費用，是在 Shop Campaigns（Shopify 的按成效付費廣告服務）中，訂單成立時所支付的顧客獲取成本（CAC）。商家不會另外收到名為 Promoted Placements 的費用帳單。

從 Shopify 說明中心能確認的主要條件如下。

| 項目 | 內容 |
|---|---|
| 計費方式 | 按成效付費。顧客看過廣告後使用優惠或下單時才會計費。單筆金額可能高於或低於設定的平均值，但平均值會趨近設定金額 |
| 預算 | 設定每日預算。未用完的部分會在週日至週六的一週內結轉，每週付款上限為每日預算的 7 倍 |
| 退款、取消 | 即使訂單被取消或退款，顧客獲取成本也不會退還 |
| 歸因期間 | 以點擊後 7 天內的訂單為對象。停止廣告活動後，最多 7 天內仍可能收到帳單 |
| 投放至其他平台 | 屬於選填，但一旦選擇，就會投放到所有已列出的平台，無法逐一排除 |
| 支援的國家 | Catalog API、ChatGPT、Microsoft Monetize、Pinterest、Snapchat、X 僅限美國。Bing、Google、Meta 為澳洲、加拿大、英國、美國 |

需要留意的是，已啟用 Shop Campaigns 投放至其他平台的商店，可能已經在 Catalog API 上投放。若想確認，請從 Shopify 管理後台的「設定」開啟「帳單」，在帳單的「檢視費用」中查看 Shop Campaigns 的費用。

## 對日本業者有什麼意義

結論是，這不是日本業者現在就能使用的廣告功能。原因有三點。

1. **這是僅限受邀者的開發者預覽**：能參加的，是打造 AI 代理的開發者中，從候補名單獲得通知的人。在已確認的官方文件中，沒有看到商家自行申請的畫面
2. **追加費用僅限美國**：商家支付的追加費用，僅適用於美國的有效廣告活動中、以美元計價的商品。在 Shop Campaigns 投放至其他平台的項目中，Catalog API 也僅限美國
3. **日本業者能否使用，在已確認的文件中沒有記載**：說明中心並未寫明 Shop Campaigns 可使用的幣別與方案。能否使用，必須在 Shopify 管理後台與說明中心確認

另一方面，無論有沒有付費版位，讓 AI 代理找到商品的入口都已經在擴大。Shopify 在 2026 年 12 月 1 日的發表中公布，經由 AI 的訂單是前一年的 6.6 倍（[BFCM 2026 解說文章](/zh-hant/ec-guide/cross-border/shopify-bfcm-2026-results-cross-border-prep/)）。Shopify 的 Agentic storefronts（在 AI 銷售管道上販售商品的機制），在符合條件的商店中預設啟用，涵蓋 ChatGPT、Google AI 模式與 Gemini、Microsoft Copilot、Meta 的介面等。適用國家依各管道的條件而定。AI 管道的整體樣貌，已整理在 [Shopify Editions Fall '26 解說文章](/zh-hant/ec-guide/ec-marketing/shopify-editions-fall-2026-ai-agent/)中。

### 付費版位能買到排名嗎

Shopify 的文件沒有寫明佣金率較高時，搜尋結果的排名是否會上升。Shopify 只說明會把付費商品混入排序結果。能不能買到排名，官方並未說明。

## 試算範例：0.3% 佣金與顧客獲取成本的看法

這裡使用官方文件所載的條件，以假設的數字來思考。這不是實際金額，而是為了理解運作方式的範例。

### 開發者獲得的佣金

假設經由 AI 代理，成立了一筆訂單金額 200 美元的購買。

| 情況 | 佣金率 | 開發者的佣金 |
|---|---|---|
| 僅基本佣金率 | 0.3% | 0.60 美元 |
| 商家支付追加費用，且在 Shop 購買（官方文件範例的合計） | 1.5% | 3.00 美元 |

佣金率相差 1.2 個百分點，換算成金額是 2.40 美元的差距。支付追加費用的商家，為了創造這個差距，要在 Shop Campaigns 的設定中負擔費用。

### 商家的顧客獲取成本與退款

假設商家將平均顧客獲取成本設為 20 美元。點擊後 7 天內有 10 筆訂單，其中 1 筆退款。

- 10 筆訂單的費用，平均約為 200 美元（單筆金額會有高低）
- 已退款的 1 筆，其費用不會退還
- 實際留下銷售額的訂單是 9 筆，因此每筆的費用約為 22.2 美元（200 美元 ÷ 9 筆）

退貨、退款越多的商品，實質負擔就越會高於設定的顧客獲取成本。此外，這個計算不包含給開發者的 0.3% 佣金。因為 Shopify 的文件中，沒有商家須支付基本 0.3% 的記述。

## 店家的準備

即使無法使用付費版位，為了讓 AI 代理找到商品而做的準備也是一樣的。請整理好以下五點。

1. **用買家的語言具體撰寫商品資訊**：以目標國家的語言，寫出商品名稱、材質、尺寸、用途、可配送的國家、退貨條件。AI 代理比較的是商品資訊的文字，而不是橫幅圖
2. **完善商店政策**：Agentic storefronts 的說明中，列出了「服務條款」「隱私權政策」「退貨與退款政策」的設定為條件
3. **掌握退貨、退款的狀況**：說明中心寫道，Shop Campaigns 廣告的曝光範圍取決於商店的評價（依據配送速度、追蹤、送達天數、退款、取消、評論評分等），若為「Critical」則範圍會縮小。符合條件的商店，請定期查看這項數字
4. **記錄流量來源**：Shopify 的文件寫道，經由 Global Catalog 的網址會附上 `utm_source=shopify` 與 `utm_medium=catalog`。請在流量分析中確認是否有這項流量，並將付費路徑與自然路徑分開記錄。不過，在 shop.com 完成的購買，不會出現在自家商店的分析中
5. **面向 AI 代理的付費措施，先小規模嘗試**：等到可以使用時，先縮小商品範圍，並以包含退貨、退款在內的實質費用來衡量

## Leap 能做什麼

Leap 是一款連招攬客戶都能交給 AI 的跨境電商工具。選擇語言與目標國家後，AI 會提出在地化建議，並可直接修改。多語言部落格文章（SEO/AIO）也能透過對話建立。流量分析可以查看各國的訪問數，因此也能用來確認有哪些國家的訪客。

![Leap 的流量分析畫面](https://res.cloudinary.com/duh6rnjba/image/upload/v1780396709/424a013d-81c9-412d-86ea-5dd63bb63738.png)

## 常見問題（FAQ）

**Q. Shopify Promoted Placements 是什麼？**

A. 這是在 AI 代理所搜尋的 Shopify 商品目錄（Global Catalog）中，混入付費刊登版位的機制。打造 AI 代理的開發者，會就購買獲得 0.3% 的基本佣金，商家若負擔額外費用，佣金率就會提高。截至 2026 年 12 月 8 日，這是僅限受邀者的開發者預覽。

**Q. 日本業者也能把自己的商品放進付費版位嗎？**

A. 依已確認的官方文件，無法說可以。商家支付追加費用的管道是 Shop Campaigns，其 Catalog API 投放僅限美國，追加費用的適用對象僅限美國有效廣告活動中、以美元計價的商品。日本業者能否使用，官方文件並未記載。

**Q. 商家需要支付 Promoted Placements 的使用費嗎？**

A. 在已確認的官方文件中，沒有名為 Promoted Placements 的使用費。商家的費用，是在 Shop Campaigns 中訂單成立時所支付的顧客獲取成本。Shopify 的文件中，也沒有商家須支付基本 0.3% 的記述。

**Q. 提高佣金率，搜尋結果的排名會上升嗎？**

A. Shopify 的文件並未寫明排名會上升，只說明會把付費商品混入排序結果。對排名的影響，官方並未公開。

**Q. 即使無法使用付費版位，AI 代理也能找到我的商品嗎？**

A. 有可能被找到。在 Shopify 符合條件的商店中，Agentic storefronts 預設啟用，商品會顯示在 ChatGPT 或 Google 的 AI 模式等處。不過，Shopify 並不保證刊登或排名。

## 總結與思考

Promoted Placements 這項發表顯示，AI 代理的商品搜尋已從免費的入口，開始轉變為包含付費版位的場域。不過，目前仍是僅限受邀者的開發者預覽，商家支付追加費用的管道也僅限於美國的 Shop Campaigns。對日本業者而言，現在還不是編列預算的階段，而是先掌握動向的階段。

值得注意的是，追加費用的支付條件是在 Shop 完成購買。走付費版位的路徑時，購買是在 shop.com 而非自家商店完成，因此必須思考如何維繫與顧客的關係。關於這一點，Shopify 的文件並未提到顧客資料的處理方式。這是等到可以使用時需要確認的事項。

現在能做的事，無論有沒有付費版位都一樣：以目標國家的語言具體整理商品資訊、設定好政策、掌握退貨與退款的狀況、記錄流量來源。

Leap 是一款連招攬客戶都能交給 AI 的跨境電商工具。只要透過對話，就能完成多語言、多幣別跨境電商網站的建置，以及 SEO、電子報等海外招攬客戶的工作。

## 參考資料

- [Earn with promoted placements - Shopify Developer Docs](https://shopify.dev/docs/agents/catalog/promoted-placement)
- [Promoted Placements beta now includes Shop Campaigns（2026 年 10 月 27 日） - Shopify developer changelog](https://shopify.dev/changelog/posts/promoted-placements-beta-now-includes-shop-campaigns)
- [About Catalogs - Shopify Developer Docs](https://shopify.dev/docs/agents/catalog)
- [Global Catalog MCP - Shopify Developer Docs](https://shopify.dev/docs/agents/catalog/global-catalog)
- [Understanding Shop Campaigns - Shopify Help Center](https://help.shopify.com/en/manual/online-sales-channels/shop/shop-campaigns/understanding-campaigns)
- [Shop Campaigns payment - Shopify Help Center](https://help.shopify.com/en/manual/online-sales-channels/shop/shop-campaigns/payment)
- [Shop Campaigns Merchant Terms - Shopify](https://www.shopify.com/legal/shop-campaigns-merchant-terms)
- [Agentic storefronts - Shopify Help Center](https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts)
- [Shopify Adds Paid Placements to the Catalog AI Agents Search（2026 年 12 月 5 日） - The Keyword](https://www.thekeyword.co/news/shopify-catalog-promoted-placements)
- [Shopify will pay AI shopping agents commission on promoted products - Relevant Audience](https://www.relevantaudience.com/ecommerce-marketing/shopify-promoted-placements-ai-agent-commission/)
- [Shopify Now Lets Stores Pay The Company Behind Your AI Shopping Agent - No Hacks](https://nohacks.co/blog/shopify-promoted-placements-pay-ai-shopping-agents)
