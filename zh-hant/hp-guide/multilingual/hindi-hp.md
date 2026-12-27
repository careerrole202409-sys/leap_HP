---
layout: hp-guide-post.njk
title: "印地語網站製作注意事項與完整指南"
description: "從天城文字體支援到行動版 SEO、WhatsApp 運用，完整解說在印度市場做出成果的技術、設計與文化重點。"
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

### 天城文字與行動裝置環境帶來的特有門檻

「明明做了印地語網站，卻完全打不動印度用戶」，這種情況並不少見。

主要原因在於，製作時忽略了**字元編碼的處理、字體的呈現、以行動裝置為主的瀏覽環境，以及印度獨特的文化脈絡**。

印地語使用天城文（Devanagari）這套獨特的文字系統，排版的處理方式與英文截然不同。此外，印度有七成以上的網路用戶是用智慧型手機上網，因此行動版最佳化是絕對必要的條件。

本指南將全面解說在印度市場做出成果所不可或缺的技術、設計與文化重點。

---

## 1. 天城文與搜尋的基本設定

### 1-1. 文字表記的選擇：正確處理 Unicode 與天城文

印地語以**天城文（Devanagari script）**書寫。它與字母文字是完全不同的文字系統，要在網頁上正確處理，需要先具備幾項重要的基本知識。

- **務必使用 Unicode：** 印地語的 Unicode 範圍是 U+0900～U+097F。過去使用的「Kruti Dev」「Shusha」「Chanakya」等舊式字體，在網頁上的相容性很低，會造成亂碼，也會讓搜尋引擎無法辨識。請將所有文字統一以 Unicode（UTF-8）管理。
- **檔案以 UTF-8 儲存：** 將 HTML 檔案的編碼設為 UTF-8，並在 HTTP 標頭中明確指定 `Content-Type: text/html; charset=utf-8`，即可避免亂碼。
- **設定 HTML 的語言屬性：** 指定 `<html lang="hi">`，瀏覽器與朗讀軟體就能將內容正確視為印地語（Google 不是依據 lang 屬性，而是依據頁面實際顯示的內容來判斷語言。2026 年 11 月時點）。

**注意：** 只用翻譯工具轉成印地語，常會讓各地區的慣用說法與敬語語氣顯得不自然。我們強烈建議請印度的母語人士做最後確認。

### 1-2. 字型的指定：排除舊式字型並正確顯示合字

天城文是子音與母音結合後會形成複雜「合字（conjunct）」的文字系統。如果字體選錯，文字就無法正確結合，顯示會變得散亂。

網站請務必指定支援天城文的網頁字體。Google 開發的**「Noto Sans Devanagari」**完整支援 Unicode，能正確呈現所有合字，是目前最推薦的網頁標準字體。它可以從 Google Fonts 免費使用，即使用戶沒有安裝該字體，瀏覽器也會自動下載並顯示。

```
font-family: 'Noto Sans Devanagari', 'Hind', sans-serif;
```

不該做的事

- 在網頁上使用 Kruti Dev、Shusha 等舊式字體（複製貼上與搜尋都無法正常運作。2026 年 11 月時點）
- 把日文或英文用的字體直接套用在印地語文字上（文字會變成豆腐字（□），或以不正確的字形顯示）

### 1-3. 搜尋相關的技術設定：hreflang、網址與語音搜尋

在印度，Google 約占搜尋引擎市占率的 98%，因此 Google 的 SEO 對策就等於印度市場的 SEO 對策。不過，印地語內容有與英文不同的技術要求。

- **設定 hreflang 屬性：** 如果同時有英文版與印地語版，請設定 `<link rel="alternate" hreflang="hi" href="...">`。這樣 Google 就能準確判斷該向哪種語言的用戶顯示哪個頁面。
- **URL 的設計：** 直接在 URL 中使用印地語的天城文（例：`/मोबाइल-फोन`）在技術上可行，但分享連結時會被編碼而難以閱讀。考量管理上的方便，採用 `/mobile-phone-hindi` 這類羅馬字 slug 是比較實際的選擇。
- **語音搜尋的因應：** 在印度，語音搜尋以每年 270% 的速度成長，印地語的語音查詢也急速增加。在內容中自然地加入口語、對話式的關鍵字，是增加語音搜尋流量的關鍵。

---

## 2. 當地肯定的內容與 SEO 對策

### 2-1. 在地化內容製作：印度用戶所要求的信任證明

印度用戶對網站要求很高的可信度證明。由於他們對詐騙網站的戒心很強，請把下列信任訊號放在顯眼的位置。

- **明示公司資訊：** 詳細載明印度的地址、電話號碼、成立年份、GST 號碼（Goods and Services Tax 號碼，印度的事業體識別號碼）等，可以證明是真實存在的企業。
- **展示獎項與認證：** 如果有 ISO 認證或業界獎項，請把標誌醒目地放在頁面上方或頁尾。
- **用數字呈現實績：** 以「導入企業數○○家」「創業○○年」「客戶滿意度○○%」等具體數字來訴求可信度，相當有效。
- **刊登顧客評價：** 印度用戶在購買或洽詢前，非常重視口碑與評價。刊登 Google 評論與真實顧客的聲音，有助於提高成交率。

### 2-2. 搜尋引擎（SEO）最佳化：七成以上用戶以手機瀏覽的行動版 SEO

印度有七成以上的網路用戶是用智慧型手機瀏覽網頁，尤其是印地語用戶族群（包含地方城市與農村地區的新用戶）幾乎只用手機上網。支援行動裝置不是「有最好」，而是「絕對必要」。

- **響應式設計：** 請採用能依螢幕大小自動調整版面的響應式設計。
- **頁面速度最佳化：** 印度有許多地區網路速度不穩，載入太慢用戶會立刻離開。圖片請壓縮為 WebP 格式，並以首屏在 3 秒內顯示為目標。
- **容易點選的 UI：** 按鈕大小請確保至少 44×44px 以上，讓手指容易操作。

Google 採用「行動優先索引」，以行動版頁面為基準決定搜尋排名。行動版最佳化在 SEO 上也會直接帶來優勢。

### 2-3. 中繼標記與結構化資料：在印地文搜尋結果中正確顯示

在 Google 獨占搜尋引擎市場的印度，並不存在像中國那樣的特殊限制。不過，針對印地語內容做 Google 搜尋最佳化時，下列幾點很重要。

- **中繼標籤支援印地語：** 將 `<title>` 標籤與 `<meta name="description">` 以印地語（天城文）撰寫，可以提升在印地語搜尋結果中的顯示品質。
- **運用結構化資料（Schema.org）：** 針對企業資訊、產品、FAQ 等設定 Schema.org 的結構化資料，比較容易顯示在 Google 的豐富搜尋結果中。
- **登錄 Google Search Console：** 請提交印地語版與英文版兩份網站地圖，並定期確認索引狀況。

---

## 3. 印地語網站的設計與字體正解

### 3-1. 色彩帶來的印象與文化意涵：印度的用色正解

顏色在印度文化中具有深刻的意義。設計印地語網站時，請先了解下列顏色的文化意涵，再決定配色。

- **藏紅花色（橘色）：** 象徵印度最神聖的顏色之一。代表「純潔」「勇氣」「希望」，也用在國旗上。適合想傳達正面印象的場合。
- **綠色（Green）：** 象徵「繁榮」「自然」「成長」。與農業、自然、健康相關的事業特別契合。
- **紅色（Red）：** 代表「活力」「熱情」「慶祝」，在婚禮與節慶相關的網站中最常使用。用在 CTA 按鈕上也很有效。
- **白色（White）：** 在印度有時會讓人聯想到「悲傷、服喪」。當作背景色沒有問題，但在慶祝、節慶相關的頁面上請避免大量使用。

### 3-2. 推薦的字體與文字大小：天城文的易讀性設定

天城文的結構比字母文字複雜，字的上方有一條稱為「Shirorekha（橫線）」的獨特字形。如果沒有設定適當的字級與行距，字與字就會重疊而難以閱讀。

天城文的文字建議設定比英文**更大的字級（16px～18px 以上）**與**更寬的行距（line-height：1.8～2.0 左右）**。字的上方帶有「Matra（母音符號）」時，如果行距太窄，上下兩行看起來會重疊。

```
font-family: 'Noto Sans Devanagari', 'Hind', sans-serif;
font-size: 16px;
line-height: 1.9;
```

此外，**「Hind」**也是可在 Google Fonts 使用的高品質印地語網頁字體。與 Noto Sans Devanagari 搭配，設為備用字體會比較安心。

### 3-3. 版面與資訊密度：印度的行動優先扁平設計

印度的網頁設計以在智慧型手機上的易讀性為最優先，「行動優先的扁平設計」是主流。

不過，印度用戶傾向喜歡資訊量豐富，對一次提供大量資訊的抗拒感也較低。與其「過於簡單」，內容充實更能讓人覺得「這個網站是認真在做生意」。此外，印度有許多宗教活動與節日，配合排燈節（Diwali，光明節）與灑紅節（Holi，色彩節）等時期推出的季節性內容，能帶來很高的互動。請留意配合當地曆法來更新。

---

## 4. 洽詢管道與社群媒體的運用

### 4-1. 帶來轉換的窗口：WhatsApp 與一鍵撥號

在印度的商務場合中，WhatsApp 已成為溝通的核心工具。比起電子郵件表單，用戶傾向優先選擇即時性更高的方式，因此請在洽詢頁面的動線設計上下功夫。

- **WhatsApp Business：** 在印度，將 WhatsApp 用於商務非常普遍。在洽詢頁面放上負責人的 WhatsApp 號碼或 WhatsApp Business 的 QR Code，可以大幅降低洽談的門檻。
- **一鍵撥號（點選電話號碼直接撥打）：** 由於用手機瀏覽的人很多，電話號碼請務必以 `<a href="tel:+91...">` 的格式做成連結。
- **簡化洽詢表單：** 填寫欄位一多，離開率就會上升。收斂為姓名、電話號碼、訊息這 3 項左右最有效。

### 4-2. 行動用戶的最佳化：徹底因應廉價手機與低速網路

許多印度用戶使用的是廉價智慧型手機，目標族群中也可能包含網路環境不穩的地方用戶。因此，頁面輕量化不只是「舒不舒適」的問題，而是「能不能到達」的問題。

- **圖片壓縮與採用 WebP 格式：** 使用 WebP 格式而非 JPEG/PNG，可以在維持畫質的同時大幅縮小檔案大小。
- **實作延遲載入（Lazy Loading）：** 在圖片加上 `loading="lazy"` 屬性，螢幕外的圖片在需要之前不會載入，初始顯示會更快。
- **運用 CDN（內容傳遞網路）：** 使用在印度國內設有節點的 CDN，即使是從遠距離存取，伺服器的回應速度也會提升。

---

## 讓印地語網站面向海外並支援多語言的方法

讓印地語網站面向海外並支援多語言的方法，是與英文版成對公開，並把語言、價格、付款與通關的說明、同意聲明都調整成適合印度的內容（2026 年 11 月時點）。

1. **與英文版分開 URL**：以 hreflang（指定各語言頁面的屬性）標示印地語為 `hi-IN`、印度用的英文為 `en-IN`。同時也要放上語言切換連結。
2. **改成日常用語**：Google 的印度相關資料建議避免學術性的直譯，連錯誤訊息都要翻譯，並且除了品牌名稱等之外，不要混用不同的文字種類。搜尋詞也要查以羅馬字書寫的印地語。
3. **價格以十萬為單位分隔**：Google 的資料建議使用英文數字（0～9），並採用拉克（lakh，10 萬）的位數分隔。在本文中以 Node.js 24 顯示 1234567 盧比，`ja-JP` 是「₹1,234,567.00」，`hi-IN` 則是「₹12,34,567.00」。
4. **說明付款與通關**：Google 的資料建議準備 UPI 與貨到付款，但在 Stripe 上，日本不在可接受 UPI 的國家之列。個人以快遞方式進口也要課徵關稅等，並需要護照等身分證明文件。禁止與限制進口的品項也要確認。
5. **準備同意聲明**：數位個人資料保護法（Digital Personal Data Protection Act）也適用於為了向印度人提供商品或服務而在國外進行的處理。通知與同意請求，必須提供以英文或憲法第八附表所列語言（印地語等 22 種語言）閱讀的選項。通知的相關規則，已於 2025 年 11 月的政府公報公布，並規定自公布起 18 個月後施行。請確認最新狀況。

連招攬客戶都能交給 AI 的跨境電商工具 Leap 支援對印度的銷售。付款方式為信用卡（Visa、Mastercard），幣別為美元、歐元與日圓。

---

## 常見問題（FAQ）

**Q. 向印度銷售時，印地語之後該增加哪種語言？**

A. 建議先準備英文版，接著再增加想銷售的地區所使用的語言。在 2011 年的人口普查中，以各語言為母語的人口比例，印地語為 43.63%、孟加拉語為 8.03%、馬拉地語為 6.86%、泰盧固語為 6.70%。不要只憑比例大小決定，而是配合洽詢與訂單較多的地區。新增語言時，請從首頁、商品與付款頁面開始翻譯。

---

## 5. 總結與思考

### 印地語網站製作成功的檢查清單

- 檔案編碼是否已設為 UTF-8，並指定 `<html lang="hi">`？
- 是否已排除 Kruti Dev 等舊式字體，並設定 Noto Sans Devanagari 等網頁字體？
- 天城文是否以 16px 以上的字級、1.8 以上的行距清楚易讀地顯示？
- 用智慧型手機瀏覽與操作是否沒有問題（響應式、按鈕大小、載入速度）？
- 洽詢頁面是否放上 WhatsApp 聯絡方式或 QR Code？
- 與英文版並用時，是否已設定 hreflang 標籤，並向 Google Search Console 提交網站地圖？

要全部由自家公司處理這些事項，需要專業的技術與知識。

Leap 是一款連招攬客戶都能交給 AI 的跨境電商工具。只要透過對話，就能完成多語言、多幣別跨境電商網站的建置，以及 SEO、電子報等海外招攬客戶的工作。

## 參考資料

- [Localized versions of your pages - Google Search Central](https://developers.google.com/search/docs/specialty/international/localized-versions?hl=ja)
- [App and website localization for Indian users (PDF) - Think with Google](https://thinkwithgoogle.com/_qs/documents/13326/App_and_website_localization_for_Indian_users.pdf)
- [cldr-json: Hindi numbers - Unicode CLDR (GitHub)](https://github.com/unicode-org/cldr-json/tree/main/cldr-json/cldr-numbers-full/main/hi)
- [UPI payments - Stripe Documentation](https://docs.stripe.com/payments/upi)
- [FAQ – Import of Gifts and Personal Imports through Courier (PDF) - Chennai Customs](https://chennaicustoms.gov.in/wp-content/uploads/2025/10/Faq.pdf)
- [Trade Control System | India - JETRO](https://www.jetro.go.jp/world/asia/in/trade_02.html)
- [The Digital Personal Data Protection Act, 2023 (PDF) - Ministry of Electronics and IT, Government of India](https://www.meity.gov.in/static/uploads/2024/06/2bf1f0e9f04e6fb4f8fef35e82c42aa5.pdf)
- [Digital Personal Data Protection Rules, 2025, The Gazette of India (PDF) - Ministry of Electronics and IT, Government of India](https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf)
- [Constitution of India (Eighth Schedule) - Constitute](https://www.constituteproject.org/constitution/India_2016?lang=en)
- [Census of India 2011, Language (Table C-16, PDF) - Office of the Registrar General, India](https://censusindia.gov.in/nada/index.php/catalog/42458/download/46089/C-16_25062018.pdf)
- [Managing multi-regional and multilingual sites - Google Search Central](https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites?hl=ja)
- [Why use the language attribute? - W3C](https://www.w3.org/International/questions/qa-lang-why)
- [Mangal font family - Microsoft Learn](https://learn.microsoft.com/en-us/typography/font-list/mangal)
