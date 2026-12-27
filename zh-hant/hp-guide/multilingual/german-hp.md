---
layout: hp-guide-post.njk
title: 德語網站建置注意事項完整指南：Impressum、GDPR 與 SEO
description: 想在歐盟最大經濟體德國做出成果，必須掌握 Impressum 義務、GDPR、德語特有的 SEO，以及設計面的重點。本文一次完整說明。
thumbnail: https://cdn.jsdelivr.net/npm/flag-icons@7.2.3/flags/4x3/de.svg
date: 2026-06-09
topic: multilingual
topic_label: 多語言化
locale: zh-hant
tags: ['hp-guide']
author: Leap 編輯部
author_image: https://placehold.co/100x100/e2e8f0/94a3b8?text=Leap
author_bio: 海外商務專家團隊
---

## 0. 前言

### 缺少法定要件為何會讓你在德國市場失去信任

「明明做了德語網站，卻完全沒有當地的詢問」「德國企業看了網站之後反而心生不信任」——這類情況都有明確的原因。

德國是歐盟最大的經濟體，在個人資料保護與消費者保護方面的法規，也是全球最嚴格的國家之一。只要缺少法律上必備的頁面，就可能被判定為**「不可靠的企業」而遭到拒絕交易**，這並不罕見。

本指南會搭配具體內容，說明想在德語市場做出成果不可或缺的法務、技術、設計與文化重點。

---

## 1. 掌握網路環境與當地規則

### 1-1. 用字的選擇：DACH 地區德語的差異

以德語為官方語言的主要地區，是**德國、奧地利與瑞士的德語區（俗稱 DACH 地區）**。即使同樣是德語，各地區在詞彙、表達與拼寫上也有差異。

- **標準德語（Hochdeutsch）：** 德國本國使用的標準語。商務文件與網站基本上採用這種形式。
- **奧地利德語：** 詞彙中有許多獨特的說法，例如「1 月」在德國寫作「Januar」，在奧地利則寫作「Jänner」。
- **瑞士德語：** 書面語與德國本國相近，但特色是不使用「ß（Eszett）」，而是寫作「ss」（例如：「Straße」→「Strasse」）。

**注意：** 德語有變音符號（ä、ö、ü）與 Eszett（ß）等特殊字元。以「ae、oe、ue、ss」代替它們是舊有的習慣，現在的網頁只要使用 UTF-8 編碼就能正確顯示。請務必確認 HTML 中的 `<meta charset="UTF-8">` 設定。

### 1-2. 法定標示義務：必須設置 Impressum（經營者資訊）

在德國以商業目的公開網站時，法律（數位服務法：DDG 第 5 條。2026 年 11 月時點）要求設置名為 **「Impressum」** 的營運者資訊頁面。日本企業面向德國公開網站時，同樣必須滿足這項要求。

不可以做的事

- 不設置 Impressum 頁面（在德國，每個頁面都必須能一鍵連到該頁面）
- 省略公司名稱、代表人姓名、地址與電子郵件等聯絡方式（這些是必填項目。2026 年 11 月時點）
- 只用日文撰寫（Impressum 必須使用與網站相同的語言，也就是以德語撰寫）

Impressum 的必要記載內容如下：公司的正式名稱、代表人姓名與地址（含門牌號碼）、包含電子郵件的聯絡方式，若為法人，還須載明登記號碼與主管機關的資訊。日本企業可以使用日本的地址與聯絡方式，但原則上須以德語記載。

### 1-3. 法律與授權：GDPR、TDDDG 與 Cookie 的嚴格處理

德國依據 GDPR（一般資料保護規則）以及德國獨有的 TDDDG（電信數位服務資料保護法），對 **Cookie 同意（Cookie Consent）** 的處理，是全球最嚴格的之一。

非必要的 Cookie（包含 Google Analytics 等追蹤 Cookie）在使用者**主動同意（Opt-in）之前，禁止設置**。「繼續瀏覽頁面即視為同意」「事先將核取方塊設為勾選」這類做法都屬無效。

**因應對策：** 請導入 Cookiebot、Usercentrics、Borlabs Cookie 等支援 GDPR、TDDDG 的 Cookie 同意管理工具。橫幅上除了「全部接受」按鈕，也必須設置視覺醒目程度相同的「全部拒絕」按鈕。違反時的罰款，TDDDG 違規最高可達 30 萬歐元，GDPR 違規甚至有高達 2,000 萬歐元的案例。

---

## 2. 在當地受到肯定的內容與 SEO 對策

### 2-1. 在地化的內容製作：專業性與可信度是評價的核心

德國的商務使用者，對網站有很高的 Kompetenz（專業性）與 Seriosität（可信度）要求。比起感性訴求，以具體事實、數據與資格為依據的內容更受到肯定。

- **詳細記載技術規格與性能：** 產品與服務的規格要避免含糊的說法，以數值與標準名稱具體呈現。
- **明示認證與資格：** ISO 認證、CE 符合標示、符合 DIN 標準等，所持有的認證資訊要放在顯眼處。德國企業很重視這些。
- **呈現實績與導入案例：** 以數字與公司名稱呈現客觀的實績，例如「獲○○公司採用」「導入實績○○件」，會直接帶來信任。

### 2-2. 搜尋引擎（SEO）最佳化：因應德語特有的複合詞

在德語圈，Google 搜尋的占有率同樣高達約 90%，具壓倒性優勢，但仍需要針對德語做特有的 SEO 最佳化。

- **因應複合詞（Komposita）：** 德語中，把多個單字結合成一個詞的複合詞十分普遍（例如：「Qualitätsmanagementsystem」＝品質管理系統）。若以日文的思維把單字拆開來寫，就搜尋不到。必須事先研究母語者實際搜尋的關鍵字。
- **設定 hreflang 標籤：** 若分別針對德國（de-DE。2026 年 11 月時點）、奧地利（de-AT）與瑞士（de-CH）個別經營，請正確設定 hreflang 標籤，讓 Google 辨識出適當的頁面。
- **重視長篇、詳盡的內容：** 德國的使用者偏好比較文章與詳細的解說內容。比起內容單薄的短頁面，專業度高、內容充實的內容在 SEO 上也更有利。

### 2-3. 長單字與網域：按鈕寬度的設計與 .de 網域的選擇

德語與其他語言相比，**單字容易變長**。這會直接影響與網頁設計的搭配。

例如英文的「Contact Us」（10 個字元）在德語中是「Kontaktieren Sie uns」（20 個字元）。導覽選單、按鈕與文字方塊的寬度設計，必須考慮德語的字數，預留充裕的版面。在 CSS 中，不要只用 `overflow: hidden` 處理，請考慮活用 `word-break` 與 `hyphens: auto` 屬性。

此外，在網域方面，取得 `.de`（德國國碼網域）在 SEO 與可信度兩方面都較有利，但使用 `.com` 也沒有問題。`.de` 網域由 DENIC（德國的網域管理機構）管理，個人也可以取得。

---

## 3. 德語網站的設計與字型正解

### 3-1. 色彩帶來的印象與文化意涵：德國的用色正解

德國的網頁設計，偏好重視機能美、明快與資訊密度的風格。關於色彩，也請先了解其文化意涵。

- **藍色（Blue）：** 作為象徵信任、穩定與專業性的顏色，在商務類網站中使用得最多。BMW、Bosch 等代表德國的企業，也採用藍色系的品牌色。
- **黑與白（Black & White）：** 給人簡約且高品質的印象。常見於高級產品與精密機器的品牌網站。
- **綠色（Green）：** 在對「Nachhaltigkeit（永續性）」意識很高的德國，環境、環保與有機農業相關的品牌偏好使用綠色。在訴求重視環境時很有效。
- **紅色（Red）：** 用於特賣或警告等提醒用途很有效，但不像在日本或中國那樣帶有正面的意涵。請避免過度使用。

### 3-2. 建議的字型與文字大小：特殊字元支援與 Google Fonts 問題

選擇網頁字型時，必須選擇能正確顯示德語特有特殊字元（ä、ö、ü、ß）的字型。大部分現代的網頁字型都支援這些字元，但**自製的自訂字型或舊的字型檔案，可能會出現亂碼。**

德語網站上可靠的字型指定範例如下。

```
font-family: "Arial", "Helvetica Neue", "Roboto", sans-serif;
```

此外，從 GDPR 的角度來看，Google Fonts **需要留意**。若直接透過伺服器載入 Google Fonts，使用者的 IP 位址會被傳送到 Google 的伺服器，因此在德國有被視為侵害隱私的判例（2022 年慕尼黑地方法院判決）。建議的對策是：把 Google Fonts 的檔案下載到自家伺服器後再提供（自行託管），或使用同等的系統字型。

### 3-3. 版面與資訊密度：重視資訊的德國風格

德國的網頁使用者偏好**資訊量豐富且整理得當的版面**。比起設計，內容的品質與完整性往往更受到肯定。

比起以視覺衝擊為優先的設計，基本上應採用以文字為主、能確實讀取資訊的結構。此外，德國的行動裝置使用率很高（2024 年時點，智慧型手機普及率約 85%），因此響應式設計是必備的。頁面的顯示速度也會大幅影響 SEO 與跳出率，請徹底做好圖片最佳化，並減少不必要的腳本。為了避免德語的長單字在行動裝置上不換行而超出版面，在 CSS 中加入 `overflow-wrap: break-word`，也是實務上的重要重點。

---

## 4. 詢問管道與社群媒體的運用

### 4-1. 帶來轉換的窗口：電子郵件、電話與 Xing 的運用

德國的商務使用者，傾向偏好以**電子郵件表單或電話**作為詢問方式。LINE 或微信這類通訊軟體並不普及，業務聯絡以電子郵件為主。

- **電子郵件表單：** 這是必備的。關於表單所收集個人資料的處理，請在表單附近設置連到符合 GDPR 的隱私權政策（Datenschutzerklärung）的連結。建議在送出按鈕附近設置「同意資料保護政策」的核取方塊。
- **顯示電話號碼：** 德國企業有時偏好以電話確認。明示可直接聯絡到負責人的號碼，可以提高轉換率。
- **運用 Xing：** 在德語圈，Xing 是普及的商務社群網站，設置與企業頁面連結的連結，對提升 BtoB 的可信度很有效（LinkedIn 也很普及）。

### 4-2. 資料保護的因應：常設隱私權政策與刪除請求

在德國，人們對「Datenschutz（資料保護）」的意識極高，使用者對企業如何處理資料十分敏感。請在頁尾設置常駐連結，讓使用者能從網站的所有頁面連到隱私權政策（Datenschutzerklärung）。

此外，依據 GDPR，使用者擁有**要求「刪除我的資料」的權利（被遺忘權）**。必須建立能透過詢問表單或電子郵件受理這項要求的機制，並在隱私權政策中明確載明。若資料保護的因應不足，也有被德國的競爭企業或消費者團體發出警告（Abmahnung）的案例，因此建議及早備妥。

---

## 如何讓德語網站面向海外並支援多語言

要用德語網站向海外銷售，必須讓頁面與訂購畫面符合各國的規則（2026 年 11 月時點）。

1. **區分通用頁面與各國頁面**：在 hreflang 中，通用的德語頁面使用 `de`，各國頁面使用 `de-DE`、`de-AT`、`de-CH`。
2. **決定寄往德國的運送方式**：日本郵便自 2026 年 11 月 9 日起，不再受理寄往德國的 BtoC（網路販售）郵件。請考慮國際快遞 UGX 等。對 150 歐元以下的網購，每項內容物要課徵 3 歐元的關稅，並且自 11 月起還要加收 2 歐元的手續費（UHF）。
3. **以總額標示價格**：價格標示令（PAngV）要求標示包含加值稅（標準稅率 19%）等在內的總額，以及另外產生的運費（可事先計算的金額）。150 歐元以下的商品，也可以在銷售時收取，並透過 IOSS 制度繳納。
4. **登記包裝**：在德國沒有據點的公司若直接向最終使用者銷售，必須自行在登記簿「LUCID」登記，並指定授權代表（自 2026 年 8 月 12 日起為義務）。依包裝種類，還必須加入回收系統。
5. **選擇付款方式**：根據 EHI 2026 年的調查，網路銷售額中，PayPal 占 28.7%，帳單付款占 26.1%，信用卡占 13.7%。
6. **載明退貨條件**：消費者撤回後，原則上須在 14 天內退款，包含標準運費。若事先已告知，退貨運費由購買者負擔。
7. **瑞士要另外考量**：關稅、加值稅以及運輸公司的通關費用，會合併向收件人收取。

連招攬客戶都能交給 AI 的跨境電商工具 Leap，其跨境電商功能支援德國，但奧地利與瑞士不在支援國家之內。付款方式為信用卡（Visa、Mastercard）。

---

## 常見問題（FAQ）

**Q. 向德國消費者銷售的網站，需要設置撤回契約的按鈕嗎？**

A. 需要。對於在線上畫面締結具有撤回權的遠距交易契約的網站，這是必要的。德國民法第 356a 條規定，必須在顯眼的位置，設置明確標示「Vertrag widerrufen」（撤回契約）等字樣的撤回功能，使其在撤回期間內隨時可用。撤回期間原則上為 14 天。消費者按下「Widerruf bestätigen」（確認撤回）等確認按鈕後，須立即以電子郵件等可保存的形式，寄出記載申請內容與受理日期時間的確認通知。也有訂製品或易腐敗商品等不具撤回權的契約，因此自家商品是否適用，請向專家確認（2026 年 11 月時點）。

---

## 5. 總結與思考

### 成功建置德語網站的檢查清單

- 是否已用德語製作 Impressum（營運者資訊頁面），並設置成可從所有頁面一鍵連到？
- 是否已導入支援 GDPR、TDDDG 的 Cookie 同意橫幅，並讓「拒絕」按鈕的視覺醒目程度與「同意」按鈕相同？
- 是否已將 Google Fonts 改為自行託管，或改用系統字型？
- 是否已將 HTML 的字元編碼設為 UTF-8，使德語的特殊字元（ä、ö、ü、ß）能正確顯示？
- 是否已確認 CSS 的換行設定，避免德語的長單字在行動裝置上造成版面跑掉？

要全部由自家處理這些事項，需要法務與技術兩方面的專業知識。

Leap 是一款連招攬客戶都能交給 AI 的跨境電商工具。只要透過對話，就能完成多語言、多幣別跨境電商網站的建置，以及 SEO、電子報等海外招攬客戶的工作。

## 參考資料

- [頁面的在地化版本 - Google 搜尋中心](https://developers.google.com/search/docs/specialty/international/localized-versions?hl=ja)
- [國際郵件條件表的變更（2026 年 11 月 4 日） - 日本郵便](https://www.post.japanpost.jp/service/send/oversea/information/2026/1104_01.html)
- [各國、地區資訊（國際郵件條件表）德國 - 日本郵便](https://www.post.japanpost.jp/cgi-kokusai/country.php?cid=6)
- [（續報 5）歐盟廢除 150 歐元以下免稅措施等通知（2026 年 10 月 30 日） - 日本郵便](https://www.post.japanpost.jp/service/send/oversea/information/2026/1030_01.html)
- [價格標示令（PAngV）第 2 條（德語） - Gesetze im Internet](https://www.gesetze-im-internet.de/pangv_2022/__2.html)
- [價格標示令（PAngV）第 3 條（德語） - Gesetze im Internet](https://www.gesetze-im-internet.de/pangv_2022/__3.html)
- [價格標示令（PAngV）第 6 條（德語） - Gesetze im Internet](https://www.gesetze-im-internet.de/pangv_2022/__6.html)
- [關稅制度 | 德國 - 日本貿易振興機構（JETRO）](https://www.jetro.go.jp/world/europe/de/trade_03.html)
- [包裝法施行法（VerpackDG）第 5 條（德語） - Gesetze im Internet](https://www.gesetze-im-internet.de/verpackdg/__5.html)
- [包裝法施行法（VerpackDG）第 6 條（德語） - Gesetze im Internet](https://www.gesetze-im-internet.de/verpackdg/__6.html)
- [包裝法施行法（VerpackDG）第 7 條（德語） - Gesetze im Internet](https://www.gesetze-im-internet.de/verpackdg/__7.html)
- [At a glance: appointing an authorised representative - Zentrale Stelle Verpackungsregister](https://www.verpackungsregister.org/en/ppwr/authorised-representative)
- [Smartphone statt Portemonnaie: Mobile Payment boomt（德語） - EHI Retail Institute](https://www.ehi.org/presse/smartphone-statt-portemonnaie-mobile-payment-boomt/)
- [General information on online shopping, mail and courier consignments - 瑞士聯邦海關與邊境安全局](https://www.bazg.admin.ch/en/online-purchases-mail-consignement-informations)
- [德國民法（BGB）第 312g 條（德語） - Gesetze im Internet](https://www.gesetze-im-internet.de/bgb/__312g.html)
- [德國民法（BGB）第 355 條（德語） - Gesetze im Internet](https://www.gesetze-im-internet.de/bgb/__355.html)
- [德國民法（BGB）第 356a 條（德語） - Gesetze im Internet](https://www.gesetze-im-internet.de/bgb/__356a.html)
- [德國民法（BGB）第 357 條（德語） - Gesetze im Internet](https://www.gesetze-im-internet.de/bgb/__357.html)
- [數位服務法（DDG）第 5 條（德語） - Gesetze im Internet](https://www.gesetze-im-internet.de/ddg/__5.html)
