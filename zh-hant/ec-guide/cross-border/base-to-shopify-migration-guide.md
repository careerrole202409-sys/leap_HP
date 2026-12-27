---
layout: ec-guide-post.njk
title: 從 BASE 轉移到 Shopify｜跨境電商的第一步與資料搬遷步驟
description: 說明從 BASE 轉移到 Shopify 的適當時機、海外銷售不可或缺的 Shopify 功能、以 CSV 搬遷商品與顧客資料的步驟、利用網址轉址維持 SEO 評價，以及多語言與運送設定的注意事項。
thumbnail: https://images.unsplash.com/photo-1557838923-2985c318be48?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80
date: 2026-10-21
topic: cross-border
locale: zh-hant
tags:
  - ec-guide
  - BASE
  - Shopify
  - 搬遷
  - 跨境電商
author: Leap 編輯部
author_image: https://placehold.co/100x100/e2e8f0/94a3b8?text=Leap
author_bio: 海外商務專家團隊
---

## 【一分鐘速覽】轉移不是系統搬家，而是跨境電商布局的起點

搜尋「BASE 轉移 Shopify」的人，多半想知道的不只是系統換平台的步驟，而是從國內銷售邁向海外拓展的具體路徑。本文以跨境電商的路線圖為主軸，說明何時該考慮從 BASE 轉移到 Shopify、海外銷售不可或缺的 Shopify 功能、商品與顧客資料的 CSV 搬遷步驟、利用網址轉址維持搜尋評價，以及搬遷時多語言與運送設定的注意事項。

## 從 BASE 轉移到 Shopify 的適當時機

BASE 自 2026 年 3 月起，將「簡單海外銷售」列為所有商店的標準功能，不需基本月費即可接受海外顧客的訂單（海外售出的訂單，需負擔訂單合計金額（商品價格與日本國內運費）5% 的使用費，以及與所用方案的信用卡付款相同的手續費。2026 年 11 月時點）。也就是說，單純要開始海外銷售的話，繼續使用 BASE 就能應付。

具體該考慮轉移的時機，是已經不只想「試試看海外銷售」，而是開始希望「依各海外市場細緻調整價格顯示、語言與運送體驗」的階段。BASE 的標準功能採取將海外出貨與海外購買者的應對委託給代行業者的設計，雖然容易上手，但要針對當地顧客細緻調整價格顯示與商品頁面的細節，就有其限制。Shopify 平台本身內建多語言與多幣別功能，因此當海外營收達到一定規模、值得投資於各地區最佳化時，就是考慮轉移的實際參考時機。

## 海外銷售不可或缺的 Shopify 功能：Shopify Markets

Shopify 因應跨境電商的核心功能是「Shopify Markets」。根據 Shopify 官方網站，只要選擇目標地區與商品即可建立市場，並能一邊預覽各市場顧客看到的畫面，一邊確認商品與價格的顯示。商店可依地區語言在地化，使用 Shopify Payments 時，顧客也能以本國貨幣付款。每個市場可選擇使用專屬網址或以子資料夾管理，據稱能把對 SEO 的影響降到最低。在關稅與稅制方面，提供各市場的稅務設定功能，也可設定在結帳時收取關稅與進口稅的預估金額（2026 年 11 月時點）。不過，收取的是預估金額，視商品與目的國家而定，建議另行向專業人士確認。

## 商品與顧客資料的 CSV 搬遷步驟

### 商品資料的搬遷

Shopify 官方部落格（2020 年 9 月發布）介紹過名為「BASE 商店資訊搬遷應用程式」的專用應用程式，但該應用程式目前已不在 Shopify App Store 上架（2026 年 11 月時點）。現在要搬遷的話，可以把商品資料整理成符合 Shopify 範例商品 CSV 的格式後手動匯入，或考慮使用搬遷應用程式、委託 Shopify 合作夥伴。以下是專用應用程式的基本流程，供參考：

1. 使用 BASE 端的應用程式功能，把商店資料下載成 CSV 檔案
2. 將該 CSV 檔案維持原本的格式，上傳到「BASE 商店資訊搬遷應用程式」
3. 點擊匯入按鈕，把資料登錄到 Shopify

專用應用程式用同樣的步驟，也能搬遷訂單資訊與商品分類。也可以只單獨搬遷商品資訊，但庫存數量與配送狀態等部分項目無法搬遷。另外，過去的訂單紀錄無法使用 Shopify 的標準 CSV，直接從管理後台匯入。若要搬遷，需使用搬遷應用程式或 API，或委託 Shopify 合作夥伴（2026 年 11 月時點）。

### 顧客資料的搬遷

顧客資料方面，根據 Shopify 官方說明中心，是從 Shopify 管理後台的「Customers（顧客）」選擇「Import」，上傳 CSV 檔案來搬遷。除了姓名、電子郵件、電話號碼與地址之外，電子郵件行銷與簡訊行銷的接收意願、標籤等也可以指定為欄位。電子郵件地址的欄位為必填，但其值本身即使空白也能登錄。另一方面，「Total Spent」與「Total Orders」等購買紀錄的彙總項目，不會以顧客資訊的形式從 CSV 匯入，訂單資訊本身也無法透過這份顧客 CSV 搬遷。而最需要注意的是，顧客的密碼無法從 CSV 搬遷。搬遷後，必須通知既有顧客重新設定密碼。

## 利用網址轉址維持 SEO 評價

BASE 上經營的商店網址，與轉移到 Shopify 後的網址，結構通常不同。一旦過去獲得搜尋引擎評價的頁面網址改變，評價就無法延續，流量可能因此下降。

根據 Shopify 官方說明中心，在 Shopify 管理後台的「內容」開啟「URL redirects」，指定「Redirect from（原網址）」與「Redirect to（轉址目的地網址）」，即可設定 301 轉址。設定的轉址在儲存後立即生效。不過要注意，已經能正常顯示實際頁面的有效網址無法設定轉址，可轉址的僅限於發生錯誤的失效網址；此外，`/products` 與 `/collections` 這類固定路徑也無法轉址。可建立的轉址數量有上限（通常為 10 萬筆），搬遷的商品頁面很多時，也值得考慮使用第三方應用程式。

## 搬遷時多語言與運送設定的注意事項

搬遷時容易被忽略的是多語言與運送設定。BASE「簡單海外銷售」使用的海外出貨機制，不會原封不動地沿用到 Shopify。必須在 Shopify Markets 重新設定市場與在地化商店的網址。此外，運送設定也需要在 Shopify 管理後台，重新設定國內運送與海外運送各自的運送方式與運費。搬遷後、商店公開之前，建議先以海外存取為前提確認畫面顯示，並以測試訂單進行檢查。

對於從國內小規模起步的商店來說，在踏入海外拓展這個新階段時，比起平台搬遷作業本身，搬遷後如何打造多語言與多幣別的環境，更會左右長期成果。也有像連招攬客戶都能交給 AI 的跨境電商工具 Leap 這樣，能把配合語言與目標國家的在地化建議與修正交給 AI 處理的工具。

## 轉移到 Shopify 後也要在海外銷售的做法

從 BASE 轉移到 Shopify 後要在海外銷售，必須自行設定銷售的國家、語言、幣別、關稅與運送，並自行安排海外出貨與客服應對（以下為 2026 年 11 月時點）。這是因為在 BASE 的「簡單海外銷售」中，由代行業者 want.jp 株式會社負責海外出貨、配送諮詢與退貨退款。

1. **銷售的國家**：從「簡單海外銷售」的訂單中，可以確認海外購買者的「國家名稱」與「州、地區名稱」。請從訂單較多的國家開始，加入 Shopify 的市場。由於收件人是 want.jp 株式會社，購買者的聯絡資訊無法搬遷。
2. **語言**：即使新增語言，附上翻譯的也只有支援的佈景主題與結帳頁面。商品等內容，需使用 Translate & Adapt 應用程式或外部翻譯應用程式翻譯。
3. **幣別與付款**：以 Shopify Payments 收取當地貨幣付款時，日本的商店會收取 2% 的貨幣兌換手續費，這筆費用會包含在向購買者顯示的價格中。也要確認銷售地區使用的當地付款方式。
4. **關稅與進口稅**：可在結帳時收取預估金額。要收取時，須為商品登錄 HS Code（國際貿易的商品編號）與原產國，並以 DDP（含關稅條件）的運送標籤出貨。計算了關稅等的訂單，會收取交易手續費（暫時為 0.5%）。
5. **運送**：依國家或地區群組設定運送區域與運費，並以測試訂單確認。
6. **稅務與法規**：確認各國的禁止進口商品。在英國沒有據點、直接向英國消費者銷售時，若應稅價格在 135 英鎊以下，須申報並繳納 VAT（加值稅）。

若希望從建立網站到海外招攬客戶都交給 AI，也可以使用連招攬客戶都能交給 AI 的跨境電商工具 Leap。

## 常見問題（FAQ）

**Q. 從 BASE 轉移到 Shopify，應該預留多長的作業時間？**

A. 會因商品數、顧客數，以及搬遷後要把多語言與多幣別打造到什麼程度而有很大差異。「BASE 商店資訊搬遷應用程式」目前已停止提供（2026 年 11 月時點），因此需要把商品資料整理成 Shopify 的 CSV 格式。除了這項作業，再加上網址轉址設定、重新設定運送，以及在 Shopify Markets 進行在地化，建議確保充足的驗證期間，有計畫地推進。

**Q. 轉移後，BASE 時期的顧客可以直接在 Shopify 登入嗎？**

A. 不行。顧客資料雖可用 CSV 搬遷，但密碼無法搬遷。搬遷後必須通知既有顧客，請他們設定新密碼。

**Q. 如果沒有設定網址轉址，會發生什麼事？**

A. 過去獲得搜尋引擎評價的頁面網址，在搬遷後會變成不存在的頁面（錯誤），該頁面的搜尋評價可能無法延續。特別是搜尋流量較多的商品頁面與部落格文章的網址，建議優先設定轉址。

**Q. 從 BASE 轉移到 Shopify 後，要從海外出貨需要哪些設定？**

A. 要把銷售的國家加入啟用中的市場，並設定包含該國的運送區域與運費。設定方式是在 Shopify 管理後台的「設定」中開啟「運送與配送」（2026 年 11 月時點）。未加入啟用中市場的國家，即使有運送區域與運費，購買者也無法下單。另外，BASE 的「簡單海外銷售」不需要設定海外運送方式，因此搬遷後需要重新設定。

## 總結與思考

「從 BASE 轉移到 Shopify」不只是更換系統的作業，而是把事業階段本身，從以國內銷售為主的營運，切換為依各海外市場細緻打造的營運的決策。以 CSV 搬遷資料與設定網址轉址，是搬遷作業中步驟相對明確的部分，真正重要的，是搬遷後要用 Shopify Markets 把海外顧客的體驗打造到什麼程度。把搬遷視為終點，不如視為跨境電商布局正式開始的起點，這是搬遷成功的關鍵。

想進一步了解的話，也可以參考以跨境電商應對能力為軸，比較 BASE、STORES、Color Me Shop 與 Shopify 四家的文章。

Leap 是一款連招攬客戶都能交給 AI 的跨境電商工具。只要透過對話，就能完成多語言、多幣別跨境電商網站的建置，以及 SEO、電子報等海外招攬客戶的工作。

## 參考資料

- [說明從 BASE 轉移到 Shopify 的方法- Shopify 官方部落格](https://www.shopify.com/jp/blog/migrate-base-to-shopify)
- [Shopify Markets - Shopify 官方網站](https://www.shopify.com/jp/markets)
- [匯入顧客 - Shopify 說明中心](https://help.shopify.com/ja/manual/customers/import-export-customers)
- [管理網址轉址 - Shopify 說明中心](https://help.shopify.com/ja/manual/online-store/menus-and-links/url-redirect)
- [以多語言銷售的需求與注意事項 - Shopify 說明中心](https://help.shopify.com/ja/manual/international/languages/requirements)
- [使用 Translate & Adapt 應用程式新增翻譯 - Shopify 說明中心](https://help.shopify.com/ja/manual/international/languages/translate-adapt-app)
- [以當地貨幣銷售的手續費與費用 - Shopify 說明中心](https://help.shopify.com/ja/manual/international/pricing/fees)
- [關稅與進口稅 - Shopify 說明中心](https://help.shopify.com/ja/manual/international/duties-and-import-taxes)
- [請告訴我「簡單海外銷售」的相關資訊 - 說明 | BASE](https://help.thebase.in/hc/ja/articles/52804478331929)
- [網站主機的搬遷方法：同時說明轉移到 Shopify 的步驟 - Shopify 官方部落格](https://www.shopify.com/jp/blog/migrate)
- [BASE 商店資訊搬遷應用程式 - Shopify App Store](https://apps.shopify.com/base?locale=ja)
- [在結帳時收取海外關稅與進口稅（英文）- Shopify 說明中心](https://help.shopify.com/en/manual/international/duties-and-import-taxes/charging-duties)
- [結帳時收取關稅與進口稅的注意事項（英文）- Shopify 說明中心](https://help.shopify.com/en/manual/international/duties-and-import-taxes/considerations)
- [設定運送區域與運費（英文）- Shopify 說明中心](https://help.shopify.com/en/manual/fulfillment/setup/shipping-rates/setting-up-shipping-rates)
- [測試訂單（英文）- Shopify 說明中心](https://help.shopify.com/en/manual/checkout-settings/test-orders)
- [請告訴我如何確認、出貨「簡單海外銷售」的訂單 - 說明 | BASE](https://help.thebase.in/hc/ja/articles/52804505173657)
- [「BASE」自 3 月 18 日起將「簡單海外銷售」列為標準功能 - 網店負責人論壇（PR TIMES）](https://netshop.impress.co.jp/r/prtimes/items/000000288.000030814)
- [以 Shopify 海外出貨的方法與推薦應用程式 - Shopify 官方部落格](https://www.shopify.com/jp/blog/apps-for-crossborder-ec)
- [跨境電商的開始方式與以 Shopify 開始海外銷售的方法 - Shopify 官方部落格](https://www.shopify.com/jp/blog/how-to-start-ekkyoec)
- [跨境電商銷售的 VAT：出口至歐盟、英國 - 日本貿易振興機構（JETRO）](https://www.jetro.go.jp/world/qa/F-220812.html)
