---
layout: ec-guide-post.njk
title: 自訂網域申請與 SSL 設定教學｜安全上線電商網站的初期設定
description: 從「網域和 SSL 是什麼？」的新手疑問開始，說明 Xserver Domain 與 Muumuu Domain 的選擇方式、從名稱伺服器設定到啟用 SSL 的步驟、SSL 驗證等級的差異，以及混合內容錯誤的處理方法，一分鐘看懂電商網站上線所需的初期設定。
thumbnail: https://images.unsplash.com/photo-1519501025264-65ba15a82390?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80
date: 2026-08-12
topic: store-setup
locale: zh-hant
tags:
  - ec-guide
  - 電商網站建置
  - 網域設定
  - SSL 設定
  - Xserver
author: Leap 編輯部
author_image: https://placehold.co/100x100/e2e8f0/94a3b8?text=Leap
author_bio: 電商業務專家團隊
---

## 【一分鐘速覽】本文重點

開設電商網站時，許多負責人最先卡關的就是「網域」與「SSL」的設定。本文將以新手也能看懂的方式，說明申請自訂網域的意義、Xserver Domain 與 Muumuu Domain 等申請服務的差異、從名稱伺服器設定到啟用 SSL 的具體步驟，以及 SSL 化之後容易出現的「混合內容」錯誤的處理方法。內容也提到 Shopify、BASE、STORES 等主要電商平台在設定上的差異，因此不論使用哪一種服務，都能掌握適合自家的做法。看起來艱深的技術設定，只要依序理解，其實並不複雜。

## 為什麼電商網站需要自訂網域

### 什麼是「網域」與「SSL」

網域就像是網際網路上的地址，指的是「example.co.jp」這類的字串，沒有它，使用者就無法連到自家的電商網站。另一方面，SSL 是將網站與使用者之間傳送的資料加密的機制。對於要處理姓名、地址、信用卡資訊等個人資料的電商網站而言，SSL 不是選項，而是前提條件。事實上，Google 在 2014 年 8 月正式宣布，將採用 SSL 的網站（HTTPS）納入搜尋排名的評估因素，因此從 SEO 的角度來看，自訂網域與 SSL 的設置也是無法迴避的課題。

### 擁有自訂網域的 3 個優點（信任度、SEO、品牌形象）

免費的開店服務提供的共用網域（例如：shopname.service.com）也能開店，但自訂網域有明確的優勢。第 1 個是信任度。含有「.co.jp」或公司名稱的網域，能讓初次造訪的使用者感到安心。第 2 個是 SEO。長期累積內容時，使用自訂網域的評價比較容易累積在自己身上，將來更換服務的自由度也比較高。第 3 個是品牌形象。名片、傳單與廣告上都能標示一致的網域，讓企業給人的印象保持統一。

## 網域申請服務的選擇與比較

### Xserver Domain、Muumuu Domain 與在 Shopify 內申請的差異

申請網域的方式大致分為 2 種。一種是像 Xserver Domain 這樣，透過虛擬主機公司提供的服務申請；另一種是像 Muumuu Domain 這樣，向專門管理網域的公司申請。就實務上的重點而言，很多情況會建議刻意將主機與網域交給不同的公司管理。原因是將來想改用 Shopify 或 BASE 等其他購物車系統時，網域的移轉作業會比較順利。每年的維護費用約為數百日圓到數千日圓，負擔不大，事先採用獨立的管理方式，日後的選擇也會更多。Shopify 與 STORES 等服務也能直接在平台內申請網域，第一次經營電商的人，這種簡便性也值得好好考慮。

### 申請網域時避免失誤的檢查重點

決定網域名稱時，確認以下 3 點會比較放心。第 1 點，盡量取簡短、好記的字串。第 2 點，考量將來的事業擴大，以公司名稱或品牌名稱為主軸，而不是商品名稱。第 3 點，事先針對「.com」「.jp」「.co.jp」等多個候選網域，搜尋有沒有與商標或既有服務重複。尤其是打算做跨境電商的話，同時確認海外的商標註冊狀況，能避免日後的糾紛。

## 從名稱伺服器設定到啟用 SSL 的步驟

### 名稱伺服器設定的基本步驟

申請到網域之後，接下來是名稱伺服器（Name Server）的設定。以在 Muumuu Domain 申請網域、在 Xserver 架設網站的情況為例，步驟如下。

1. 從 Muumuu Domain 的管理畫面，開啟該網域的名稱伺服器設定
2. 輸入 Xserver 指定的名稱伺服器（ns1.xserver.jp～ns5.xserver.jp）
3. 儲存設定並等待生效（可能需要數小時，最長約 24 小時）
4. 在 Xserver 的伺服器面板中新增該網域

這裡的重點是，名稱伺服器尚未生效就繼續進行 SSL 設定，憑證無法正常核發。若出現「免費自訂 SSL 設定失敗」的訊息，幾乎都是因為還在等待生效，隔一段時間再試一次就能解決。

### 啟用 SSL 憑證的步驟

Xserver 的 SSL 憑證採用可免費使用的 Let's Encrypt。只要在伺服器面板的「SSL 設定」中選擇該網域，將設定切換為「ON」，最長約 1 小時就會核發憑證。憑證的有效期限為 90 天，會在到期前 30 天、25 天、20 天自動更新，因此只要設定一次，就不必為更新作業煩惱。不過要注意的是，光是啟用 SSL，並不會自動從「http://」轉址到「https://」。若要做到全站 SSL 化，必須另外設定 301 轉址。

## SSL 驗證等級的差異與選擇方式

### 網域驗證、企業驗證與 EV 驗證的差異

SSL 憑證依驗證等級分為 3 種。網域驗證（DV）只確認網域的所有權，是最簡易的方式，可以免費使用，因此被許多中小型電商網站採用。企業驗證（OV）會審查企業是否真實存在，費用約為每年 5 萬日圓到 10 萬日圓。EV 驗證的審查最為嚴格，連實體文件都會用來確認企業的真實性，因此每年需要 10 萬日圓以上的費用。這種方式多見於大型電商網站與金融相關服務。此外，Chrome 從 77 版起，EV 憑證的顯示已從網址列移到頁面資訊之中（2026 年 11 月時點）。

### 個人事業主與公司的選擇參考

如果年營業額規模還不大，或是以個人事業主身分經營，在大多數情況下網域驗證就已足夠。加密強度本身不會因驗證等級而改變，所以比較務實的做法是先以網域驗證上線，等到想更強烈地展現企業信賴度時，再考慮改用企業驗證或 EV 驗證。當年營業額達到數十億日圓的規模、處理大量付款資訊時，不少企業也會考慮改用企業驗證以上的等級。

## SSL 化後容易發生的問題與處理方法

### 什麼是「混合內容」錯誤

完成 SSL 設定後，常見的錯誤是「混合內容（Mixed Content）」。這是指整個網站雖已切換為 https，但圖片、腳本等部分檔案仍以 http 載入的狀態。瀏覽器不僅會顯示警告，也會讓使用者感到不安。基本的處理流程是：將網站內的連結與媒體網址全部統一為 https，同時修改 CMS 的設定（WordPress 的話是「一般設定」中的網站網址），再設定從非 SSL 頁面轉址到新網址的 301 轉址。

### Shopify、BASE、STORES 的設定差異

與 Xserver 這類自行管理伺服器的類型不同，Shopify、BASE、STORES 等雲端型電商平台，標準做法是只要連接自訂網域，就會自動核發 SSL。Shopify 只要從管理後台的「網域」設定新增自訂網域，最長約 48 小時就會自動啟用 SSL。BASE 使用免費的「自訂網域 App」（2026 年 11 月時點，網域本身需另外申請），STORES 則在付費方案中連接自訂網域，使用者都不需要自行處理憑證的取得與更新。由 GMO Pepabo 營運的 Color Me Shop 也已將全站 SSL 化列為所有店鋪的標準支援，電商負責人不必再處理 SSL 技術管理的趨勢，正在整個業界擴大。不論選擇哪一個平台，只要完成自訂網域的連接，就不必再花太多時間管理 SSL 本身了。

## 網域與 SSL 設定不是「終點」，而是「起點」

到這裡為止，我們說明了從申請網域到設定 SSL 的流程，但這些終究只是讓電商網站安全上線的初期設定。要讓電商事業真正做出成果，接下來還有商品上架、SEO 對策、廣告投放、客戶服務、拓展通路等持續性的營運工作。近年來，透過與 AI 對話來推進這一連串工作的做法也逐漸普及，不只是網域與 SSL 這類技術設定，連後續的商品說明文撰寫、SEO 關鍵字的挑選，都由 AI 來協助電商負責人處理，正逐漸成為可行的選項。完成技術設定之後要如何營運，才是左右電商網站成果的分水嶺。

## 同時銷售到海外時的自訂網域與 SSL

要同時銷售到海外時，比較容易起步的做法是申請 1 個「.com」等 gTLD（不與特定地區綁定的網域），再用子目錄區分國家與語言。Google 提出的網址結構中，排除不建議使用的網址參數後，有以下 3 種（以下為 2026 年 11 月時點）。

| 網址結構 | 範例 | 優點 | 缺點 |
|---|---|---|---|
| 國家別網域（ccTLD） | example.de | 目標國家明確 | 費用高，且只能對應 1 個國家 |
| 子網域 | de.example.com | 導入簡便 | 光看網址有時無法傳達目標國家 |
| 子目錄 | example.com/de/ | 導入與管理簡便 | 難以分割網站 |

子目錄可以沿用現有網域的搜尋評價，而國家別網域則是各自累積評價。準備工作依下列順序進行。

1. **選擇網域**：「.jp」是日本的國家別網域。國家別網域的條件因國而異，「.de」也可以由德國以外的人註冊，但外國組織要註冊「.us」，則必須在美國有正當利益或據點。
2. **確認電商工具是否支援**：Shopify 的國際網域須使用 Basic 以上的方案，也可以使用子目錄。BASE 只能使用子網域，不支援根網域與子目錄。
3. **啟用 SSL**：Shopify 會為新增的所有網域免費核發 SSL 憑證（網域費用另計）。若使用 Let's Encrypt，可以在 1 張憑證中包含多個網域名稱。
4. **設定 hreflang**：在彼此的頁面中標示各語言頁面的對應關係。Shopify 會自動產生。請避免根據語言推測而自動轉址，改為放置連往其他語言的連結。

如果想把多語言網站與海外招攬客戶一併交給 AI，也可以使用連招攬客戶都能交給 AI 的跨境電商工具 Leap。

## 常見問題（FAQ）

**Q. 網域與 SSL 的設定需要自己動手嗎？沒有專業知識也能處理嗎？**

A. Xserver 與 Shopify 等多數服務，只要在管理畫面上操作就能完成設定，因此沒有專業的伺服器知識也能處理。尤其是 Shopify 與 BASE 這類雲端型平台，只要連接自訂網域就會自動核發 SSL，不需要深入了解憑證種類或名稱伺服器的運作原理，也能開始營運。

**Q. 完成 SSL 化後，搜尋排名會馬上上升嗎？**

A. SSL 化本身是 Google 公布的搜尋排名評估因素之一，但光靠它並不會讓排名大幅上升。SSL 終究只是基礎，實際的搜尋排名是結合內容品質、網站結構與關鍵字策略等一併評估的。比較貼近實際的看法，是將它視為避免因未支援 SSL 而被扣分的必要設定。

**Q. 打算做跨境電商的話，選擇網域時有什麼要注意的地方嗎？**

A. 如果將來打算銷售到海外，建議事先確認預定進軍國家的商標註冊狀況。另外，選擇「.com」這類國際上廣為人知的網域，之後要發展海外網站時也比較容易靈活應對。也有不少企業是在進入多語言化與在地化的階段之後，才考慮以子網域或另一個網域來經營。

**Q. 海外電商網站的網域，用「.com」與國家別網域哪個比較好？**

A. 剛開始銷售到多個國家的階段，適合使用 1 個網域就能區分國家與語言的「.com」等 gTLD。國家別網域能清楚傳達目標國家，但只能針對 1 個國家，也有像「.us」這樣設有註冊條件的網域（2026 年 11 月時點）。也可以等決定要重點經營的國家之後，再追加國家別網域。

## 總結與思考

網域與 SSL 的設定，是建置電商網站的第一道關卡，許多負責人常因為覺得「好像很難」而往後拖延。然而實際把步驟拆開來看，其實只是設定好名稱伺服器、開啟 SSL 這些並不複雜的步驟累積而成。這裡不能忽略的是，完成這些設定的時間點並不是電商網站的「完成」，只是「上線的準備就緒」。網域與 SSL 終究只是基礎，在這之上如何呈現商品、如何招攬客戶、如何與顧客溝通，才會決定電商事業的成果。建置電商網站與讓電商事業成長，看似相近卻是完全不同的課題，有了這個體悟，才會左右日後的營運。

Leap 是一款連招攬客戶都能交給 AI 的跨境電商工具。只要透過對話，就能完成多語言、多幣別跨境電商網站的建置，以及 SEO、電子報等海外招攬客戶的工作。

## 參考資料

- [無料獨自SSL設定手冊（免費自訂 SSL 設定手冊） - Xserver](https://www.xserver.ne.jp/manual/man_server_ssl.php)
- [網站的製作方式（伺服器、網域、SSL 篇） - Imagine Pocket](https://imaginepocket.com/create/construction/server/server01/)
- [電商網站 SSL 的重要性與設定方法 - Epsilon](https://www.epsilon.jp/uriagekoujoiinkai/sellfield/ssl.html)
- [關於 WordPress 的 SSL 憑證 - Kinsta](https://kinsta.com/jp/docs/wordpress-hosting/wordpress-domains/wordpress-ssl-certificates/)
- [網域與 SSL 的基礎知識 - myajo](https://myajo.net/tips/2798/)
- [關於網域與 SSL - CommunityServer](https://communityserver.org/contents/4612/)
- [管理多地區、多語言網站 - Google 搜尋中心](https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites?hl=ja)
- [頁面的在地化版本 - Google 搜尋中心](https://developers.google.com/search/docs/specialty/international/localized-versions?hl=ja)
- [用語辭典 - JPRS](https://jprs.jp/glossary/index.php?ID=0084)
- [.de 網域（英文） - DENIC](https://www.denic.de/en/domains/de-domains)
- [FAQs（英文） - About.US](https://about.us/faqs)
- [國際網域 - Shopify 說明中心](https://help.shopify.com/ja/manual/markets/international-domains)
- [市場適用的海外 SEO - Shopify 說明中心](https://help.shopify.com/ja/manual/markets/seo)
- [啟用與 Shopify 商店的安全連線 - Shopify 說明中心](https://help.shopify.com/ja/manual/domains/ssl)
- [常見問題 - Let's Encrypt](https://letsencrypt.org/ja/docs/faq/)
- [自訂網域 - BASE Apps](https://apps.thebase.com/detail/6)
- [【自訂網域 App】如何將 BASE 的商店網址變更為另外取得的網域 - 說明 | BASE](https://help.thebase.in/hc/ja/articles/206341002)
- [功能一覽 - STORES 網路商店](https://stores.fun/ec/functions)
- [EV UI Moving to Page Info（英文） - Chromium](https://chromium.googlesource.com/chromium/src/+/HEAD/docs/security/ev-to-page-info.md)
