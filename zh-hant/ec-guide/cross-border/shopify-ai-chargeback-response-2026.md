---
layout: ec-guide-post.njk
title: "Shopify 拒付回應可由 AI 撰寫｜新功能內容與跨境電商的因應對策（2026 年 11 月）"
description: "Shopify 於 2026 年 11 月 25 日，將由 AI 撰寫拒付（chargeback）反駁文的功能擴大到所有爭議原因。本文依官方資訊，說明自動加入的付款證據、AI 代理訂單的紀錄、提出異議的步驟與期限、日本 1,300 日圓的手續費與損失試算、自動接受的注意事項，以及跨境電商的拒付對策。"
thumbnail: https://images.unsplash.com/photo-1523995462485-3d171b5c8fa9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80
date: 2026-11-30
topic: cross-border
locale: zh-hant
tags:
  - ec-guide
  - 跨境電商
  - Shopify
  - 拒付
  - AI
author: Leap 編輯部
author_image: https://placehold.co/100x100/e2e8f0/94a3b8?text=Leap
author_bio: 電商業務專家團隊
---

## 【一分鐘速覽】Shopify 的拒付回應有什麼改變？

Shopify 於 2026 年 11 月 25 日，將由 AI 撰寫拒付（持卡人向銀行或發卡機構要求取消付款的程序）反駁文的功能，擴大到所有爭議原因。在此之前，只有「商品未送達」的爭議適用。

- **AI 撰寫的反駁文**：結合商家提交的證據與自動加入的證據製作而成。預設為開啟，也可以選擇不使用
- **自動加入證據**：針對盜刷爭議，會加入安全碼與地址的比對結果，以及 3D Secure（持卡人身分驗證）的紀錄。AI 購物助理代為下單的訂單，則會加入付款核准的紀錄
- **什麼都不做可能就會輸**：被判斷為勝算極低的拒付，若在期限前沒有回應，會被自動接受
- **費用**：日本 Shopify Payments 的手續費為每件 1,300 日圓，勝訴後會退還
- **商家需要自行準備的資料**：與買家的往來訊息、簽收紀錄、購買當時的商品頁面等

本文依據 Shopify 的官方資訊，說明新功能的內容、提出異議的步驟、損失試算，以及海外訂單的因應對策。資訊以 2026 年 11 月 30 日時點為準。

## 什麼是拒付

拒付（chargeback）是指持卡人對帳款提出異議，由銀行取消該筆付款的程序。使用 Shopify Payments（Shopify 的支付服務）時，被爭議的金額與拒付手續費會立即被扣除。決定結果的不是 Shopify，而是買家的銀行與發卡機構。

### 拒付與查詢、退款的差異

拒付與查詢的差異，在於審查期間款項是否被扣除。查詢是指銀行在收到買家的疑問或疑慮後，向商家確認的程序。

| | 拒付 | 查詢 | 一般退款 |
|---|---|---|---|
| 發起者 | 買家（聯絡銀行） | 買家（聯絡銀行） | 商家 |
| 款項的流向 | 立即扣除 | 調查期間不扣除 | 由商家退款 |
| 拒付手續費 | 日本為 1,300 日圓 | 無（進入拒付後才會產生） | 無 |
| 開始後的退款 | 無法退款 | 全額退款後，就無法再發起拒付 | － |

關於查詢階段的退款，官方說明中心的說法並不一致。有的頁面表示，若爭議合理即可全額退款；也有頁面寫著「可以退款，但不建議」。若只退部分款項，仍可能演變成全額拒付。

### 拒付發生的原因

拒付最常見的原因是盜用。此外還有不認得的扣款、重複扣款、未收到商品、與說明不符、退款未處理、訂閱取消等。除了被盜的信用卡之外，家人在持卡人不知情的情況下購買，也可能被當作盜刷提出爭議。

## 2026 年 11 月 25 日 Shopify 拒付功能的 4 項改變

Shopify 拒付功能的改變，包括反駁文、付款證據、AI 代理訂單的證據，以及通知，共 4 項。

### AI 反駁文：所有爭議原因都適用

AI 反駁文預設會加入 Shopify Payments 信用卡付款的拒付與查詢回應中。它會依各爭議原因代碼，針對發卡機構與銀行要求的內容作答，證據則依照支持主張的順序，加上標題後排列。

不想使用時，請在證據提交表單中取消勾選「包含 Shopify 產生的洞察以強化反駁資料（建議）」。

### 盜刷爭議：自動加入付款證據

針對「並非本人核准」的爭議，即使商家不去尋找，也會自動加入下列證據。

- 信用卡安全碼（CVV）與地址驗證（AVS）的結果、授權碼
- 3D Secure 的驗證詳情（買家已完成驗證，且結果支持商家主張時）
- 面對面付款時的晶片資料與收據
- Visa 的情況下，符合「Compelling Evidence 3.0」條件、同一買家過去沒有問題的訂單

### 經由 AI 代理的訂單：加入付款核准紀錄

由 AI 購物助理代為下單時，買家設定的支出上限、結帳時的付款核准，以及（若可得知）助理的名稱，會自動作為證據加入。經由 AI 的訂單在管理後台看起來與一般訂單相同，只憑商家自己的紀錄，無法證明買家設定了什麼。

另外，2026 年 11 月 23 日的公告指出，讓 AI 代替買家購物的「代理式結帳（agentic checkout）」也可以在 ChatGPT 中使用。符合條件的商店在部分設定的情況以外，預設為啟用。條件之一是向美國買家銷售，商店所在地則可以在美國以外。不想接受時，可以在 ChatGPT 的設定中關閉，但使用 Shop 技能或 Shop App 的購買不會因此停止，其他方式也可能無法防止。

### 通知：也能送達負責的員工

爭議的發生、階段變化與勝敗通知，現在除了商店擁有者之外，負責的員工也能透過電子郵件、推播通知與管理後台收到。請在「設定」的「通知」中的「員工通知」，開啟「訂單爭議的更新」。只有具備管理爭議權限的員工會收到，僅登錄電子郵件地址的對象不會收到。既有商店只有擁有者是開啟的，若跨境電商另有專人負責，請確認這項設定。

## 如何對 Shopify 拒付提出異議

對 Shopify 拒付的因應方式有 3 種：「提出證據爭取」、「同意」、「請買家撤回」。同意時，手續費不會退還。撤回只有買家才能進行，並須將銀行開立的正式撤回文件作為證據寄出。即使買家說「已撤回」，也不代表問題已解決，因此一定要提交證據。

### 提出異議的步驟

提出異議要從 Shopify 管理後台的訂單進行。

1. 在「訂單管理」開啟目標訂單，確認原因與期限
2. 在拒付的橫幅點擊「新增證據」
3. 依證據種類新增檔案並儲存
4. 按下「立即提交」，或等待期限當天自動提交

不過，若顯示「證據不足，無法對此拒付提出異議」，等待也不會被提交。在期限前，必須新增證據、編輯回應或提交，三者擇一。

### 期限與檔案條件

證據的提交期限，通常是從爭議發起後 7 至 21 天。

| 項目 | 內容（Shopify Payments，2026 年 11 月時點） |
|---|---|
| 提交期限 | 通常為 7 至 21 天。若沒有顯示時間，為商店時區當天的晚上 11 點 59 分 |
| 提交後的編輯 | 提早提交後，就無法再編輯 |
| 審查 | 提交後最長 75 天 |
| 檔案 | PDF、JPEG、PNG。每個檔案與各證據種類的合計最多 2.5MB，整體最多 3.5MB。PDF 須少於 50 頁 |
| 不可放入的內容 | 音訊、影片、外部連結、要求以電話或電子郵件確認的請求 |
| 判斷確定 | 無法再提出申訴。勝訴後，銀行仍可能就同一筆交易再次提出爭議 |

PayPal 等外部支付服務的爭議，程序與期限可能不同。

## Shopify 拒付手續費與損失試算

日本 Shopify Payments 的拒付手續費為每件 1,300 日圓（2026 年 11 月時點）。勝訴時，被爭議的金額與手續費會在下一次撥款（Shopify 的匯款）時退還。依結果不同，也可能只退回一部分。若買家的付款方式所屬國家與商店不同，金額會受到匯率影響。

下表是以一筆海外訂單（假設銷售額 12,000 日圓、成本 4,000 日圓、國際運費 3,000 日圓）為例，在商品沒有退回的情況下，依結果計算手邊所剩金額的本文試算。不含支付手續費、關稅與匯差。

| 結果 | 計算 | 手邊所剩金額 |
|---|---|---|
| 勝訴 | 12,000 日圓－4,000 日圓－3,000 日圓 | 5,000 日圓 |
| 查詢階段全額退款 | 0 日圓－4,000 日圓－3,000 日圓 | －7,000 日圓 |
| 拒付敗訴 | 0 日圓－4,000 日圓－3,000 日圓－1,300 日圓 | －8,300 日圓 |

在這個例子中，要彌補敗訴的 8,300 日圓，需要 2 筆每筆剩下 5,000 日圓的訂單。勝訴與敗訴的差距為 13,300 日圓，所以準備反駁是值得投入的。

## 跨境電商的拒付對策

跨境電商的拒付對策有兩大支柱：在出貨前攔下可疑訂單，以及留下配送與聯絡的紀錄。即使由 AI 撰寫反駁文，證據齊全也不一定能勝訴，銀行也可能做出對買家有利的判斷。

### 在出貨前攔下可疑訂單

在 Shopify 中，可以透過下列功能在出貨前確認詐欺訂單。

- **詐欺分析**：以低、中、高顯示符合條件的信用卡訂單的拒付風險。高風險的訂單，請以驗證、取消或退款的方式處理
- **手動收款確認**：在收到款項前，可以先確認高風險的訂單
- **Shopify Flow**：可對高風險訂單自動標記，或予以保留、取消
- **3D Secure**：Shopify Payments 會在發卡機構或法規要求等情況下自動使用。經過驗證的付款，針對「我沒有核准」的爭議，責任通常會轉由發卡機構承擔。在日本，原則上要求所有電商特約商店在 2025 年 3 月底前導入「EMV 3-D Secure」
- **地址比對（AVS）**：對於寄往美國、英國、加拿大的商品，建議考慮只出貨比對通過的訂單

### 依原因留下證據

針對海外訂單，請依各爭議原因留下下列紀錄。

| 爭議原因 | 應保留的證據 | 避免發生的對策 |
|---|---|---|
| 未收到商品 | 追蹤號碼、送達證明（最好有簽收或照片）、寄往下單地址的紀錄 | 配送延遲時主動通知買家。高額訂單要求簽收 |
| 與說明不符、損壞 | 購買當時的商品頁面、出貨前的照片、往來訊息 | 讓圖片與說明正確，並妥善包裝以免運送途中損壞 |
| 不認得的扣款 | 買家的聯絡、過去的訂單紀錄 | 讓帳單上顯示的名稱是店名或網域名稱，並寄送收據 |
| 退款未處理 | 退款紀錄、退貨追蹤、退款條件 | 將退貨條件放在容易找到的地方，並儘早退款 |
| 金額與預期不同 | 逐項列出的收據、付款前的金額、處理時的匯率 | 事先說明稅金、運費、幣別換算的條件 |

管理後台的訂單資訊與追蹤號碼會自動加入，部分物流業者的送達照片也會一併加入。其他證據，請將追蹤頁面與聯絡畫面製成圖片，附上能看出日期與內容的說明，並把最有力的放在最前面。遇到通關延誤時的聯絡訊息，以及以買家語言撰寫的退貨條件，若一併留存也會有幫助。

### 盡快回覆詢問

盡快回覆詢問，是減少拒付的對策之一。卡組織期待買家在向銀行提出爭議前，先與商家嘗試解決。請讓聯絡方式一目了然，並建立不會因語言或時差而延誤回覆的機制。連招攬客戶都能交給 AI 的跨境電商工具 Leap，可以在清單中統一管理表單來的詢問，並把回覆文的撰寫交給 AI 聊天處理。

## 拒付率偏高會怎麼樣

拒付率偏高時，Shopify Payments 的部分撥款可能被保留，或是變得無法對爭議進行抗辯。拒付率是以當月的拒付件數，除以同月的符合條件交易件數，勝訴的件數也計算在內。

過去 90 天的拒付率達到 1.5% 以上時，可能會被自動納入「網路爭議解決計畫（NDRP）」。一旦納入，新的爭議會自動全額退款而無法抗辯，在日本每件還要負擔 1,300 日圓的手續費，並保留撥款的 10% 作為保留金。未達最低訂單數的商家不在此限。例如，90 天的符合條件交易有 200 件，只要 3 件拒付就會達到 1.5%。

與其期待 AI 的反駁文提高勝率，減少爭議本身對拒付率的效果更大。關於支付服務整體的選擇方式，請參閱「[跨境電商支付服務比較](/zh-hant/ec-guide/cross-border/cross-border-ec-payment-service-comparison/)」。

## 常見問題（FAQ）

**Q. Shopify 的拒付有保障嗎？**

A. 日本的商店不在 Shopify 保障方案「Shopify Protect」的適用範圍內。Shopify Protect 是針對使用 Shop Pay 的美國商店的符合條件訂單，保護其免受詐欺訂單與不認得的拒付影響的功能。Shopify 也不會補償銀行取消的款項。

**Q. 對 Shopify 的拒付提出異議的期限到什麼時候？**

A. 通常是爭議發起後 7 至 21 天。超過管理後台顯示的期限後，無一例外都不能再新增證據。

**Q. 遇到拒付，銷售額會怎麼樣？**

A. 被爭議的金額與手續費（日本為每件 1,300 日圓）會立即被扣除。勝訴的話兩者都會退還，敗訴的話兩者都會損失。

**Q. 只要取消詐欺訂單，就一定能避免拒付嗎？**

A. 不一定能避免。取消可以降低風險，但無法阻止銀行提出拒付。

**Q. 可以拒絕拒付嗎？**

A. 款項會立即被扣除，但可以提出證據進行抗辯。除了 AI 反駁文與自動加入的證據之外，請再補上與買家的往來訊息等只有自己才有的證據。

## 總結與思考

Shopify 的拒付功能在 2026 年 11 月 25 日的更新後，所有爭議原因的反駁文都會自動撰寫，付款證據也會自動加入。AI 購物助理的訂單，也會留下買家核准的紀錄。

變成自動的，是「撰寫」以及「蒐集 Shopify 持有的資料」。通知延誤的聯絡訊息、購買當時的商品頁面、不會自動加入的簽收紀錄等，仍由商家自行補上。AI 能承擔的部分愈多，差別就愈取決於平常是否持續留下出貨與聯絡的紀錄。

Leap 是一款連招攬客戶都能交給 AI 的跨境電商工具。只要透過對話，就能完成多語言、多幣別跨境電商網站的建置，以及 SEO、電子報等海外招攬客戶的工作。

## 參考資料

- [Get AI-written responses for every chargeback reason（2026 年 11 月 25 日） - Shopify Changelog](https://changelog.shopify.com/posts/get-ai-written-responses-for-every-chargeback-reason)
- [Fraud and unauthorized chargebacks now include payment verification proof（2026 年 11 月 25 日） - Shopify Changelog](https://changelog.shopify.com/posts/fraud-and-unauthorized-chargebacks-now-include-payment-verification-proof)
- [Get more evidence for chargebacks on Agentic orders（2026 年 11 月 25 日） - Shopify Changelog](https://changelog.shopify.com/posts/get-more-evidence-for-chargebacks-on-agentic-orders)
- [Choose which staff get chargeback notifications（2026 年 11 月 25 日） - Shopify Changelog](https://changelog.shopify.com/posts/choose-which-staff-get-chargeback-notifications)
- [Manage agentic checkout for ChatGPT（2026 年 11 月 23 日） - Shopify Changelog](https://changelog.shopify.com/posts/manage-whether-ai-agents-can-buy-your-products-for-shoppers-through-chatgpt)
- [Chargeback and inquiry process - Shopify Help Center](https://help.shopify.com/en/manual/payments/chargebacks/chargeback-process)
- [Resolve a chargeback or inquiry - Shopify Help Center](https://help.shopify.com/en/manual/payments/chargebacks/resolve-chargeback)
- [Managing chargebacks in the admin - Shopify Help Center](https://help.shopify.com/en/manual/payments/chargebacks/chargebacks-in-admin)
- [Chargeback and inquiry reasons - Shopify Help Center](https://help.shopify.com/en/manual/payments/chargebacks/chargeback-reasons)
- [Preventing chargebacks and inquiries - Shopify Help Center](https://help.shopify.com/en/manual/payments/chargebacks/preventing-chargebacks)
- [Chargeback monitoring with Shopify Payments - Shopify Help Center](https://help.shopify.com/en/manual/payments/chargebacks/chargeback-monitoring)
- [Network dispute resolution programs - Shopify Help Center](https://help.shopify.com/en/manual/payments/chargebacks/network-dispute-resolution-programs)
- [Staff notifications - Shopify Help Center](https://help.shopify.com/en/manual/fulfillment/setup/notifications/staff-notifications)
- [Fraud analysis - Shopify Help Center](https://help.shopify.com/en/manual/fulfillment/managing-orders/protecting-orders/fraud-analysis)
- [Preventing fraud - Shopify Help Center](https://help.shopify.com/en/manual/payments/fraud-prevention/preventing-fraud)
- [PSD2 and 3D Secure checkout - Shopify Help Center](https://help.shopify.com/en/manual/payments/shopify-payments/transactions/psd2-and-3d-secure-checkout)
- [Selling on ChatGPT - Shopify Help Center](https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts/chatgpt)
- [信用卡付款時的身分驗證服務（EMV 3-D Secure）導入說明（日文） - JCB](https://www.jcb.co.jp/merchant/release/emv3-dsecure.html)
