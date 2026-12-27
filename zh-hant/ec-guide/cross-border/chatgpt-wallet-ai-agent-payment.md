---
layout: ec-guide-post.njk
title: ChatGPT Wallet 是什麼？AI 代理在店家結帳頁面付款的運作方式，以及對日本電商業者的影響（2026年12月）
description: OpenAI 於2026年11月13日推出 ChatGPT Wallet。本文依據 OpenAI 官方公告與說明中心，整理其運作方式、適用對象與店家需要做的準備；在日本能否使用，僅陳述官方有記載的範圍，並說明從日本銷售到美國的電商業者應確認的事項。
thumbnail: https://images.unsplash.com/photo-1621761191319-c6fb62004040?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80
date: 2026-12-08
topic: cross-border
locale: zh-hant
tags:
  - ec-guide
  - ChatGPT
  - ChatGPT Wallet
  - AI 代理
  - 支付
  - 跨境電商
author: Leap 編輯部
author_image: https://placehold.co/100x100/e2e8f0/94a3b8?text=Leap
author_bio: 電商業務專家團隊
---

## 【一分鐘速覽】ChatGPT Wallet 是什麼

ChatGPT Wallet 是一項支付功能，讓 ChatGPT 的 AI 代理「dots」可以代替使用者，在店家的網站上完成付款。OpenAI 於2026年11月13日發表，並與 American Express、Chase、Mastercard、Visa 合作打造。

跨境電商業者需要掌握的重點有以下三項（2026年12月時點）。

1. **運作方式**：使用者只需登錄一次信用卡，每次購買都要確認內容，並以臉部辨識或指紋辨識核准。店家與 AI 代理拿到的不是真實的卡號，而是由支付網路發行的代碼（Token，用來取代卡片資訊的號碼）
2. **適用對象**：依據 OpenAI 說明中心，適用對象是居住在美國、年滿18歲，並持有美國發行的符合條件信用卡及美國帳單地址的使用者。OpenAI 的官方公告與說明中心並未記載在日本提供服務
3. **店家需要的因應**：不需要 Wallet 專用的支付串接，直接使用既有的結帳（購買手續的頁面）即可。不過，機器人防護與盜刷偵測可能會擋下 AI 代理的購買，因此建議重新檢視相關設定

本文依據 OpenAI 的官方資訊，整理從日本銷售到美國等海外市場的電商業者現在應該確認的事項。

## ChatGPT Wallet 是什麼

ChatGPT Wallet 是讓 AI 代理在不持有卡片資訊的情況下也能付款的機制。OpenAI 將其定位為「AI 代理無需接觸使用者真實卡片資訊就能付款的首個錢包」，並說明每次購買都會要求進行安全檢查。

### dots 是什麼

dots 是 OpenAI 於2026年9月29日發表、全天候運作的 AI 代理。每個 dots 都有自己專屬的雲端電腦與瀏覽器，代替使用者操作網站與應用程式。Wallet 是在與 dots 的對話中使用的功能，無法在一般聊天中使用。

### 從發表到現在的經過

| 日期 | 內容 |
|---|---|
| 2026年11月13日 | OpenAI 發表 ChatGPT Wallet。先從美國的 ChatGPT Pro 使用者（18歲以上）開始，透過 dots 分階段提供 |
| 2026年12月2日 | ChatGPT 發行說明指出，美國符合條件的 Plus、Pro 使用者，只要能使用 dots，就能使用 Wallet |

發表時僅限 Pro 使用者，12月已擴大到美國符合條件的 Plus 使用者。

### 與先前「Instant Checkout」的差異

OpenAI 於2025年9月推出可在 ChatGPT 內完成購買的 Instant Checkout，並於2026年3月將方向轉為經由店家應用程式進行交易（Digital Commerce 360 報導）。Wallet 則是讓交易留在店家自己的結帳流程中的方式。

## ChatGPT Wallet 的運作方式

使用 ChatGPT Wallet 購物，依序是登錄信用卡、確認購買內容、以生物辨識核准、以代碼付款。OpenAI 公告與說明中心記載的流程如下。

1. **登錄一次信用卡**：向 dots 提出要求，或從應用程式設定中的 Wallet 新增信用卡。卡號不是在對話中輸入，而是填入專用的輸入表單
2. **dots 進行購物**：dots 在店家網站上挑選商品，並進行到結帳
3. **確認內容**：使用者確認店家、商品、總金額與使用的信用卡（包含配送與定期付款的條件）
4. **以生物辨識核准**：以 Face ID 或 Touch ID 等方式核准。每次核准都會留下授權內容的紀錄
5. **以代碼付款**：支付網路發行取代卡片資訊的代碼，並向所選的信用卡請款。店家與 AI 代理都不會拿到真實的卡片資訊

OpenAI 說明，信用卡的回饋，以及發生瑕疵商品等符合條件的爭議時的保障，仍然可以使用。價格、配送、退貨與客戶服務仍由店家負責。

另外，結帳時輸入的是與所選信用卡綁定的虛擬卡號，可能與手邊實體卡片的卡號不同（說明中心）。登錄在 Wallet 的信用卡，與 ChatGPT 月費的付款方式，以及禮品卡、預付餘額是分開管理的。

### 目前還做不到的事

設定支出上限、購買類別與期間，讓 AI 代理全權代為購買的機制，目前仍是 OpenAI 提出的「未來構想」階段。現階段的購買，以每次都要核准為前提。

核准後出現的「Ready to check out」表示核准已完成，並不表示店家已接受訂單。說明中心寫明，訂單是否成立，請以店家的確認信或購買紀錄為準。

此外，說明中心也提到，Wallet 不一定能在所有店家完成結帳。報導中也舉出一個例子：Amazon 在2026年9月封鎖了 Meta 的 AI 代理「Muse」的購買（Digital Commerce 360）。

## 哪些人可以使用 ChatGPT Wallet，以及日本的提供情況

ChatGPT Wallet 的對象是居住在美國、符合條件的使用者。OpenAI 的官方公告、說明中心與發行說明中，都沒有關於在日本提供的記載。

### 適用條件

| 項目 | 內容（OpenAI 說明中心、發行說明，2026年12月時點） |
|---|---|
| 方案 | 符合條件的 ChatGPT Plus 或 Pro。須處於可使用 dots 的狀態 |
| 年齡與居住地 | 年滿18歲，且居住在美國。信用卡的帳單地址也必須在美國 |
| 信用卡 | 美國發行的 American Express、Chase、Mastercard、Visa 信用卡。部分簽帳金融卡（Debit Card）也在適用範圍內，但 Chase 的簽帳金融卡不適用。推出時不支援虛擬卡 |
| Chase 信用卡 | 僅限正卡持卡人。附屬卡（追加卡會員）不適用 |
| 裝置 | 支援臉部辨識或指紋辨識的裝置 |

關於日本的使用者與日本發行的信用卡，官方並沒有記載。

## 與日本電商業者有什麼關係

與日本電商業者有關的情況，是美國的消費者使用 Wallet，在日本業者的自家電商網站上購物。由於 Wallet 的使用者僅限美國，受影響的是已經向美國銷售，或打算向美國銷售的業者。

OpenAI 的「Accept payments（接受付款）」指南說明如下。

- 消費者以 Wallet 或已儲存的付款方式付款，核准在 ChatGPT 端進行，付款則由業者既有的結帳流程處理
- 訂單處理、配送、客服，以及是否為盜刷的判斷，由業者負責
- 不需要 Wallet 專用的串接，既有的結帳與付款表單可以直接使用
- OpenAI 的發表頁面沒有記載向使用者或業者收取的手續費（2026年12月時點）

### 店家收到的內容

業者在 Wallet 的購買中收到的不是卡號，而是網路代碼（Network Token）。OpenAI 的指南建議使用 PAR（Payment Account Reference），將代碼與原本的帳戶連結起來。

使用者同意的只有單次交易，因此指南寫明，不要把該付款資訊沿用到其他購買。定期購買則在結帳支援定期扣款、且已取得使用者同意的情況下才被允許。

### 退貨、退款與詢問的窗口

Wallet 的說明中心依問題類型，分別列出聯絡對象。

| 問題 | 聯絡對象 |
|---|---|
| 訂單狀態、取消、退貨、退款 | 店家（適用店家的政策） |
| 付款遭拒、保留、爭議、不認得的扣款 | 信用卡發卡機構 |
| Wallet 的錯誤、與核准內容不同的購買 | OpenAI 客服 |


## 店家應確認的三項因應

OpenAI 說明，AI 代理購買失敗的主要原因，是網站的安全機制誤擋，以及盜刷偵測拒絕了正當的購買。與發表同時公開的「Commerce Partner Playbook」，為業者列出了以下因應。

### 1. 不要擋下 AI 代理的存取（Web Bot Auth）

如果 dots 的雲端瀏覽器的存取被網站的防火牆或機器人防護擋下，購買就無法完成。依據 OpenAI 的「Agent Access」指南，dots 的存取會附上 Web Bot Auth（以簽章確認機器人身分的機制，基於 HTTP Message Signatures 標準規格 RFC 9421）的簽章。

附有簽章的請求會帶有 `Signature`、`Signature-Input`、`Signature-Agent` 三個標頭，其中 `Signature-Agent` 的值為「https://chatgpt.com」。公開金鑰公布在 `chatgpt.com/.well-known/http-message-signatures-directory`。

CDN（內容傳遞網路）的設定，會因服務而異。

| 服務 | 指南的說明 |
|---|---|
| Cloudflare | 將「dots, OpenAI」設為允許，或以機器人標籤 `chatgpt-agent` 的 WAF 規則允許。簽章會自動驗證 |
| Akamai、HUMAN | 將「ChatGPT Agent」項目設為允許 |
| Vercel | 若未以安全規則擋下，則不需要變更 |
| 其他 | 以 `Signature-Agent` 的值與公開金鑰驗證簽章後，再設定允許的例外 |

允許的設定會套用到整個網站，因此指南說明，各頁面的存取限制請另外保留。依據該指南，不需要商品 Feed 或外掛程式。

### 2. 與支付業者一同重新檢視盜刷偵測的設定

ChatGPT 雲端瀏覽器的操作，可能會觸發機器人偵測。OpenAI 說明，正逐步擴大以 HTTP 的 `Forwarded` 標頭傳遞使用者資訊（IP 所在國家、語言、時區等）的機制。若自家有運作盜刷偵測，指南建議開始觀察這個標頭。

OpenAI 發表，正與防盜刷的 Forter、Riskified、Sardine、Signifyd，以及支付業者 Adyen、Checkout.com、Stripe 合作，讓系統能辨識正當的 AI 代理購買。

### 3. 整理商品資訊（選擇性）

Playbook 也建議，在 ChatGPT 上申請並通過商家認證，再提供含價格與庫存的最新商品 Feed。申請步驟與商品 Feed 的項目，請參閱「[ChatGPT Business Hub 是什麼](/zh-hant/ec-guide/ec-marketing/chatgpt-business-hub-cross-border-ec/)」。用於確認庫存等用途的外掛程式與 WebMCP 工具也是選項之一，但並非必要。

## 日本業者現在可以做的事

日本業者現在該做的，不是導入 Wallet，而是確認自家網站有沒有誤拒 AI 代理的購物。由於 Wallet 的使用者僅限美國，不需要匆忙因應。

1. **決定是否已向美國銷售，或預計向美國銷售**：若不是以美國為對象，目前的影響應該不大
2. **向 CDN、防火牆與支付業者確認盜刷偵測的設定**：詢問附有簽章的 AI 代理存取，以及 `Forwarded` 標頭的處理方式
3. **整理英文商品頁、美元計價的價格，以及配送與退貨政策**：AI 代理在搜尋、比較商品時讀取的，是自家網站上的資訊
4. **決定退貨、退款的詢問處理方式**：即使是經由 AI 代理下的訂單，窗口仍是店家

## 跨境電商工具 Leap 能做到的事

Leap 是一款連招攬客戶都能交給 AI 的跨境電商工具。跨境電商網站在支付、幣別與銷售國家方面的規格如下（2026年11月時點）。不涵蓋經由 AI 代理購買的因應。

| 項目 | Leap 的規格 |
|---|---|
| 支付方式 | 信用卡（Visa、Mastercard）。B2B 專用電商也支援銀行轉帳與請款單付款 |
| 手續費 | 銷售額的6%（含信用卡刷卡手續費） |
| 幣別 | 美元、歐元、日圓。依商品選擇基準幣別後，會以前一天的匯率自動換算並顯示 |
| 銷售國家 | 可依商品設定銷售國家，未設定的國家不會顯示該商品 |

費用請參閱[價格頁面](https://www.leap.site/zh-hant/pricing/)。

## 常見問題（FAQ）

**Q. ChatGPT Wallet 在日本可以使用嗎？**

A. OpenAI 的官方公告、說明中心與發行說明，都沒有在日本提供的記載。說明中心寫明，適用對象是居住在美國，並持有美國帳單地址與美國發行的符合條件信用卡的使用者。

**Q. ChatGPT Wallet 哪些方案可以使用？**

A. 發表時的適用對象是 Pro 使用者。2026年12月2日的發行說明指出，美國符合條件的 Plus 與 Pro 使用者，只要能使用 dots，就能使用 Wallet。

**Q. 店家為了支援 Wallet，需要新的支付串接嗎？**

A. 不需要。OpenAI 的指南說明，不需要 Wallet 專用的串接，既有的結帳與付款表單可以直接使用。不過，建議確認機器人防護與盜刷偵測不會擋下 AI 代理的購買。

**Q. AI 會擅自購物嗎？**

A. 就目前而言，是每次購買都由使用者確認內容，並以生物辨識核准的機制。設定上限與期間、讓 AI 代理全權代為處理的功能，是 OpenAI 提出的未來構想，尚未提供。

**Q. 退貨或退款應該找誰？**

A. 窗口是店家。說明中心寫明，付款遭拒或不認得的扣款，請聯絡信用卡發卡機構；Wallet 的錯誤，請聯絡 OpenAI 客服。

## 總結與思考

ChatGPT Wallet 顯示，AI 不只是挑選商品，連到付款前一步都能代為完成的時代已經開始。不過就目前而言，適用對象僅限美國的使用者，在日本提供與否，官方並未說明。每次購買都需要使用者核准，這一點也與完全自動購買不同。

由此可以看出，即使由 AI 代理購物，收款的仍是業者自家的結帳流程。比起新建支付串接，在實務上更先見效的是：不擋下 AI 代理的存取、重新檢視盜刷偵測，以及建立退貨、退款的窗口。

Leap 是一款連招攬客戶都能交給 AI 的跨境電商工具。只要透過對話，就能完成多語言、多幣別跨境電商網站的建置，以及 SEO、電子報等海外招攬客戶的工作。

## 參考資料

- [Introducing ChatGPT Wallet - OpenAI](https://openai.com/index/introducing-chatgpt-wallet/)
- [Making purchases with ChatGPT Wallet - OpenAI Help Center](https://help.openai.com/en/articles/20001654-making-purchases-with-chatgpt-wallet)
- [ChatGPT release notes - OpenAI Help Center](https://help.openai.com/en/articles/6825453-chatgpt-release-notes)
- [Introducing dots - OpenAI](https://openai.com/index/introducing-dots/)
- [Accept payments - OpenAI Developers](https://developers.openai.com/commerce/guides/accept-payments.md)
- [Agent Access - OpenAI Developers](https://developers.openai.com/commerce/agent-access.md)
- [Commerce - OpenAI Developers](https://developers.openai.com/commerce)
- [OpenAI launches ChatGPT Wallet for AI purchases through retailer checkouts - Digital Commerce 360](https://www.digitalcommerce360.com/2026/11/16/openai-chatgpt-wallet-for-ai-purchases-through-retailer-checkouts/)
- [OpenAI launches ChatGPT Wallet for agentic payments in the US - The Paypers](https://thepaypers.com/payments/news/openai-launches-chatgpt-wallet-for-agentic-payments-in-the-us)
- [ChatGPT Wallet launches in the US, agents shop on your behalf (Japanese) - Impress Watch](https://www.watch.impress.co.jp/docs/news/2156473.html)
- [價格 - Leap](https://www.leap.site/zh-hant/pricing/)
