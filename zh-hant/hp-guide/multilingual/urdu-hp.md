---
layout: hp-guide-post.njk
title: "烏爾都語網站建置注意事項與完整指南"
description: "RTL（由右至左）版面的正確實作、Nastaliq 書法字體的設定、PTA 規範、WhatsApp Business 的運用等，針對巴基斯坦市場的烏爾都語網站重點解說。"
thumbnail: https://cdn.jsdelivr.net/npm/flag-icons@7.2.3/flags/4x3/pk.svg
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

### RTL 版面與伊斯蘭文化：烏爾都語網站的兩大陷阱

「明明做了烏爾都語網站，巴基斯坦的使用者卻完全不使用」，這種情況背後往往有容易被忽略的根本原因。

最大的陷阱是**文字的方向**。烏爾都語以阿拉伯文字為基礎，**由右至左（RTL：Right to Left）**閱讀與書寫。如果只是把一般的日文、英文網站直接翻成烏爾都語，文字的流向會相反，整個版面都會崩壞。

此外，在主要使用烏爾都語的巴基斯坦，WhatsApp 與 YouTube 擁有壓倒性的影響力，對當地獨特的行動裝置文化與伊斯蘭文化的考量，會直接影響網站的可信度。

本指南將全面解說要讓烏爾都語網站正確運作所不可或缺的技術、設計與文化面的重點。

---

## 1. 掌握網路環境與當地規範

### 1-1. Nastaliq 字體、UTF-8、dir="rtl"：最先必須完成的三項設定

烏爾都語以擴充阿拉伯文字而成的 **Nastaliq（納斯塔利克）書法字體**書寫。它與阿拉伯語、波斯語共用部分字母，但另外加入了烏爾都語特有的字母（ٹ、ڈ、ڑ、ں、ہ 等），因此直接使用阿拉伯語字體無法正確顯示。

- **務必指定 UTF-8 字元編碼：** 若沒有 `<meta charset="UTF-8">`，烏爾都語文字會顯示成亂碼。
- **設定 lang 屬性與 dir 屬性：** 指定 `<html lang="ur" dir="rtl">`，瀏覽器就能正確辨識烏爾都語的 RTL 顯示。
- **不要與阿拉伯語混淆：** 阿拉伯語（`lang="ar"`）與烏爾都語（`lang="ur"`）是不同的語言。請依內容正確使用對應的 lang 屬性。

**注意：** 以機器翻譯工具轉換為烏爾都語，常出現文法格變化與敬語表達的錯誤。尤其是商務用的禮貌表達，務必請母語人士確認。

### 1-2. RTL 版面整體反轉：只改文字仍會崩壞

烏爾都語網站最容易被忽略的技術問題，就是 **RTL（由右至左）版面**的實作。不能只改變文字方向，而必須將整個頁面的結構反轉。

**常見的實作錯誤：**

- 只對文字指定 `direction: rtl;`，導覽列與間距（padding/margin）的左右卻沒有反轉
- 圖示與箭頭（→）仍沿用 LTR 方向，在 RTL 中意思相反
- 表單輸入欄仍靠左對齊，輸入烏爾都語文字時會從右端溢出

文字方向不要用 CSS，而是以 `html` 元素的 `dir="rtl"` 指定，並將 padding、margin 的左右對調（2026 年 11 月時點）。更有效率的做法，也建議使用 CSS 的邏輯屬性（例如 `margin-inline-start`），或能自動切換 LTR/RTL 的 **RTLCSS 函式庫**。另外，像電話號碼這種由左至右閱讀的字串，在 RTL 的文句中順序可能會錯亂，因此要用加上 `dir="ltr"` 的元素包起來（2026 年 11 月時點）。

### 1-3. PTA 規範與網路速度對策：網路普及率 46% 的市場

在巴基斯坦，負責通訊與內容管理的機構 **PTA（Pakistan Telecommunication Authority，巴基斯坦電信管理局）**會監督網頁內容。涉及伊斯蘭價值觀或批評國家的內容，可能成為管制對象。

此外，巴基斯坦 2025 年的網路普及率約為 46%，仍在發展階段，**許多地區的網路速度並不穩定**，因此頁面的顯示速度會直接影響使用者的流失率。

**建議的做法：** 基本上要將圖片壓縮為 WebP 格式，並將不必要的 JavaScript 延遲載入（Lazy Load）。伺服器設在日本或東南亞也沒有問題，但請使用從巴基斯坦連線較快的 CDN，並將頁面最佳化，讓首屏能快速顯示。導入 SSL（HTTPS 化）是必要的。

---

## 2. 當地肯定的內容與 SEO 對策

### 2-1. 「可信度」與「誠實」：依循伊斯蘭價值觀充實企業資訊

巴基斯坦的使用者非常重視網站的「可信度」與「誠實」。基於宗教與文化背景，以下幾點特別重要。

- **詳細記載企業資訊：** 明確寫出地址、電話號碼、負責人姓名等，表明這是一家「真實存在的企業」。
- **對伊斯蘭的考量：** 徹底做到清真認證（食品、藥品相關時），以及不違反伊斯蘭價值觀的表達與圖片。應避免露膚較多的照片與宗教上敏感的內容。
- **呈現實績：** 以數字呈現使用者人數與交易實績，可提高信賴感。此外，使用者的評價與推薦文（見證）對巴基斯坦的使用者非常有效。

### 2-2. 烏爾都語長尾搜尋急增：hreflang 與 Google 的運用

在巴基斯坦，Google 是搜尋引擎的主流，**針對 Google 的 SEO 對策**是基本功。近年以烏爾都語進行的長尾搜尋急速增加，充實烏爾都語內容正是吸引流量的關鍵。

- **調查烏爾都語關鍵字：** 只把英文關鍵字直接翻譯並不夠。請與母語人士一起確認當地實際是用哪些詞彙搜尋。
- **設定 hreflang 標籤：** 在烏爾都語版頁面設定 `<link rel="alternate" hreflang="ur">`，正確告知 Google 語言與地區目標。
- **運用 Google 商家檔案：** 「near me（我附近的○○）」搜尋在巴基斯坦急速增加。在商家檔案中登錄烏爾都語資訊，可大幅提升在地搜尋的曝光。

### 2-3. LCP 分數優先於 pk 網域：Core Web Vitals 對策

在巴基斯坦，`.pk` 網域能提高當地使用者的親近感與信賴感。不過，使用全球通用的 `.com` 網域也能正常營運。

重要的是頁面速度而非網域。巴基斯坦的平均行動網路速度，許多環境比日本慢，因此針對 **Core Web Vitals（尤其是 LCP：最大內容繪製）**分數的最佳化，會直接影響搜尋排名。建議註冊 Google Search Console，定期確認烏爾都語網站的索引狀況。

---

## 3. 烏爾都語網站的設計與字體正解

### 3-1. 以綠、白、金為主：巴基斯坦與伊斯蘭文化的色彩設計

在巴基斯坦與伊斯蘭文化中，顏色同樣傳達著重要的訊息。設計烏爾都語網站時，請先了解以下顏色的含意。

- **綠色（Green）：** 最重要的顏色。它是伊斯蘭教的象徵色，也用於巴基斯坦國旗。象徵「信仰」、「繁榮」與「和平」，廣受喜愛，適合作為主色。請積極運用在商務網站的強調色上。
- **白色（White）：** 巴基斯坦國旗的白色代表「與少數民族共存」，是潔淨與誠實的象徵。廣泛用作背景色，沒有負面含意。
- **金色、黃色（Gold）：** 作為高貴與富裕的象徵而受到喜愛。與綠色搭配可營造出高質感的印象。
- **紅色、黑色（Red / Black）：** 可用於強調與警示，但若在整個頁面大量使用，可能給人不祥的印象。請僅限於 CTA 按鈕等局部使用。

### 3-2. 自行代管 Noto Nastaliq Urdu：line-height 2.0 至 2.5 是必要條件

顯示烏爾都語必須指定專用字體。使用日文、英文的預設字體時，烏爾都語文字的連字（ligature）無法正確繪製，文字會散開崩壞。

建議的 CSS 字體指定：
```
font-family: "Noto Nastaliq Urdu", "Jameel Noori Nastaleeq", "Mehr Nastaliq Web", serif;
```

「Noto Nastaliq Urdu」是 Google 開發的開源字體，可作為網頁字體自行代管（放置在自己的伺服器）。烏爾都語字體的檔案往往很大，請進行只截取所用字形的**子集化（subsetting）**，將對顯示速度的影響降到最低。此外，烏爾都語文字在縱向需要較大的空間，因此將 **line-height 設為 2.0 至 2.5** 左右的寬鬆數值，會更容易閱讀。

### 3-3. RTL 行動版設計：漢堡選單的位置也放在右端

在巴基斯坦，透過智慧型手機上網的人壓倒性地多，因此**行動優先（mobile first）的設計**是絕對條件。RTL 版面的行動版顯示，在漢堡選單的位置（放在右端較自然）與捲動方向等細節上與 LTR 網站不同，請務必在智慧型手機上確認運作。

設計方向上，偏好簡潔易讀的版面。對於文字量容易偏多的烏爾都語內容，確保適當的留白（因為是 RTL，以右側留白為主）以提高易讀性很重要。此外，基於伊斯蘭文化的考量，**選用人物照片**時要格外謹慎，尤其請避免女性露膚較多的圖片。

---

## 4. 洽詢管道與社群媒體的運用

### 4-1. WhatsApp Business、YouTube、Facebook：巴基斯坦三大工具

在巴基斯坦，多數商務洽詢與洽談是透過 **WhatsApp** 進行。比起電子郵件表單，直接導向 WhatsApp 的轉換率壓倒性地高。

- **WhatsApp Business：** 這是必備的工具。請在洽詢頁面的顯眼處設置直接連到 WhatsApp Business 的連結按鈕（`https://wa.me/國碼+電話號碼`）。巴基斯坦的國碼是 **+92**。
- **YouTube：** 這是巴基斯坦觸及範圍最大的影片平台（使用者超過 5,590 萬人）。將產品說明與品牌介紹影片發布在 YouTube，並嵌入網站，是有效的做法。
- **Facebook：** 這是巴基斯坦第二大社群媒體（使用者超過 4,940 萬人）。放上企業官方 Facebook 粉絲專頁的連結，可提高當地使用者的信賴感。

### 4-2. 行動優先加字體子集化：因應巴基斯坦的通訊狀況

巴基斯坦是行動優先的社會，多數使用者不使用電腦，只用智慧型手機上網。響應式設計是必要條件。

由於許多地區的網路速度不穩定，頁面輕量化特別重要。請將圖片壓縮為 WebP 格式，首屏所需圖片以外都用 Lazy Load 延遲載入。此外，若自行代管烏爾都語字體，將字體檔案的子集化與 `font-display: swap;` 的設定搭配使用，可避免字體載入期間版面位移。

---

## 讓烏爾都語網站面向海外並支援多語言的方法

要讓烏爾都語網站面向海外並支援多語言，須與英文版等分開 URL，並依國家調整文字方向、數字寫法與通關說明（2026 年 11 月時點）。

1. **與英文版分開 URL**：巴基斯坦憲法規定烏爾都語為國語，並承認在轉換準備就緒之前，英語也可作為公務使用。Google 建議依語言分開 URL，並以 hreflang（指定各語言頁面的屬性）標示。標題也要用與本文相同的語言與文字撰寫。
2. **決定各國頁面**：烏爾都語也列在印度憲法的第八附表中。若依國家改變內容，巴基斯坦用 `ur-PK`、印度用 `ur-IN`，並另外準備給無法判定地區者使用的 `ur`。
3. **以 HTML 指定方向**：W3C（網頁標準組織）建議不要用 CSS，而以 `dir` 屬性指定方向，並以 `start`、`end` 來寫間距與文字對齊。英文的商品名稱與電話號碼，用 `dir="ltr"` 的元素包起來，標誌與照片則不反轉。佈景主題與外掛是否支援 RTL（由右至左），也要確認。
4. **依國家確認數字**：為撰寫本文，以 Node.js 24 顯示 1234567 印度盧比，`ur-PK` 為「₹1,234,567.00」，`ur-IN` 為「₹ ۱۲٬۳۴٬۵۶۷٫۰۰」，數字的形狀與位數的分隔都不同。日期的數字也會改變。
5. **向購買者說明通關**：依據 DHL 巴基斯坦，個人收件人需要身分證（CNIC）影本等，姓名必須與運單一致。依據日本貿易振興機構（JETRO），除了關稅還會課徵銷售稅等，也有禁止進口與管制的品項。

若想一併進行網站建置與海外招攬客戶，可以選擇連招攬客戶都能交給 AI 的跨境電商工具 Leap。不過，巴基斯坦不在可銷售的支援國家之列。

---

## 常見問題（FAQ）

**Q. 要銷售到巴基斯坦，應該準備烏爾都語與英語哪一種網站？**

A. 如果是尋找企業客戶，建議先從英語開始；如果是銷售給一般消費者，建議烏爾都語與英語兩種都準備。兩種都準備時，不要把原文與譯文並列在同一頁，而是分開 URL，並將內文也完整翻譯。這是因為 Google 是依據頁面上顯示的內容來判斷語言，而不是依據 lang 屬性或 URL。開始銷售之前，也請確認所使用的電商工具是否支援銷售到巴基斯坦。

---

## 5. 總結與思考

### 烏爾都語網站建置成功的檢查清單

- 是否已設定 `<html lang="ur" dir="rtl">`，並將 RTL 版面套用到整個頁面？
- 是否已自行代管並指定支援烏爾都語的字體（Noto Nastaliq Urdu 等），且 line-height 設得較寬？
- 導覽列、間距、圖示等整個頁面的版面，是否都已為 RTL 反轉？
- 是否已考量伊斯蘭文化（圖片選擇、表達方式）？
- 是否已設定 hreflang 標籤（`hreflang="ur"`）與 Google Search Console？
- 是否已在顯眼處設置直接連到 WhatsApp Business 的連結按鈕？

RTL 版面的實作需要與 LTR 網站根本不同的設計，並要求高度的技術知識。

Leap 是一款連招攬客戶都能交給 AI 的跨境電商工具。只要透過對話，就能完成多語言、多幣別跨境電商網站的建置，以及 SEO、電子報等海外招攬客戶的工作。

## 參考資料

- [Constitution of Pakistan (Article 251) - Constitute](https://www.constituteproject.org/constitution/Pakistan_2018?lang=en)
- [Constitution of India (Eighth Schedule) - Constitute](https://www.constituteproject.org/constitution/India_2016?lang=en)
- [Localized versions of your pages - Google Search Central](https://developers.google.com/search/docs/specialty/international/localized-versions?hl=ja)
- [Managing multi-regional and multilingual sites - Google Search Central](https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites?hl=ja)
- [Influencing your title links in Google Search - Google Search Central](https://developers.google.com/search/docs/appearance/title-link?hl=ja)
- [Structural markup and right-to-left text in HTML - W3C](https://www.w3.org/International/questions/qa-html-dir)
- [Inline markup and bidirectional text in HTML - W3C](https://www.w3.org/International/articles/inline-bidi-markup/)
- [RTL Guidelines - Firefox Source Docs (Mozilla)](https://firefox-source-docs.mozilla.org/code-quality/coding-style/rtl_guidelines.html)
- [Bidirectionality - Codex (Wikimedia)](https://doc.wikimedia.org/codex/main/style-guide/bidirectionality.html)
- [cldr-json: Urdu (India) numbers, version 47 - Unicode CLDR (GitHub)](https://github.com/unicode-org/cldr-json/tree/47.0.0/cldr-json/cldr-numbers-full/main/ur-IN)
- [Importing a Parcel in Pakistan? - DHL Pakistan](https://www.dhl.com/discover/en-pk/logistics-advice/import-export-advice/importing-a-parcel-in-pakistan-)
- [貿易管理制度 | 巴基斯坦 - JETRO](https://www.jetro.go.jp/world/asia/pk/trade_02.html)
- [關稅制度 | 巴基斯坦 - JETRO](https://www.jetro.go.jp/world/asia/pk/trade_03.html)
