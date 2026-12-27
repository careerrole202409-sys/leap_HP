---
layout: ec-guide-post.njk
title: Shopee支援串接NEXT ENGINE：七大市場的訂單與庫存管理、費用及設定重點（2026年11月）
description: Shopee Japan於2026年11月25日宣布與NEXT ENGINE串接訂單與庫存資料。本文依官方資訊，說明串接所需的Bynd費用、7個市場與6個國家／地區的標示差異、庫存同步時間、設定步驟與注意事項，並試算每月30筆、100筆、300筆訂單時增加的費用。
thumbnail: https://images.unsplash.com/photo-1508964942454-1a56651d54ac?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80
date: 2026-11-30
topic: cross-border
locale: zh-hant
tags:
  - ec-guide
  - 跨境電商
  - Shopee
  - NEXT ENGINE
  - 庫存管理
author: Leap 編輯部
author_image: https://placehold.co/100x100/e2e8f0/94a3b8?text=Leap
author_bio: 電商業務專家團隊
---

## 【一分鐘速覽】Shopee與NEXT ENGINE的串接

Shopee Japan於2026年11月25日宣布，電商平台「Shopee」與日本的電商一元化管理系統「NEXT ENGINE」之間，已可串接訂單與庫存資料。串接需使用Sterfield公司的跨境電商管理系統「Bynd」。

- **可以做什麼**：把Shopee的訂單匯入NEXT ENGINE，並把NEXT ENGINE的庫存反映到Shopee
- **適用市場**：Shopee的公告列出台灣、新加坡、馬來西亞、泰國、菲律賓、越南、巴西共7個市場。Bynd官網標示的是不含巴西的6個國家／地區，若要銷往巴西，申請前請先確認
- **費用**：Bynd的初期費用為10萬日圓，月費39,800日圓（不含稅），銷售手續費1%。NEXT ENGINE的費用與Shopee的手續費另計
- **同步時間**：Shopee的訂單會即時傳到NEXT ENGINE，NEXT ENGINE的庫存異動約10分鐘後同步到Bynd
- **每筆訂單增加的費用**：售價4,000日圓的商品每月賣出100筆時約473日圓，300筆時約204日圓（本文試算）

以上資訊截至2026年11月30日。

## Shopee與NEXT ENGINE的串接是什麼

Shopee與NEXT ENGINE的串接，是指透過Bynd作為中介，讓Shopee的訂單與庫存資料能在NEXT ENGINE中統一管理的機制。NEXT ENGINE的官方手冊也說明，與Shopee串接必須使用Bynd。

| 服務 | 營運公司 | 角色 |
|---|---|---|
| Shopee | Shopee Japan（日本法人） | 向東南亞、台灣、巴西買家銷售的電商平台 |
| Bynd | Sterfield | 管理Shopee的商品、訂單與出貨，並負責與NEXT ENGINE串接 |
| NEXT ENGINE | NE | 統一管理多個電商平台與自家電商的訂單及庫存 |

### 庫存串接早在2026年7月就已開始

Bynd與NEXT ENGINE的庫存自動串接，是Sterfield在2026年7月7日發表的功能。7月的發表同樣說明，Shopee的訂單與庫存扣減資訊會自動傳到NEXT ENGINE。當時的適用對象是不含巴西的6個國家／地區。

11月的公告，則是Shopee的日本法人以支援7個市場的訂單與庫存串接形式所做的介紹。

### 巴西的標示在官方頁面之間不一致

巴西在Shopee的公告中屬於支援市場，但不在Bynd官網的支援國家／地區之列（2026年11月時點）。Sterfield的Shopee支援頁面也分別標示：從日本可銷售的國家／地區為7個，能以Bynd批次上架的為亞洲6個國家／地區。

另外，在Shopee新開店時，最初能選擇的市場只有新加坡、台灣、馬來西亞、菲律賓其中之一。並不是一開始就能在7個市場全部開店。

## 串接後可以做什麼

### 可以在NEXT ENGINE確認訂單

Shopee產生的訂單資訊可以匯入NEXT ENGINE，與國內電商的訂單一併管理。在Bynd的設定中，要登錄NEXT ENGINE的「訂單資訊匯入用電子郵件地址」，並將「向NEXT ENGINE發送訂單通知」設為開啟。訂單郵件匯入後，NEXT ENGINE的訂單管理畫面［新受理］會建立訂單單據，並分配庫存。

### 庫存更新自動化

NEXT ENGINE的庫存一有變動，就會透過Bynd反映到Shopee的庫存。Shopee有訂單進來時，NEXT ENGINE的庫存也會減少。

| 資料方向 | 同步時間 |
|---|---|
| Shopee（Bynd）的訂單 → NEXT ENGINE | 訂單產生後即時 |
| NEXT ENGINE的庫存異動 → Shopee（Bynd） | 庫存異動後約10分鐘 |

庫存串接可以減少超賣（賣出的數量超過庫存）與漏賣，但無法完全避免。NEXT ENGINE的官方Q&A說明，庫存更新處理每5至10分鐘執行一次，若5分鐘內訂單大量湧入，可能發生超賣。對於熱門商品與特賣商品，依官方Q&A的建議，事先把庫存登錄得少一點會比較保險。

### 可用日文處理上架與客服詢問（Bynd的功能）

Bynd會從日文的電商網站匯入商品資訊，由AI進行翻譯、設定分類與換算幣別後，上架到Shopee。買家的聊天訊息由AI自動回覆，AI難以回覆的詢問，則可以直接用日文回覆收到的郵件。聊天訊息每小時接收一次。Bynd能在一個畫面管理6個國家／地區的店鋪，也可以委託代辦開店申請與銷售營運。

## 費用是多少？Bynd與NEXT ENGINE的費用

串接的主要費用，是Bynd的費用與NEXT ENGINE的費用（2026年11月時點）。

| 項目 | Bynd | NEXT ENGINE（不含稅） |
|---|---|---|
| 初期費用 | 100,000日圓 | 0日圓 |
| 月費 | 39,800日圓（不含稅） | 3,000日圓（訂單200筆以內） |
| 依筆數、銷售額計算的費用 | 銷售手續費1% | 201至400筆為每筆35日圓，401至1,000筆為每筆30日圓，1,001至3,000筆為每筆25日圓等 |
| 其他 | 合約自動續約。辦妥解約手續的當月月底即可終止 | 自簽約滿1年起，每年收取維護費15,000日圓。付費應用程式另計 |

NEXT ENGINE增加店鋪數量不另收費，所以即使為Shopee的每個市場各建立一間店鋪，增加的也只有依訂單筆數計算的費用。已取消的訂單，只要訂單資料已匯入，同樣列入計費。

### 試算：每月30筆、100筆、300筆的增加費用

以下試算的對象，是在NEXT ENGINE每月管理300筆國內訂單的業者，開始在Shopee銷售單價4,000日圓商品時增加的費用。金額均不含稅，Bynd的手續費以銷售額的1%計算。

| 費用 | 每月30筆 | 每月100筆 | 每月300筆 |
|---|---|---|---|
| Bynd的月費 | 39,800日圓 | 39,800日圓 | 39,800日圓 |
| Bynd的銷售手續費（1%） | 1,200日圓 | 4,000日圓 | 12,000日圓 |
| NEXT ENGINE依量計費的增加額 | 1,050日圓 | 3,500日圓 | 9,500日圓 |
| **增加費用合計** | **42,050日圓** | **47,300日圓** | **61,300日圓** |
| 每筆訂單 | 約1,402日圓 | 473日圓 | 約204日圓 |
| 占銷售額的比例 | 約35.0% | 約11.8% | 約5.1% |

表中未計入Bynd的初期費用。若分12個月攤提，每月約8,333日圓，每月100筆時每筆訂單會再增加約83日圓。增加費用的大部分是月費這類固定費用，因此筆數越多，每筆訂單的負擔就越輕。

### Shopee的手續費也要另計

Shopee不收取初期費用與月費等固定費用，但商品售出時會收取銷售手續費等費用。一般賣家的費率如下（2026年11月時點，含VAT）。

| 市場 | 銷售手續費 | 付款手續費 |
|---|---|---|
| 台灣 | 12.75%（12月11日起為14.55%） | 2.50% |
| 菲律賓 | 9.46% | 2.24% |
| 巴西 | 13.75% | 2.00% |
| 新加坡 | 15.75% | 3.00% |
| 越南 | 16.00% | 6.00% |
| 馬來西亞 | 19.17% | 3.78% |
| 泰國 | 21.13% | 3.21% |

在新加坡、馬來西亞、越南、泰國、巴西，還會加收2%（未含VAT）的流量成長手續費。包含菲律賓的平台運費、馬來西亞與越南每筆訂單手續費在內的各市場試算，已在[Shopee與eBay的比較](/zh-hant/ec-guide/cross-border/shopee-vs-ebay-comparison/)中介紹。

以台灣為例，4,000日圓的商品每月賣出100筆時，Shopee手續費15.25%為61,000日圓。加上Bynd與NEXT ENGINE的增加費用47,300日圓，合計108,300日圓，約占銷售額40萬日圓的27.1%（假設買家未另付運費，運費與包裝費等另計）。

## 設定步驟

設定在Bynd與NEXT ENGINE的管理畫面中進行，不需要特別的開發。依Bynd官方手冊（2026年11月26日更新）與NEXT ENGINE官方手冊整理的流程如下。

1. **讓商品代碼一致**：把Bynd的商品代碼（有款式的商品為SKU）改成與NEXT ENGINE的商品代碼相同
2. **在NEXT ENGINE新增通用店鋪**：像「Shopee台灣」這樣，依Shopee的每個市場建立店鋪
3. **設定訂單匯入**：把通用店鋪的「訂單資訊匯入用電子郵件地址」登錄到Bynd，並把「向NEXT ENGINE發送訂單通知」設為開啟
4. **在Bynd開啟庫存同步**：在銷售管道的編輯頁面，開啟庫存串接與「從NEXT ENGINE同步庫存」，並核發認證資訊
5. **在NEXT ENGINE輸入認證資訊**：在店鋪的編輯畫面，輸入庫存更新用URL、商店帳號與認證金鑰，庫存更新API的版本選擇「Ver.2」
6. **綁定商品**：在「商城商品批次登錄」的「庫存串接設定」中選擇對象的Shopee店鋪，並上傳CSV
7. **啟動庫存自動更新**：把NEXT ENGINE自動執行處理中的「庫存更新處理」設為啟動

Bynd說明，從申請到開始銷售約需1至2個月。

## 容易忽略的注意事項

### 庫存的設定

- **不要使用店鋪間的庫存共用**：若使用Bynd的「在店鋪之間共用庫存」，店鋪之間的庫存數量可能出現落差。串接的商品請取消勾選
- **不要讓多個商品使用相同的商品代碼**：在Bynd中，為了避免錯誤更新，該商品會被排除在庫存同步之外
- **新商品以庫存數0登錄**：庫存數會被NEXT ENGINE傳來的數量覆蓋
- **只登錄的話會一直顯示售罄**：在NEXT ENGINE的庫存有變動之前，不會傳送庫存數。想立刻開賣時，請在NEXT ENGINE更新庫存數
- **每次有新商品都要綁定**：在NEXT ENGINE的「庫存串接設定」中，把新商品加到對象的Shopee店鋪
- **商品資訊要在Bynd修改**：即使在Shopee的管理畫面修改，之後再用Bynd更新時，仍會被Bynd的內容覆蓋

### 出貨與取消

Shopee物流服務「SLS」的出貨，要使用Bynd寄來的出貨請求通知郵件。流程是從郵件中的URL列印標籤，一筆訂單包成一個包裹，寄到日本國內的Shopee倉庫。也能開立日本郵便EMS的單據，但只有部分賣家可以使用。通知是在每小時整點確認之後才發送，所以最多可能比Shopee的通知晚59分鐘。

買家在出貨前取消訂單時，有些情況不需要核准就會直接成立取消。收到Bynd的取消通知後，請停止該筆訂單的出貨。取消時NEXT ENGINE的庫存是否會自動恢復，Bynd的串接手冊中沒有記載，導入前請先確認。

## 比較Shopee的庫存管理方式

Shopee的庫存管理，有在Shopee管理畫面更新的方法，以及與外部管理系統以API串接的方法。若沒有使用NEXT ENGINE，庫存管理系統「Rakuraku Zaiko」也是候選之一。它支援包含Shopee在內的32個主要電商平台與購物車（2025年9月公開的官方文章），初期費用免費，月費為付費。

連同自家電商一併比較的結果如下（2026年11月時點）。

| 項目 | 手動營運Shopee | Bynd＋NEXT ENGINE | Leap（自家電商） |
|---|---|---|---|
| 初期費用 | 0日圓 | 100,000日圓（Bynd） | 0日圓（使用範本時） |
| 月費 | 0日圓 | Bynd 39,800日圓（不含稅）＋NEXT ENGINE 3,000日圓起（不含稅） | 0日圓起（不含稅） |
| 手續費 | Shopee的銷售手續費、付款手續費等 | 左述手續費＋Bynd的1% | 銷售額的6%（含信用卡付款手續費） |
| 銷售地區 | 7個市場 | 6個國家／地區（Shopee的公告為7個市場） | 主要22個國家 |
| 庫存管理 | 在Shopee管理畫面更新 | 與NEXT ENGINE自動同步 | 以聊天與表單管理 |
| 語言 | 英文（台灣為繁體中文） | AI翻譯 | 1種語言（免費）、3種語言（入門）起 |
| 幣別與付款 | 以Payoneer收取銷售款 | 同左。商品價格的幣別由Bynd換算 | 美元、歐元、日圓。信用卡 |
| 招攬客戶 | Shopee的活動與廣告 | 同左 | 多語言部落格（SEO/AIO）、電子報（依方案） |
| B2B支援 | 公開頁面上未確認到專用功能 | 未確認到Shopee上的專用功能 | B2B專用購物車 |

- 只想試試Shopee賣不賣得動、筆數不多的話，建議**先從Shopee管理畫面的手動作業開始**
- 已在使用NEXT ENGINE，Shopee的筆數增加，開始在意更新的工夫與超賣的話，適合**Bynd＋NEXT ENGINE**
- 想包含歐美在內的海外，以自有品牌從招攬客戶開始經營的話，適合**連招攬客戶都能交給 AI 的跨境電商工具 Leap**

自家電商不像電商平台那樣已經聚集了買家。請依想先在平台快速試水溫，還是想培養自家網站來選擇，也可以考慮兩者並用。

### NEXT ENGINE可用的其他跨境電商通路

NEXT ENGINE的支援平台與購物車清單中，除了Shopee，還有Shopify、eBay、Cafe24、Live Commerce、Zenplus等（2026年11月時點）。其中Shopify、eBay、Cafe24、Zenplus的自動串接需要使用應用程式。

## 常見問題（FAQ）

**Q. 只用NEXT ENGINE就能與Shopee串接嗎？**

A. 不行。NEXT ENGINE的官方手冊說明，與Shopee串接必須使用Sterfield的Bynd。Bynd的合約與費用需另外負擔。

**Q. Shopee的庫存要幾分鐘才會反映？**

A. 在NEXT ENGINE的庫存變動後約10分鐘。Shopee的訂單在產生後會即時串接到NEXT ENGINE。

**Q. 有哪些支援Shopee的庫存管理工具？**

A. 有NEXT ENGINE（經由Bynd）與Rakuraku Zaiko等。

**Q. 巴西Shopee的庫存也能串接嗎？**

A. 官方頁面的標示不一致，申請前需要確認。Shopee Japan的公告為包含巴西的7個市場，Bynd官網則為不含巴西的6個國家／地區（2026年11月時點）。

**Q. 為什麼Shopee的商品一直顯示售罄？**

A. 可能是NEXT ENGINE的庫存數沒有傳過來。只在Bynd登錄商品，並不會傳送庫存數。請在NEXT ENGINE更新庫存數，並確認商品代碼是否一致、庫存串接是否已開啟。

## 總結與思考

Shopee與NEXT ENGINE透過Bynd，就能把訂單與庫存的管理串接起來。Bynd的費用為初期費用100,000日圓、月費39,800日圓（不含稅）、銷售手續費1%。

值得留意的是，庫存串接不是增加銷售額的機制，而是減少賣出之後的工夫與失誤的機制。試算中，每月30筆時增加的費用約占銷售額的35%，每月300筆時約為5%。即使是同一套機制，在「賣出之前」導入，還是在「賣出之後」才導入，負擔的輕重會有很大的差別。建議先用少量商品確認市場反應，等筆數看得出來時，再把自家的單價與筆數代入試算公式來判斷。

Leap 是一款連招攬客戶都能交給 AI 的跨境電商工具。只要透過對話，就能完成多語言、多幣別跨境電商網站的建置，以及 SEO、電子報等海外招攬客戶的工作。

## 參考資料

- [Shopee支援與NEXT ENGINE串接（2026年11月25日，日文） - Shopee Japan（PR TIMES）](https://prtimes.jp/main/html/rd/p/000000139.000075777.html)
- [NEXT ENGINE的庫存直達東南亞（2026年7月7日，日文） - Sterfield（PR TIMES）](https://prtimes.jp/main/html/rd/p/000000021.000025214.html)
- [與NEXT ENGINE同步庫存的設定方法（日文） - Bynd](https://bynd.ne.jp/docs-nextengine)
- [SLS出貨手冊（日文） - Bynd](https://bynd.ne.jp/docs-ship-sls)
- [EMS出貨手冊（日文） - Bynd](https://bynd.ne.jp/docs-ship-ems)
- [訂單取消與取消申請的處理方法（日文） - Bynd](https://bynd.ne.jp/docs-cancel)
- [Shopee聊天處理手冊（日文） - Bynd](https://bynd.ne.jp/docs-chat)
- [商品登錄與Shopee上架方法（日文） - Bynd](https://bynd.ne.jp/docs-listing)
- [費用（日文） - Bynd](https://bynd.ne.jp/pricing)
- [功能（日文） - Bynd](https://bynd.ne.jp/features)
- [常見問題（日文） - Bynd](https://bynd.ne.jp/faq)
- [Shopee開店與銷售支援（日文） - Sterfield](https://sterfield.co.jp/shopee/)
- [費用（日文） - NEXT ENGINE](https://next-engine.net/price/)
- [支援的電商平台與購物車（日文） - NEXT ENGINE](https://next-engine.net/manageable-systems/)
- [庫存串接的設定與營運：Shopee（日文） - NEXT ENGINE](https://manual.next-engine.net/main/category/stock/stk_settei-unyou/zaiko_shopee/)
- [訂單郵件的匯入設定：通用（日文） - NEXT ENGINE](https://manual.next-engine.net/main/stock/stk_settei-unyou/zaiko_hanyo/4748/)
- [庫存串接用帳號的登錄：通用（日文） - NEXT ENGINE](https://manual.next-engine.net/main/stock/stk_settei-unyou/zaiko_hanyo/4975/)
- [熱門商品與特賣商品經常超賣，該怎麼辦？（日文） - NEXT ENGINE](https://manual.next-engine.net/faq/received-order/3319/)
- [開始跨境電商（日文） - Shopee Japan](https://shopee.jp/start/)
- [關於各項手續費（佣金）（日文） - Shopee Seller Education Hub](https://shopee.jp/edu/article/11750)
- [台灣市場銷售手續費調整與刊登上限變更公告（日文） - Shopee Seller Education Hub](https://shopee.jp/edu/article/28898)
- [流量成長手續費（Traffic Growth Fee）導入說明（日文） - Shopee Seller Education Hub](https://shopee.jp/edu/article/28206)
- [【馬來西亞】基礎設施平台手續費（日文） - Shopee Seller Education Hub](https://shopee.jp/edu/article/25331)
- [【越南】基礎設施平台手續費（日文） - Shopee Seller Education Hub](https://shopee.jp/edu/article/25227)
- [【菲律賓】銷售手續費與平台運費（Platform Shipping Fee）公告（日文） - Shopee Seller Education Hub](https://shopee.jp/edu/article/23665)
- [以Rakuraku Zaiko低成本管理跨境電商庫存（日文） - Rakuraku Zaiko](https://zaiko.greenwich.co.jp/mall/crossborder-ec-ebay-shopee-mercarishops-zenplus-rakurakuzaiko-inventorymanagement-202509)
- [費用（日文） - Rakuraku Zaiko](https://zaiko.greenwich.co.jp/pricing)
- [價格方案（日文） - Leap](https://www.leap.site/ja/pricing/)
- [商品與訂單管理（日文） - Leap](https://www.leap.site/ja/services/product-order-management/)
- [服務條款（日文） - Leap](https://www.leap.site/ja/terms/)
