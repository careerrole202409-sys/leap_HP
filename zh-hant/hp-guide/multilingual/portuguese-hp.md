---
layout: hp-guide-post.njk
title: 葡萄牙語網站建置注意事項完整指南
description: 了解巴西（PT-BR）與葡萄牙（PT-PT）的差異，從 WhatsApp、LGPD 到 Pix 支付一併因應，說明在葡萄牙語市場做出成果的重要關鍵。
thumbnail: https://cdn.jsdelivr.net/npm/flag-icons@7.2.3/flags/4x3/pt.svg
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

### 混淆巴西葡萄牙語與歐洲葡萄牙語而失敗的模式

「明明做了葡萄牙語網站，卻完全打動不了當地使用者」，這樣的情況並不少見。

主要原因在於**混淆了巴西葡萄牙語（PT-BR）與歐洲葡萄牙語（PT-PT）**，尤其是對巴西市場的**社群媒體文化與溝通風格缺乏了解**。同樣是「葡萄牙語」，巴西與葡萄牙在詞彙、拼字、文法與使用者行為上都有很大差異，不對味的網站會瞬間失去使用者的信任。

本指南將全面說明在葡萄牙語市場做出成果所不可或缺的技術、設計與文化層面的重點。

---

## 1. 掌握網路環境與當地規則

### 1-1. 用字選擇：巴西葡萄牙語（PT-BR）與歐洲葡萄牙語（PT-PT）的區分

葡萄牙語全世界約有 2 億 6 千萬人使用，依主要使用地區大致分為**「巴西葡萄牙語（Português do Brasil / PT-BR）」**與**「歐洲葡萄牙語（Português Europeu / PT-PT）」**。兩者的差異雖不像日語與中文那麼大，但若鎖定錯誤的目標，會讓人覺得像在讀外語一樣格格不入。

- **巴西葡萄牙語（PT-BR）：** 使用人數壓倒性地多（約 2 億 2 千萬人），偏好輕鬆親切的表達。第二人稱一般使用「você」，拼字也與葡萄牙有部分差異（例如：「fato」在 PT-PT 為「facto」）。
- **歐洲葡萄牙語（PT-PT）：** 除了葡萄牙本土，莫三比克、安哥拉、維德角等非洲國家也使用。偏好正式的文體，第二人稱也廣泛使用「tu」。另外還必須因應歐盟的數位法規（GDPR）。

**注意：** 自動翻譯工具多半輸出巴西葡萄牙語，用在以葡萄牙為對象的網站上會顯得特別不自然。此外，即使目標是巴西，正式行業（法律、金融、醫療）與輕鬆行業（電商、餐飲、娛樂）所需的文體也大不相同。請務必請母語人士校對。

### 1-2. 防止亂碼：正確顯示帶重音符號的字母

葡萄牙語使用拉丁字母，因此不會出現像日語或中文那樣的特殊字型問題。不過，葡萄牙語特有的**帶重音符號的字元（特殊字元）**經常發生無法正確顯示的問題。

葡萄牙語常用的特殊字元如下。

```
ã / õ（鼻化元音）、á / é / í / ó / ú（重音符號）、â / ê / ô（揚抑符）、à（抑音符）、ç（軟音符）
```

出現亂碼最主要的原因，是 HTML 檔案**漏寫字元編碼**。請務必在 HTML 的 `<head>` 內加入 `<meta charset="UTF-8">`。

另外，`lang` 屬性也要依目標正確設定。面向巴西使用 `lang="pt-BR"`，面向葡萄牙則使用 `lang="pt-PT"`。

### 1-3. 法律與授權：面向葡萄牙的 GDPR 與面向巴西的 LGPD

葡萄牙是歐盟成員國，因此以葡萄牙（及歐盟地區）使用者為對象的網站，依法必須遵守 **「GDPR（一般資料保護規則）」**。

違反 GDPR 時，最高可能被處以「全球年營業額的 4%」或「2,000 萬歐元」中較高者的罰款。

- **Cookie 同意橫幅：** 必須設置橫幅，明確取得網站訪客對使用 Cookie 的同意。
- **完善隱私權政策：** 必須設置隱私權政策頁面，載明蒐集的資料種類、目的、保存期間，以及是否提供給第三方。
- **Google Analytics 等設定：** 包括 GA 在內的分析工具，必須採用符合 GDPR 的設定（例如 IP 位址匿名化）。

**面向巴西的注意事項：** 巴西也施行了相當於 GDPR 的 **「LGPD（Lei Geral de Proteção de Dados）」**。以巴西使用者為對象時，同樣需要做好隱私保護的因應。

---

## 2. 在當地受到肯定的內容與 SEO 對策

### 2-1. 在地化內容製作：巴西重親切，葡萄牙重莊重

巴西使用者對網站強烈要求**「親切感」「溫暖」「人味」**。比起刻板的企業網站，更喜歡像對話般友善的語氣。相較之下，葡萄牙的使用者傾向偏好更沉穩、正式的表達。

- **面向巴西：** 積極使用第一、第二人稱，把「為你而做」的對話感放在前面。員工的大頭照與影片訊息能提升信賴感。
- **面向葡萄牙、歐盟：** 重視實績、認證、獲獎經歷等客觀的信任指標。明確標示隱私權政策與資安措施特別有效。
- **共通：** 清楚呈現「保證」「退貨處理」「支援體制」，可以降低購買、簽約的門檻。

### 2-2. 搜尋引擎（SEO）最佳化：pt-BR 與 pt-PT 的 hreflang 設定

巴西與葡萄牙的搜尋引擎都是 **Google** 占壓倒性的市占率（兩國都在 95% 以上）。因此採用 Google 標準的 SEO 手法即可奏效，但葡萄牙語仍有特有的注意事項。

- **關鍵字的地區差異：** 即使是相同的商品、服務，巴西與葡萄牙的搜尋關鍵字也可能不同（例如：「celular」（巴西）與「telemóvel」（葡萄牙）＝智慧型手機的意思）。以目標地區的關鍵字進行最佳化很重要。
- **hreflang 屬性設定：** 若將面向巴西與面向葡萄牙的頁面分開，沒有正確設定 `hreflang="pt-BR"` 與 `hreflang="pt-PT"`，Google 就可能向各地區顯示錯誤的頁面。
- **在地 SEO：** 對巴西的實體店面與當地服務而言，註冊 Google 商家檔案特別有效。

### 2-3. 善用社群平台：以 Instagram、WhatsApp 與 YouTube 作為入口

巴西的社群媒體使用率居世界前列，尤其 **Instagram、WhatsApp、YouTube** 的普及率極高，許多使用者是以這些平台而非網站作為入口。

- **Instagram：** 巴西是世界數一數二的 Instagram 大國。在網站嵌入 Instagram 動態，或將 Instagram 與網站串連，能提升品牌一致性與互動。
- **WhatsApp：** 在商務用途上使用非常熱絡，設置「立即用 WhatsApp 諮詢」按鈕會直接帶動轉換率提升。導入運用 WhatsApp Business API 的自動回覆也很有效。
- **YouTube：** 巴西的 YouTube 使用率居世界最高水準。在網站嵌入產品介紹與教學影片，可望降低跳出率並延長停留時間。

---

## 3. 葡萄牙語網站的設計與字型正解

### 3-1. 色彩帶來的印象與文化意涵：巴西與葡萄牙的色彩正解

顏色帶有文化訊息。巴西與葡萄牙對顏色的感受略有差異。

- **綠、黃（Green / Yellow）：** 是巴西國旗的顏色，對巴西人而言具有強烈的國家認同。配合面向巴西的活動與節慶（嘉年華、六月節等）使用會很有效。
- **藍（Blue）：** 在巴西與葡萄牙都廣受喜愛，象徵信賴與誠實。特別適合金融、醫療、科技領域的網站。
- **紅（Red）：** 象徵熱情與活力，適用於促銷與 CTA 按鈕。不過在巴西可能帶有政治聯想（特定政黨的代表色），請留意使用情境。
- **紫（Purple）：** 在巴西被視為會聯想到「悲傷、哀悼」的顏色，除了喪禮以外的情境，最好避免大量使用。

### 3-2. 推薦字型與字級：支援 Latin Extended 的設定

葡萄牙語使用拉丁字母，因此基本上不會有像日語或中文那樣的特殊字型問題。不過因為包含帶重音符號的字元（ã、ç、ê 等），需要確認所選字型是否正確支援這些字符（字形）。

大多數主流網頁字型都支援葡萄牙語的特殊字元，但為求保險，選擇包含 **Latin Extended** 子集的字型會比較安全。

```
font-family: "Inter", "Lato", "Open Sans", "Roboto", sans-serif;
```

字級以字母文化圈的標準 **16px** 為基準，正文設定 1.6～1.8 的行高（line-height），版面會更容易閱讀。

### 3-3. 版面與資訊密度：巴西的鮮明與葡萄牙的沉穩

巴西的網頁設計趨勢，傾向偏好鮮豔的配色與大膽的視覺。不過近年深受全球設計趨勢影響，現代簡潔的設計也被廣泛接受。

- **有溫度的人物照片：** 偏好呈現多元種族與年齡層的包容性視覺。巴西是多民族國家，偏重特定族群的照片可能影響品牌形象。
- **明確的 CTA 按鈕：** 巴西使用者行動導向很強，對「立即購買」「免費試用」「用 WhatsApp 諮詢」等促使採取具體行動的按鈕，反應通常不錯。
- **面向葡萄牙：** 偏好更沉穩的調性與風格（簡潔而精緻的設計）。請避免過度的動畫與華麗的用色，並留意歐洲式的極簡主義。

---

## 4. 詢問管道與社群媒體的運用

### 4-1. 帶來轉換的窗口：以 WhatsApp 與 Instagram 私訊為中心的動線設計

巴西使用者比起電子郵件表單，更偏好**即時性高的溝通方式**。尤其 WhatsApp 的普及率接近 100%，是最受信賴的商務諮詢管道。

- **WhatsApp 按鈕：** 在巴西的網站上，以浮動按鈕（常駐於畫面右下角）設置「用 WhatsApp 諮詢」幾乎是標準做法。請設計成點一下就能開啟聊天。
- **串連 Instagram 私訊：** 巴西使用者也會透過 Instagram 私訊進行商務詢問。將網站與 Instagram 帳號串連，並設置導向私訊的連結也很有效。
- **面向葡萄牙、歐盟：** 電子郵件表單與詢問表單仍是主流。不過必須設置符合 GDPR 的個人資料處理同意核取方塊。

### 4-2. 行動裝置使用者的最佳化：低速網路對策與巴西獨有的支付方式

巴西的行動網路使用率極高，智慧型手機是主要的網頁瀏覽裝置。尤其中低收入族群有許多人沒有電腦，僅靠手機上網，因此行動優先的設計是絕對條件。

此外，巴西各地區的通訊環境落差很大，農村地區與北部、東北部地區也有許多使用低速網路的使用者。請以頁面顯示速度為最優先，並留意以下幾點。

- **Core Web Vitals 最佳化：** 讓 Google 的 CWV 指標（截至 2026 年 11 月為 LCP、INP、CLS）維持良好，也直接影響在巴西市場的 Google 搜尋排名。
- **圖片最佳化：** 徹底採用 WebP 格式、延遲載入（lazy loading）與適當的解析度設定。
- **因應支付方式（電商網站的情況）：** 巴西廣泛使用名為「Pix」的即時支付系統，以及稱為「Boleto」的銀行繳費單。支援信用卡以外的支付方式，會直接帶動轉換率提升。

---

## 如何讓葡萄牙語網站面向海外並支援多語言

要讓葡萄牙語網站面向海外並支援多語言，請將面向巴西與面向葡萄牙的頁面分開，並依各國調整用字、支付與稅金（以下為 2026 年 11 月時點的資訊）。

1. **通用頁面**：Google 也建議為無法判定地區的使用者準備通用網址（hreflang 使用 `pt`）。
2. **語言切換**：以「Português (Brasil)」等文字標示。W3C 指出國旗並不代表語言。
3. **價格與顯示寬度**：價格以雷亞爾與歐元標示。依 CLDR（Unicode 的各地區格式資料），寫法為「R$ 1.234,56」與「1234,56 €」。譯文容易比英文長，因此按鈕請預留較寬的空間。
4. **支付方式**：以日本的 Stripe 帳戶，可以使用葡萄牙的 MB WAY，但無法使用 Pix 與 Multibanco。在巴西，分期付款也很普遍。
5. **輸入欄位與進口條件**：巴西的地址欄位要設置 CEP（郵遞區號）與 bairro（街區）。貨運單必須填寫收件人的 CPF（納稅人編號；沒有的外國人則填護照號碼），也有部分品項需要事先許可。
6. **巴西的稅金**：3,000 美元以內的進口稅，為商品、運費與保險費合計的 60%。若是巴西聯邦稅務局制度 Remessa Conforme 認證的網站，50 美元以內為 0%，超過 50 美元則為 60% 再扣除 30 美元的金額。另外還會課徵 ICMS（商品流通服務稅）。
7. **葡萄牙的稅金**：在歐盟，針對面向個人的郵購，150 歐元以下的包裹原則上每個品項（同一關稅分類的商品等）課徵 3 歐元的關稅（至 2028 年 7 月 1 日為止）。自 11 月 1 日起，不論金額，每個品項還會加收 2 歐元的手續費。此外也會課徵加值稅。

連招攬客戶都能交給 AI 的跨境電商工具 Leap，主要支援國家包含巴西，不包含葡萄牙。支援的幣別為美元、歐元與日圓。

## 常見問題（FAQ）

**Q. 一個葡萄牙語網站，可以同時銷售到巴西和葡萄牙嗎？**

A. 可以銷售，但建議將頁面分開。除了用語之外，貨幣（雷亞爾與歐元）、支付方式與稅金說明也都不同。請先建立主力國家的頁面，再為另一個國家增設配合用語、價格、運費與稅金的頁面。

---

## 5. 總結與思考

### 成功建置葡萄牙語網站的檢查清單

- 是否已明確區分目標是「巴西（PT-BR）」還是「葡萄牙、歐盟（PT-PT）」，並區分詞彙、文體與表達方式？
- HTML 是否已設定 `charset="UTF-8"`，使 ã、ç、ê 等特殊字元能正確顯示？
- 是否已正確設定 `hreflang` 屬性，讓 Google 能適當判別面向巴西與面向葡萄牙的頁面？
- 面向葡萄牙、歐盟的網站，是否已備妥符合 GDPR（面向巴西則為 LGPD）的 Cookie 同意橫幅與隱私權政策？
- 面向巴西，是否已設置 WhatsApp 浮動按鈕，建立可即時詢問的動線？
- 是否採行動優先設計，並做成在低速網路下也能順暢顯示的輕量頁面？

要全部自行處理這些事項，需要語言、文化與法規各方面的廣泛專業知識。

Leap 是一款連招攬客戶都能交給 AI 的跨境電商工具。只要透過對話，就能完成多語言、多幣別跨境電商網站的建置，以及 SEO、電子報等海外招攬客戶的工作。

## 參考資料

- [頁面的在地化版本 - Google 搜尋中心](https://developers.google.com/search/docs/specialty/international/localized-versions?hl=ja)
- [Indicating the language of a link destination - W3C（英文）](https://www.w3.org/International/questions/qa-link-lang)
- [CLDR numbers（葡萄牙語，巴西） - Unicode](https://github.com/unicode-org/cldr-json/blob/main/cldr-json/cldr-numbers-full/main/pt/numbers.json)
- [CLDR numbers（葡萄牙語，葡萄牙） - Unicode](https://github.com/unicode-org/cldr-json/blob/main/cldr-json/cldr-numbers-full/main/pt-PT/numbers.json)
- [PIX 付款 - Stripe 文件](https://docs.stripe.com/payments/pix?locale=ja-JP)
- [Multibanco 付款 - Stripe 文件](https://docs.stripe.com/payments/multibanco?locale=ja-JP)
- [MB WAY 付款 - Stripe 文件](https://docs.stripe.com/payments/mb-way?locale=ja-JP)
- [巴西跨境電商概要與注意事項：對巴西出口 - 日本貿易振興機構（JETRO）（日文）](https://www.jetro.go.jp/world/qa/SP-241201.html)
- [Quanto vou pagar de impostos? - Receita Federal（巴西聯邦稅務局，葡萄牙文）](https://www.gov.br/receitafederal/pt-br/assuntos/aduana-e-comercio-exterior/manuais/remessas-postal-e-expressa/preciso-pagar-impostos-nas-compras-internacionais/quanto-pagarei-de-imposto)
- [Fim da 'taxa das blusinhas' para compras até US$ 50 agora é lei - Câmara dos Deputados（巴西眾議院，葡萄牙文）](https://camara.leg.br/noticias/1304183-fim-da-taxa-das-blusinhas-para-compras-ate-us-50-agora-e-lei)
- [EU Customs Reform - European Commission（英文）](https://taxation-customs.ec.europa.eu/customs/eu-customs-reform_en)
- [Ensuring fairness and safety: €3 customs duty for low-value parcels - European Commission（英文）](https://commission.europa.eu/news-and-media/news/ensuring-fairness-and-safety-eur3-customs-duty-low-value-parcels-2026-06-29_en)
- [The temporary EUR 3 customs duty and the Union handling fee: Guidance for Member States and Trade - European Commission (PDF)（英文）](https://taxation-customs.ec.europa.eu/document/download/053e5b4e-f0be-4f20-9a23-3e3b659a6676_en?filename=Customs%20Guidance%20on%20EUR%203%20customs%20duty.pdf)
- [Interaction to Next Paint becomes a Core Web Vital on March 12 - web.dev（英文）](https://web.dev/blog/inp-cwv-march-12)
