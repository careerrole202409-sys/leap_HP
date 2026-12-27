---
layout: hp-guide-post.njk
title: "馬拉地語網站製作注意事項與完整指南"
description: "為了吸引孟買所在的馬哈拉施特拉邦使用者，本文解說天城文設計、UPI 支付支援、WhatsApp 活用、孟買伺服器選擇等必備重點。"
thumbnail: https://cdn.jsdelivr.net/npm/flag-icons@7.2.3/flags/4x3/in.svg
date: 2026-06-09
topic: multilingual
topic_label: 多語言化
locale: zh-hant
tags: ['hp-guide']
author: Leap 編輯部
author_image: https://placehold.co/100x100/e2e8f0/94a3b8?text=Leap
author_bio: "海外商務專家團隊"
---

## 0. 前言

### 進軍擁有孟買的馬哈拉施特拉邦：攻略印度第三大語言

馬拉地語是印度最大經濟城市孟買所在的「馬哈拉施特拉邦」的官方語言，母語人口約 8,300 萬，是印度第三大語言。

印度雖然通行英語，但隨著智慧型手機急速普及，以地方城市（Tier 2、Tier 3）使用者為主，用「當地母語（地方語言）」上網的族群正快速暴增。

本指南將全面解說，要吸引購買力高的馬哈拉施特拉邦使用者所必備的天城文專屬設計、在地信任的建立方式，以及印度特有的行動裝置與支付環境。

---

## 1. 掌握網路環境與當地規則

### 1-1. 直譯的陷阱與 Marathish 文化：用日常用語書寫

馬拉地語與印地語一樣，使用**「天城文（Devanagari）」**書寫。

- **直譯的陷阱（梵語化）：** 使用翻譯工具時，常會被轉換成日常生活中不會使用、源自梵語的生硬詞彙，讓當地使用者覺得「不自然、很機械」。務必請當地母語人士調整成「日常使用的自然表達」。
- **與英語並列（Hinglish/Marathish）：** 在印度的網站上，專業術語和品牌名稱通常不會硬譯成馬拉地語，而是保留英語（拉丁字母）原樣，或使用以英語為基礎的混合詞，這是普遍的文化。

### 1-2. 沒有管制、機會很多，但別忘了語言切換按鈕

印度沒有像中國那樣強力的網路審查，Google、YouTube、Meta（Facebook、Instagram、WhatsApp）等都以全球最大規模被使用。

**需要留意的技術與 UI 陷阱：**

- 只做「純」馬拉地語的網站（印度使用者會頻繁在英語與母語之間切換，沒有語言切換按鈕會覺得不方便）
- 複雜的輸入表單（使用者不喜歡輸入長篇文字，是造成跳出的主要原因）

嵌入 Google 或社群媒體完全沒有問題。反而是善用 YouTube 影片的內容，比閱讀文字更受歡迎。

### 1-3. 伺服器選孟買區域，網域建議使用 .in

伺服器與網域的選擇，會直接影響網站的顯示速度與可信度。

如果目標是馬哈拉施特拉邦（印度國內），最理想的做法是使用 AWS、Google Cloud 等的**「孟買（Mumbai）區域」伺服器**，可以獲得極快的顯示速度。至於網域，為了表明在印度國內經營業務並讓使用者安心，強烈建議取得 **`.in`** 或 **`.co.in`**。

---

## 2. 在當地受好評的內容與 SEO 對策

### 2-1. UPI 支付與當地聯絡方式是最強的信任訊號

印度消費者會非常嚴格地檢視「這家公司真的可信嗎？」，尤其對支付與個人資料的輸入特別謹慎。

- **UPI 支付與貨到付款（COD）：** 對電商網站或服務而言，支援 Google Pay、PhonePe 等「UPI（統一支付介面）」，或明確標示「貨到付款（Cash on Delivery）」，會直接影響轉換率。
- **當地聯絡方式：** 在顯眼處標示馬哈拉施特拉邦內（孟買、浦那等地）的當地辦公室地址，以及當地可以撥通的電話號碼，是最大的信任依據。

### 2-2. Google 佔 99% 市占：語音搜尋與長尾 SEO

在印度，搜尋引擎的市占率中**Google 約佔 99%**。

- **語音搜尋（Voice Search）最佳化：** 印度的地方語言使用者比起打字，更常使用智慧型手機的「語音搜尋」。在 FAQ 頁面等處，把使用者可能用口語提問的詞句（自然語言）放進標題的 SEO 做法非常有效。
- **在地化 SEO：** 針對包含「孟買」「浦那」等具體城市名稱的長尾關鍵字進行優化，有助於爭取潛在客戶。

### 2-3. 兼顧影片等豐富表現與 Core Web Vitals

印度人喜歡影片內容和豐富的圖片，但一離開孟買等大城市，網路環境（尤其是 4G/5G 的穩定性）就會參差不齊。

在採用豐富表現的同時，請徹底執行 Google 建議的顯示速度最佳化，例如將圖片改為 WebP、善用瀏覽器快取、延遲載入不必要的 JavaScript，以達到 Core Web Vitals（LCP、INP、CLS；截至 2026 年 11 月）的指標。

---

## 3. 馬拉地語網站的設計與字體正解

### 3-1. 藏紅花色與節慶元素：融入文化的設計

在印度，尤其是馬哈拉施特拉邦，網頁設計貼近當地文化與色彩感受很重要。

- **藏紅花色（橙色）與紅色：** 在印度教與馬哈拉施特拉的歷史脈絡中，這是非常吉祥、象徵活力的顏色，很適合作為強調色。
- **節慶元素：** 在排燈節（Diwali）、象神節（Ganesh Chaturthi）等當地重要節日期間，於橫幅或網站的一部分加入節慶氛圍的設計，互動率會大幅提升。

### 3-2. 天城文的行距設定是最重要的課題

在馬拉地語（天城文）的網頁設計中，**調整「字高（Line Height）」是最重要的技術重點**。

天城文在基本字母的「上方」與「下方」都會附上母音符號（Matra）。如果沿用與英語相同的行距（line-height），就會出現**上一行的符號與下一行的符號重疊、文字無法閱讀**的嚴重版面問題。請確保行距比歐文更寬鬆（1.5～1.6 以上）。

建議的 CSS 字體與行距設定：
```
font-family: 'Mukta', 'Noto Sans Devanagari', sans-serif;
line-height: 1.6;
```

「Mukta」是在印度開發的 Google Fonts 字體，非常受歡迎，除了能漂亮顯示天城文，也支援印尼語和英語。

### 3-3. 預設文字膨脹的彈性 UI 設計

版面設計必須以英語翻成馬拉地語時的**「文字膨脹（Text Expansion）」**為前提。

馬拉地語比英語佔用更多字寬，按鈕文字或標題常常會變成英語的 1.5 倍左右長度。請避免固定寬度的按鈕，以及高度鎖死的版面，採用能隨文字量彈性延展的流動式（Flexible）UI 設計。

---

## 4. 聯絡方式與社群媒體的運用

### 4-1. WhatsApp 與 Click to Call：在印度兩者都必備

印度的商務溝通已經從電子郵件完全轉移到聊天，其中心就是**「WhatsApp」**。

- **整合 WhatsApp：** 在網站右下角放置「用 WhatsApp 詢問」的浮動按鈕，在印度市場可說是「必備」。轉換率遠高於電子郵件表單。
- **Click to Call（點擊撥號）：** 印度使用者「想直接通話確認」的需求很強，因此在手機版網站的顯眼位置，請放上點一下電話號碼就能立刻撥打的功能（`tel:` 連結）。

### 4-2. 全球最大級的行動優先市場：以 Android 為基準設計

印度是全球最大級的「行動優先」市場。從電腦連線的只限於部分 B2B 業務，若是 B2C 或一般大眾的網站，應預期 90% 以上的流量來自智慧型手機。

UI 設計請完全以智慧型手機螢幕（尤其是 Android 裝置）為基準，並考慮採用單手拇指就能輕鬆操作的導覽（例如底部導覽列）。

---

## 讓馬拉地語網站走向海外、支援多語言的做法

要讓馬拉地語網站走向海外、支援多語言，做法是與使用相同文字的印地語版、英語版分開網址，並將價格標示、支付、通關、商品標示調整為符合印度的規格（截至 2026 年 11 月）。

1. **依語言分開網址**：馬拉地語用 `mr`、印地語用 `hi`、印度用英語用 `en-IN`，並以 hreflang（指定各語言頁面的標記）互相參照。Google 是依顯示內容而非 lang 屬性來判斷語言，因此不只選單，內文也要翻譯。標題也要用與內文相同的語言和文字書寫。
2. **統一價格的數字**：本文在 Node.js 24 中傳入 1234567 盧比時，`hi-IN` 顯示為「₹12,34,567.00」，`mr-IN` 顯示為「₹१,२३४,५६७.००」，數字與千位分隔都不同。Google 的印度版資料建議使用英語數字與拉克（10 萬）的位數分隔。
3. **確認支付方式**：UPI 能否使用，要向支付公司確認。Stripe 的 UPI 支援國家中沒有日本。
4. **為購買者說明通關手續**：根據印度海關，個人以快遞進口也要課徵關稅等，且需要 Aadhaar 或護照等身分證明文件。若是商業用途，還必須有 IEC（進出口商代碼）。
5. **準備進口商品的標示**：根據日本貿易振興機構（JETRO），進口商品的零售包裝有義務標示進口商名稱、淨含量、最高零售價（MRP）等。自 2026 年 7 月起，電商業者還被要求提供能依原產國搜尋、排序進口商品的功能。是否適用，請向專家確認。

若想把製作與招攬客戶一併推進，有連招攬客戶都能交給 AI 的跨境電商工具 Leap。印度是銷售支援國家，但支付方式為信用卡，幣別為美元、歐元、日圓。

---

## 常見問題（FAQ）

**Q. 若要向印度銷售，應該先做馬拉地語還是英語的網站？**

A. 若要向全印度銷售，建議先做英語版，等到想增加馬哈拉施特拉邦的客戶時，再加上馬拉地語版。英語版也可以給印度以外國家的讀者使用。馬拉地語版若從常被瀏覽的商品頁、配送與退貨說明、結帳畫面的文字開始，就能控制翻譯的量。

---

## 5. 總結與思考

### 馬拉地語網站製作成功的檢查清單

- 是否設定了適當的「行距（line-height）」，避免天城文上下的符號重疊？
- 是否為能承受馬拉地語特有的文字膨脹的彈性 UI 設計？
- 是否有英語與馬拉地語的「語言切換開關」，讓使用者能選擇偏好的語言？
- 是否設置了降低詢問門檻的「WhatsApp 按鈕」或「撥號連結」？
- 支付是否包含 UPI，或是否明確標示地址等在地的信任依據？

要從頭建置並調整這些項目，需要印度特有的技術與文化專業知識。

Leap 是一款連招攬客戶都能交給 AI 的跨境電商工具。只要透過對話，就能完成多語言、多幣別跨境電商網站的建置，以及 SEO、電子報等海外招攬客戶的工作。

## 參考資料

- [頁面的在地化版本 - Google 搜尋中心](https://developers.google.com/search/docs/specialty/international/localized-versions?hl=ja)
- [管理多地區、多語言網站 - Google 搜尋中心](https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites?hl=ja)
- [變更 Google 搜尋結果的標題連結 - Google 搜尋中心](https://developers.google.com/search/docs/appearance/title-link?hl=ja)
- [App and website localization for Indian users (PDF) - Think with Google](https://thinkwithgoogle.com/_qs/documents/13326/App_and_website_localization_for_Indian_users.pdf)
- [cldr-json: Marathi and Hindi numbers - Unicode CLDR (GitHub)](https://github.com/unicode-org/cldr-json/tree/main/cldr-json/cldr-numbers-full/main)
- [UPI 支付 - Stripe 文件](https://docs.stripe.com/payments/upi)
- [FAQ – Import of Gifts and Personal Imports through Courier (PDF) - Chennai Customs](https://chennaicustoms.gov.in/wp-content/uploads/2025/10/Faq.pdf)
- [貿易管理制度｜印度 - 日本貿易振興機構（JETRO）](https://www.jetro.go.jp/world/asia/in/trade_02.html)
- [Legal Metrology (Packaged Commodities) Amendment Rules, 2026, The Gazette of India (PDF) - Fox Mandal](https://foxmandal.in/wp-content/uploads/2026/02/Legal-Metrology-Packaged-Commodities-Amendment-Rules-2026.pdf)
- [Web Vitals - web.dev](https://web.dev/articles/vitals)
