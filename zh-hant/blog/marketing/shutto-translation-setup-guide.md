---
layout: blog-post.njk
title: Shutto Translation 導入方法圖解！從設置 JavaScript 標籤到上線的完整步驟
description: 詳解最快 3 分鐘即可讓網站多語言化的「Shutto Translation」導入步驟。從帳號註冊、設置 JavaScript 標籤，到 WordPress、Shopify 等各種環境的設置方式、翻譯排除設定與上線前的確認重點，為工程師與網站負責人完整整理所需資訊。
thumbnail: https://images.unsplash.com/photo-1461749280684-dccba630e2f6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80
date: 2026-06-11
topic: marketing
locale: zh-hant
tags:
  - blog
  - 多語言化
  - Shutto Translation
  - 網站建置
  - 在地化
author: Leap 編輯部
author_image: https://placehold.co/100x100/e2e8f0/94a3b8?text=Leap
author_bio: 海外商務專家團隊
---

## 【一分鐘速覽】Shutto Translation 導入全貌與本文使用方式
想讓網站支援多語言，但從零開始製作翻譯頁面又太耗成本與時間——「Shutto Translation」正是受到這類負責人青睞的工具。這是由 e-365 株式會社（前身為 e-Agency）提供的 SaaS 型多語言化工具，只要在 head 標籤中加入一行 JavaScript，最快 3 分鐘就能讓整個網站支援多語言。
本文是為工程師與網站負責人實際進行導入作業時所需資訊整理而成的實作指南，依序說明以下 5 點：1. 從帳號註冊、在管理後台登錄 URL 到設置導入標籤的基本 3 步驟；2. 靜態網站、WordPress、Shopify、ColorMe Shop、futureshop 等各種環境的設置方式；3. 透過 Google 標籤管理工具（GTM）設置的方法與注意事項；4. 為保護個人資料與機密資訊的翻譯排除設定；5. 正式上線前的運作確認重點。
無論您正在考慮「導入 Shutto Translation」，或是已經簽約卻卡在標籤設置，只要照著步驟操作就能順利上線，歡迎閱讀到最後。

## 什麼是 Shutto Translation——導入前應掌握的基礎知識
Shutto Translation 是一款只要在網站 HTML 的 head 標籤中插入一行 JavaScript 標籤（導入標籤），就能以 AI 自動翻譯讓整個網站多語言化的工具。支援 100 種以上的語言，包括英文、中文（簡體字、繁體字）、韓文、泰文、越南文、印尼文等，幾乎涵蓋了面向東南亞、東亞與美國所需的語言。
其運作重點在於「標籤方式」。只需對既有網站的原始碼做最小幅度的修改即可運作，因此不論 CMS 種類，也不論是靜態還是動態網站，都能廣泛適用。部落格、電商網站、企業官網、會員網站、表單等，凡是輸出 HTML 的頁面，全都能成為翻譯對象。
除了自動翻譯，它還具備在管理後台自行編輯譯文的功能、防止專有名詞誤譯的字典登錄功能，以及語言切換列的設計自訂功能等。此外，只要使用海外搜尋引擎對應功能，還能自動產生靜態頁面，讓翻譯後的頁面被海外的 Google 等搜尋引擎收錄。
費用採 2026 年 3 月調整後的方案架構，入門方案為每月 8,800 日圓（含稅，100 頁、每月 50 萬字）起。無需初期費用，並提供 30 天免費試用。

### 導入實績之一：株式會社 NTT DATA Intramart
提供企業 IT 平台的 NTT DATA Intramart，以 Shutto Translation 完成了超過 100 萬字的大規模頁面多語言化，將過去的翻譯成本降到約十分之一。該公司決定導入的理由包括「翻譯精準度高」、「直覺的管理後台」、「即使 IT 素養不高的負責人也能自行翻譯的操作性」，以及「高 CP 值」，被評價為大型網站多語言化的務實解方。

## 導入的基本 3 步驟——從帳號註冊到設置標籤、上線
Shutto Translation 的導入流程大致可整理為 3 個步驟。依下列順序進行，就能避免多餘的重做。

### STEP 1：註冊帳號並在管理後台登錄 URL
首先，從 Shutto Translation 官方網站（https://www.submit.ne.jp/shutto-translation）申請免費試用。輸入電子郵件地址與基本資料建立帳號後，即可進入管理後台。
登入管理後台後，登錄想要翻譯的頁面 URL。URL 也可透過 CSV 批次登錄，因此即使像電商網站有大量商品頁面，也能有效率地完成設定。登錄 URL 後，系統會自動讀取頁面並擷取翻譯對象的文字。在這個階段，也要一併設定翻譯語言，以及是否啟用自動翻譯公開。

### STEP 2：取得導入標籤（JavaScript 標籤）並設置於 head 標籤
從管理後台的「網站設定」選單複製「導入標籤」。這個標籤是各帳號專屬的程式碼，格式如下。
`<script src="https://xxxxxxxx.shutto-translation.com/st.js"></script>`
請將此標籤插入網站所有頁面的 head 標籤內。設置時請留意以下幾點。

- 標籤要設置在 title 標籤與 canonical 標籤之後（下方）
- 即使擁有多個帳號，一個網站使用的導入標籤也務必只有一個（重複設置多個標籤會造成無法預期的故障）
- 若無法設置在 head 標籤內，請設置在 body 標籤開頭的正下方（上方）
- 若網站依裝置而有不同的 URL 或原始碼（例如電腦版與手機版的 HTML 分開），請在所有裝置的原始碼中都設置

若您本身不負責管理網站，請將上述程式碼與注意事項轉達給製作公司或開發廠商，委託他們處理。

### STEP 3：公開翻譯內容並確認語言切換列
若「自動翻譯公開」設為「停用」，就需要在管理後台進行公開操作。在管理後台的頁面列表中選取目標頁面，點擊「公開翻譯」即可批次公開。
公開後，請確認語言切換列的設定。若目前是「不顯示」，請勾選「顯示語言切換列」，並設定顯示位置與顯示語言。另外，也別忘了確認「初次顯示語言」的設定。這項設定可控制網站訪客第一次造訪時，頁面以哪種語言顯示。
最後實際瀏覽網站，確認語言切換列正確顯示、翻譯後的畫面沒有問題，就算完成上線。

## 各種環境的設置步驟——WordPress、Shopify、ColorMe Shop、futureshop
依您使用的 CMS 或電商平台不同，導入標籤的設置方式也有所不同。以下確認各代表性環境的設置步驟。

### 靜態網站、HTML 網站的情況
在能直接編輯 HTML 的環境中，請在所有頁面的 `<head>` 標籤內加入導入標籤。若有共用的標頭檔案，只要編輯該檔案一處，就能套用到所有頁面。

### WordPress 網站的情況
在 WordPress 中，標準做法是編輯佈景主題的 header.php 檔案，在 `</head>` 標籤正前方插入導入標籤。直接編輯佈景主題時，有佈景主題更新後設定消失的風險，因此建議使用子佈景主題。若使用「Insert Headers and Footers」等外掛，不需編輯程式碼就能在 head 標籤中加入腳本。

### ColorMe Shop 的情況
ColorMe Shop 自 2026 年 2 月起，只要從應用程式商店新增 Shutto Translation 應用程式即可導入。在應用程式商店搜尋「shutto翻訳」並新增應用程式後，就會進入 Shutto Translation 的帳號註冊。不再需要直接設置 HTML，能更輕鬆地開始多語言化。30 天免費試用結束後，若要正式簽約，請從 Shutto Translation 管理後台辦理手續。
也可以沿用傳統方式，在 ColorMe Shop 的管理後台直接編輯 HTML 來設置。這種情況下，請從管理後台的「設計」→「範本編輯」開啟共用 HTML，在 `<head>` 標籤內插入導入標籤。

### futureshop 的情況
futureshop 與 Shutto Translation 締結了官方合作關係，透過專用申請表單提出申請後，3 個工作天內就會核發免費試用帳號。請在 futureshop 的管理後台編輯 HTML 範本，在 head 標籤內插入導入標籤。使用「Commerce Creator」時與一般的 futureshop 設置位置不同，建議參考官方手冊頁面（https://www.submit.ne.jp/shutto-translation/hc/manual/futureshop）。

### Shopify 的情況
在 Shopify 中，請從佈景主題編輯器開啟 theme.liquid 檔案，在 `</head>` 標籤正前方加入導入標籤。就 Shopify 的佈景主題結構而言，theme.liquid 是所有頁面的共用範本，因此只要編輯一處即可套用到整個網站。

## 透過 Google 標籤管理工具（GTM）設置與注意事項
也可以使用 Google 標籤管理工具來管理 Shutto Translation 的導入標籤。若您已在使用 GTM，不必直接編輯 HTML 就能管理標籤，優點是不需投入開發資源，負責人即可自行設定與變更。
使用 GTM 的設置步驟如下。

1. 進入 GTM 的容器，選擇「標籤」→「新增」
2. 標籤類型選擇「自訂 HTML」，貼上 Shutto Translation 導入標籤的程式碼
3. 將觸發條件設為「All Pages（所有頁面）」
4. 儲存標籤，在預覽模式中確認運作後再發布

不過，透過 GTM 設置有一項重要的注意事項。部分使用者所用的 Adblock（廣告攔截器）會連 GTM 本身一起封鎖。若只透過 GTM 設置標籤，在啟用 Adblock 的使用者環境中，Shutto Translation 將無法運作。若想將 Adblock 的影響降到最低，建議同時採用 GTM 與直接在 head 標籤設置，或優先採用直接設置。
此外，若 GTM 的觸發條件設定有誤，可能出現標籤只在特定頁面觸發的情況。若希望套用到所有頁面，務必確認觸發條件是否為「All Pages」。官方手冊（https://www.submit.ne.jp/shutto-translation/hc/manual/googletagmanager）也有詳細的設定說明。

## 翻譯排除設定——為保護個人資料與機密資訊務必完成的設定
導入 Shutto Translation 時，有一項容易被忽略、但重要性很高的設定，那就是「翻譯排除設定」。網站上處理的資訊中，有些並不適合經過翻譯工具。
需要設定翻譯排除的代表性位置如下。

- 顯示姓名、地址、電話號碼、電子郵件地址等個人資料的頁面或部分
- 會員註冊表單、訂購表單等供使用者輸入個人資料的表單
- 合約書、報價單、請款單等機密性高的商務文件
- 商品型號、價格、庫存數量等因語言轉換而容易產生誤譯風險的數值資訊

排除設定的方式有 2 種。第 1 種是在想排除的位置的 HTML 加上專用屬性。只要在想排除的 HTML 元素加上 translate="no" 屬性或 Shutto Translation 的專用類別名稱，該元素內的文字就不會被翻譯。第 2 種是從管理後台變更翻譯對象頁面的設定，將特定頁面本身從翻譯對象中排除。
Shutto Translation 的官方手冊也明確寫道，對於包含個人資料的部分，「建議設定翻譯排除，或將其從翻譯對象頁面中移除」。從 GDPR 與各國個人資料保護法的角度來看，工程師與網站負責人也請務必確實檢查。
詳細設定方法請參閱官方手冊頁面（https://www.submit.ne.jp/shutto-translation/hc/manual/exclusion_setting）。

## 正式上線前的運作確認檢查清單
完成標籤設置與翻譯設定後，正式上線前請務必確認以下項目。若省略這項檢查就上線，使用者可能會在翻譯後的頁面看到錯誤的資訊。

### 顯示確認
- 語言切換列是否在所有頁面都正確顯示
- 能否正常切換到目標的所有語言（英文、中文、韓文等）
- 在電腦、平板、手機各種裝置上，翻譯後的顯示是否有跑版（請善用裝置預覽功能）

### 翻譯品質確認
- 是否有自動翻譯結果嚴重錯誤的文字（尤其是商品說明、CTA 按鈕、導覽列）
- 公司名稱、商品名稱、地名等專有名詞是否正確顯示（確認字典登錄是否生效）
- 是否有因翻譯而版面跑掉的頁面（可用內容編輯功能調整 CSS）

### 排除設定確認
- 個人資料表單是否已從翻譯對象中排除
- 已設定翻譯排除的位置是否確實沒有被翻譯

### 功能確認
- 自動翻譯公開設定的狀態（啟用或停用）是否如預期
- 初次顯示語言的設定是否為預期的語言
- 若透過 Google 標籤管理工具設置，所有頁面是否都有觸發標籤（在 GTM 的預覽模式中確認）

若透過檢查清單發現問題，請使用管理後台的自行翻譯功能修正文字後重新公開。功能的詳細說明可從官方手冊首頁（https://www.submit.ne.jp/shutto-translation/hc/manual）依類別查閱。

## 常見問題（FAQ）

**Q. 我不確定能否設置在 head 標籤內。設置在 body 標籤內也能運作嗎？**

A. 建議設置在 head 標籤內，但若因故無法設置在 head 標籤內，設置在 body 標籤開頭的正下方（最上方）也能運作。條件是標籤必須在頁面載入時被讀取，因此請避免設置在 body 標籤的末尾。另外，若設置在 head 標籤內，必須放在 title 標籤與 canonical 標籤之後。

**Q. 在 WordPress 設置後，更新佈景主題時標籤消失了。該怎麼辦？**

A. 若直接編輯了 WordPress 的佈景主題，佈景主題更新時可能會被覆寫而使設定消失。為避免這種情況，請建立子佈景主題並將標籤設置在子佈景主題中，或是使用「Insert Headers and Footers」等外掛。透過外掛設置的話，就不會受到佈景主題更新的影響。以 Google 標籤管理工具集中管理也是可行的做法，但請在考量 Adblock 影響後再選擇。

**Q. 我的電商網站有數千頁商品頁面。需要把所有頁面都登錄到管理後台嗎？**

A. Shutto Translation 具備「自動頁面登錄功能」。在網站上設置導入標籤的狀態下開啟自動頁面登錄，網站訪客造訪過的頁面就會自動登錄到管理後台。此外也提供 CSV 批次登錄功能，只要備妥 CSV 格式的商品頁面 URL 清單，就能一次全部登錄。即使是數千頁的電商網站，也不必手動逐頁登錄。

## 總結與思考——導入 Shutto Translation，穩穩開啟通往海外的大門
導入 Shutto Translation 從設置一行 JavaScript 標籤開始。掌握帳號註冊、URL 登錄、設置標籤、公開這 3 個步驟的基本流程，依使用環境選擇設置方式，並完成翻譯排除設定與上線前確認，就能以最快速度將既有網站變成支援多語言的網站。
像 NTT DATA Intramart 這樣，有案例能以十分之一的成本完成 100 萬字規模的多語言化；另一方面，也有像群馬縣綠市公所這樣，地方政府的觀光網站將翻譯作業自動化，大幅減輕工作量的案例。多語言化的好處不分行業與規模。
然而，光是把網站送到全球客戶面前還不夠，送達之後是否成為「值得信賴」的內容，會成為下一階段浮現的課題。即使頁面已翻譯，若不符合當地使用者的關注點與價值觀，也無法帶來詢問或購買。
連招攬客戶都能交給 AI 的跨境電商工具 Leap，除了活用 Shutto Translation 這類翻譯工具之外，只要選擇語言與進軍國家，AI 就會提出在地化建議，並能直接進行修正。若您對「不只是翻譯，而是針對當地重新打造」這種做法有興趣，也請一併納入考慮。

## 參考資料
- [shutto 翻譯 公開方法手冊（STEP3）](https://www.submit.ne.jp/shutto-translation/hc/manual/publishing)
- [shutto 翻譯 使用手冊列表](https://www.submit.ne.jp/shutto-translation/hc/manual)
- [網站多語言化服務「shutto 翻譯」完整解說（bizly）](https://bizly.jp/shuttohonyaku-explanation/)
- [簡單！網站翻譯工具「shutto 翻譯」（CMS Technodoor）](https://techno-door.net/function/shutto-translation/)
- [shutto 翻譯 合作服務資訊（futureshop）](https://www.future-shop.jp/tieup/problem/sales/shuttotranslation/)
- [最快 3 分鐘讓商店多語言化！「shutto 翻譯」登陸應用程式商店（ColorMe Shop）](https://shop-pro.jp/news/20260216-shutto-translation/)
- [IT trend：shutto 翻譯 產品資訊](https://it-trend.jp/ai_translation_tool/13717)

Leap 是一款連招攬客戶都能交給 AI 的跨境電商工具。只要透過對話，就能完成多語言、多幣別跨境電商網站的建置，以及 SEO、電子報等海外招攬客戶的工作。
