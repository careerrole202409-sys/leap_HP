---
layout: ec-guide-post.njk
title: ShopifyがAIエージェントの検索結果に有料枠を追加｜Promoted Placementsの仕組みと店側の準備（2026年12月）
description: ShopifyはAIエージェントが検索する商品カタログに、有料の掲載枠「Promoted Placements」を設けました。開発者への報酬0.3%、加盟店が出す追加分、米国限定の条件、招待制の開発者プレビューという現状を、Shopifyの公式文書で整理し、日本の事業者の準備を解説します。
thumbnail: https://images.unsplash.com/photo-1518770660439-4636190af475?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80
date: 2026-12-08
topic: cross-border
locale: ja
tags:
  - ec-guide
  - 越境EC
  - Shopify
  - AIエージェント
  - Promoted Placements
  - AI
author: Leap 編集部
author_image: https://placehold.co/100x100/e2e8f0/94a3b8?text=Leap
author_bio: ECビジネスのエキスパートチーム
---

## 【1分で解説！】ShopifyのPromoted Placementsとは何か

Promoted Placements（プロモーテッド・プレイスメント）とは、AIエージェント（利用者に代わって商品を探し、買い物を進めるAI）が検索するShopifyの商品カタログ「Global Catalog」の検索結果に、有料の掲載枠を混ぜる仕組みです。Shopifyの開発者向け文書に掲載されており、2026年12月初めに海外のマーケティング系メディアが相次いで報じました。

- **お金の流れ**：AIエージェントを作った開発者が、そのエージェント経由の購入に対して、基本の報酬率0.3%を受け取ります。店側が追加分を負担すると、報酬率が上がります
- **店側の負担**：追加分は、Shopifyの広告サービス「Shop Campaigns」を通じて出します。Shop Campaignsで他のプラットフォームへの配信を有効にすると、Catalog API（Shopifyのカタログを使うAIエージェントなどへの配信）も対象に含まれます
- **対象地域**：追加分は、米国の有効なキャンペーン、かつ米ドル建ての商品だけが対象です。Shop CampaignsのCatalog API配信は、米国のみです
- **現状**：招待制の開発者プレビューです。Shopifyは、料率や仕様が一般提供の前に変わる可能性があると書いています

本記事では、Shopifyの公式文書で確かめられた内容だけを整理し、日本から海外に売る事業者が今できる準備を解説します。情報は2026年12月8日時点のものです。

## Promoted Placementsの仕組み

Promoted Placementsの仕組みとは、開発者がAIエージェントの検索にカタログのIDを付けて呼び出すと、Shopifyが有料の商品を通常の検索結果に混ぜて返し、購入が起きると開発者に報酬が入る流れです。

### Global Catalogとは

Global Catalogとは、Shopifyが開発者向けに公開している、Shopify上の加盟店の商品を横断して検索できる商品カタログです。AIエージェントは、検索（search_catalog）、商品IDからの取得（lookup_catalog）、商品の詳細取得（get_product）の3つの機能で商品を探します。

### 有料枠が混ざるまでの流れ

1. 開発者が、保存したカタログで「Earn commission（報酬を得る）」の設定をオンにします
2. エージェントが検索するときに、そのカタログのIDを付けます
3. Shopifyが、有料の商品（Promoted）と通常の商品（Organic）を混ぜた順位つきの結果を返します。有料の商品には、報酬率を示す情報が付いています
4. 購入者を、Shopifyが返したURLのまま商品ページに案内します。購入が成立すると、開発者に報酬が入ります

有料の商品の情報には、種類が常に「affiliate（紹介報酬）」と記され、通常の商品にはこの情報がありません。

### 誰がいくら受け取るか

| 項目 | 公式文書の内容 |
|---|---|
| 基本の報酬率 | 対象商品の購入額の0.3%（30bps） |
| 加盟店が追加できる分 | Shop Campaignsで追加分を出すと、基本の報酬率に上乗せされます。合計の報酬率が1つの数字で示され、例として1.5%が載っています |
| 追加分が払われる条件 | 購入者がShop（Shopのアプリまたはshop.com）で購入を完了したときだけです |
| 追加分の対象 | 米国の有効なキャンペーンの商品で、米ドル建てのものだけです |
| カートとチェックアウトのAPI | Shopifyのエージェント用のカート・チェックアウトの機能から始めた購入は、基本の報酬率だけです |
| 報酬の対象になる商品 | 購入された注文のうち、Global Catalogで買える対象商品のすべてです。クリックされた商品だけではありません |
| 紐づけの方法 | 最後の直接ではないクリックで、期間は7日間です |
| 支払い | 月に1回、Shopifyのパートナー向けの支払いの仕組みで払われます。購入は、Shopifyが確認する保留期間を経て確定します |
| 対象外の商品 | Shopify以外で売られている商品は、有料枠にならず、報酬も出ません |
| 報酬にならないもの | キャンセル・返品・返金された注文、不正なアクセス、開発者本人や関係者の購入、URLのパラメーターが消えたり変えられたりした購入 |

追加分が出る商品では、Shopifyが返す商品のURLが、店のオンラインストアではなく、Shop（shop.com）のページを指します。開発者は、そのURLを変えずに使うよう求められています。

### 開発者に求められる開示

Shopifyは、開発者に次の3点を求めています。

- 報酬を受け取る可能性があることを、利用者に伝える
- 有料枠を、通常の結果と見分けられるように表示する
- 開示を、フッターやプライバシーポリシーの中に埋もれさせない

Shopifyは、米国のFTC（連邦取引委員会）の規則や、EU・英国の広告に関する規則を挙げつつ、文言や場所は開発者が決めるとしています。

## 店側の費用：Shop Campaignsの仕組み

加盟店が負担する費用とは、Shop Campaigns（Shopifyの成果報酬型の広告サービス）で、注文が成立したときに支払う顧客獲得費用（CAC）です。Promoted Placementsという名前の費用が、店に別に請求されるわけではありません。

Shopifyのヘルプで確かめられる主な条件は次のとおりです。

| 項目 | 内容 |
|---|---|
| 課金のしかた | 成果報酬型です。顧客が広告を見たあとに特典を使う、または注文したときに課金されます。1件ごとの金額は設定した平均より高い・低いことがありますが、平均は設定額に近づきます |
| 予算 | 1日の予算を決めます。使わなかった分は、日曜から土曜までの週の中で繰り越され、週の支払いの上限は1日の予算の7倍です |
| 返金・キャンセル | 注文がキャンセルまたは返金されても、顧客獲得費用は戻りません |
| 紐づけの期間 | クリックから7日以内の注文が対象です。キャンペーンを止めたあとも、最大7日は請求が届くことがあります |
| 他のプラットフォームへの配信 | 任意ですが、選ぶと、掲載されているプラットフォームすべてに出ます。1つずつ外すことはできません |
| 対応する国 | Catalog API、ChatGPT、Microsoft Monetize、Pinterest、Snapchat、Xは、米国のみです。Bing・Google・Metaは、オーストラリア・カナダ・英国・米国です |

注意したいのは、Shop Campaignsの他のプラットフォームへの配信を有効にしている店は、すでにCatalog APIにも出ている可能性があることです。確かめたいときは、Shopify管理画面の「設定」から「請求」を開き、請求書の「料金を表示」で、Shop Campaignsの料金を見ます。

## 日本の事業者にとってどんな意味があるか

結論として、日本の事業者が、今すぐ使える広告の機能ではありません。理由は3つあります。

1. **招待制の開発者プレビューです**：参加できるのは、AIエージェントを作る開発者のうち、待機リストから案内された人です。加盟店が自分で申し込む画面は、確認できた公式文書にはありません
2. **追加分は米国限定です**：店が出す追加分は、米国の有効なキャンペーンで、米ドル建ての商品だけです。Shop Campaignsの他のプラットフォーム配信のうち、Catalog APIも米国のみです
3. **日本の事業者の利用可否は、確認できた文書に書かれていません**：ヘルプには、Shop Campaignsを使える通貨や契約プランが書かれていません。使えるかどうかは、Shopifyの管理画面とヘルプで確かめる必要があります

一方で、有料枠の有無にかかわらず、AIエージェントに商品を見つけてもらう入口は、すでに広がっています。Shopifyは2026年12月1日の発表で、AI経由の注文が前年の6.6倍になったと公表しています（[BFCM 2026の解説記事](/ja/ec-guide/cross-border/shopify-bfcm-2026-results-cross-border-prep/)）。ShopifyのAgentic storefronts（AIの販売チャネルで商品を売る仕組み）は、対象の店では初期設定で有効で、ChatGPT、Google AIモードとGemini、Microsoft Copilot、Metaの画面などが対象です。対象国は、チャネルごとの条件に従うとされています。AIチャネルの全体像は、[Shopify Editions Fall '26の解説記事](/ja/ec-guide/ec-marketing/shopify-editions-fall-2026-ai-agent/)で整理しています。

### 有料枠は順位を買えるのか

Shopifyの文書には、報酬率が高いと検索結果の順位が上がるかどうかは書かれていません。Shopifyは、有料の商品を順位つきの結果に混ぜると説明しているだけです。順位を買えるかは、公式には不明です。

## 試算の例：報酬0.3%と顧客獲得費用の見方

ここでは、公式文書に載っている条件を使い、仮の数字で考えます。実際の金額ではなく、仕組みを理解するための例です。

### 開発者が受け取る報酬

注文額が200ドルの購入が、AIエージェント経由で成立したとします。

| ケース | 報酬率 | 開発者の報酬 |
|---|---|---|
| 基本の報酬率だけ | 0.3% | 0.60ドル |
| 店が追加分を出し、Shopで購入された（公式文書の例の合計） | 1.5% | 3.00ドル |

報酬率の差は1.2ポイントで、金額にすると2.40ドルの差です。追加分を出す店は、この差を生み出すために、Shop Campaignsの設定で費用を負担します。

### 店の顧客獲得費用と返金

店が、平均の顧客獲得費用を20ドルに設定したとします。クリックから7日以内の注文が10件あり、1件が返金されたとします。

- 10件の注文に対する費用は、平均で約200ドルです（1件ごとの金額は上下します）
- 返金された1件の費用は、戻りません
- 実際に売上が残った注文は9件なので、1件あたりの費用は、約22.2ドルです（200ドル ÷ 9件）

返品や返金が多い商品ほど、設定した顧客獲得費用より実質の負担が重くなります。なお、この計算に開発者への報酬0.3%は含まれません。Shopifyの文書には、基本の0.3%を店が払うという記述がないためです。

## 店側の準備

有料枠が使えない店でも、AIエージェントに見つけてもらうための準備は同じです。次の5点を整えます。

1. **商品情報を、買う人の言葉で具体的に書く**：商品名、素材、サイズ、用途、配送できる国、返品の条件を、進出国の言葉で書きます。AIエージェントは、バナーではなく、商品情報の文字を読んで比較します
2. **ストアのポリシーを整える**：Agentic storefrontsのヘルプでは、「利用規約」「プライバシーポリシー」「返品と返金のポリシー」の設定が条件に挙がっています
3. **返品・返金の状況を把握する**：Shop Campaignsの広告の表示範囲は、配送の速さ、追跡、配達日数、返金、キャンセル、レビュー評価などをもとにした店の評価で、「Critical」だと狭くなるとヘルプに書かれています。対象になる店は、この数字を定期的に見ます
4. **流入元を記録する**：Global Catalog経由のURLには、`utm_source=shopify`と`utm_medium=catalog`が付くとShopifyの文書に書かれています。アクセス解析で、この流入があるかを確かめ、有料の経路と自然な経路は分けて記録します。ただし、shop.comで購入された分は、自社ストアの解析には現れません
5. **AIエージェント向けの有料施策は、小さく試す**：使えるようになったときは、商品を絞り、返品・返金を含めた実質の費用で測ります

## Leapでできること

Leapは、集客までAIに任せられる越境ECツールです。言語と進出国を選ぶとAIがローカライズを提案し、そのまま修正できます。多言語のブログ記事（SEO/AIO）も、チャットで作成できます。アクセス解析では国ごとのアクセス数を見られるので、どの国から訪問があるかの確認にも使えます。

![Leapのアクセス解析の画面](https://res.cloudinary.com/duh6rnjba/image/upload/v1780396709/424a013d-81c9-412d-86ea-5dd63bb63738.png)

## よくある質問

**Q. Shopify Promoted Placementsとは何ですか？**

A. AIエージェントが検索するShopifyの商品カタログ（Global Catalog）に、有料の掲載枠を混ぜる仕組みです。AIエージェントを作った開発者が、購入に対して基本0.3%の報酬を受け取り、店が追加分を負担すると報酬率が上がります。2026年12月8日時点では、招待制の開発者プレビューです。

**Q. 日本の事業者も、自分の商品を有料枠に出せますか？**

A. 確認できた公式文書では、出せるとは言えません。店が追加分を出す手段はShop Campaignsで、Catalog APIの配信は米国のみ、追加分の対象は米国の有効なキャンペーンで米ドル建ての商品だけです。日本の事業者が利用できるかは、公式文書に書かれていません。

**Q. 店に、Promoted Placementsの利用料はかかりますか？**

A. Promoted Placementsという名前の利用料は、確認できた公式文書にありません。店の費用は、Shop Campaignsで注文が成立したときに払う顧客獲得費用です。基本の0.3%を店が払うという記述も、Shopifyの文書にはありません。

**Q. 報酬率を上げると、検索結果の順位は上がりますか？**

A. Shopifyの文書には、順位が上がるとは書かれていません。有料の商品を順位つきの結果に混ぜるとだけ説明されています。順位への影響は、公式には明らかになっていません。

**Q. 有料枠が使えなくても、AIエージェントに商品を見つけてもらえますか？**

A. 見つけてもらえる可能性はあります。Shopifyの対象の店では、Agentic storefrontsが初期設定で有効で、ChatGPTやGoogleのAIモードなどに商品が表示されます。ただし、Shopifyは、掲載や順位を保証していません。

## まとめと気づき

Promoted Placementsは、AIエージェントの商品検索が、無料の入口から、有料の枠を含む場所に変わり始めたことを示す発表です。ただし、現状は、招待制の開発者プレビューで、店が追加分を出す手段も、米国限定のShop Campaignsに限られます。日本の事業者にとっては、今すぐ予算を組む話ではなく、動きを知っておく段階です。

注目したいのは、追加分が払われる条件が、Shopでの購入完了であることです。有料枠の経路では、購入が自社ストアではなくshop.comで完了するため、顧客との関係の持ち方を考える必要があります。この点について、Shopifyの文書は、顧客データの扱いに触れていません。使えるようになったときに確かめるべき点です。

今できることは、有料枠があってもなくても同じです。商品情報を進出国の言葉で具体的に整え、ポリシーを設定し、返品・返金の状況を把握し、流入元を記録することです。

Leapは、集客までAIに任せられる越境ECツールです。チャットで話しかけるだけで、多言語・多通貨の越境ECサイトの作成から、SEOやメルマガなどの海外集客まで進められます。

## 参考資料・出典一覧

- [Earn with promoted placements - Shopify Developer Docs](https://shopify.dev/docs/agents/catalog/promoted-placement)
- [Promoted Placements beta now includes Shop Campaigns（2026年10月27日） - Shopify developer changelog](https://shopify.dev/changelog/posts/promoted-placements-beta-now-includes-shop-campaigns)
- [About Catalogs - Shopify Developer Docs](https://shopify.dev/docs/agents/catalog)
- [Global Catalog MCP - Shopify Developer Docs](https://shopify.dev/docs/agents/catalog/global-catalog)
- [Understanding Shop Campaigns - Shopify Help Center](https://help.shopify.com/en/manual/online-sales-channels/shop/shop-campaigns/understanding-campaigns)
- [Shop Campaigns payment - Shopify Help Center](https://help.shopify.com/en/manual/online-sales-channels/shop/shop-campaigns/payment)
- [Shop Campaigns Merchant Terms - Shopify](https://www.shopify.com/legal/shop-campaigns-merchant-terms)
- [Agentic storefronts - Shopify Help Center](https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts)
- [Shopify Adds Paid Placements to the Catalog AI Agents Search（2026年12月5日） - The Keyword](https://www.thekeyword.co/news/shopify-catalog-promoted-placements)
- [Shopify will pay AI shopping agents commission on promoted products - Relevant Audience](https://www.relevantaudience.com/ecommerce-marketing/shopify-promoted-placements-ai-agent-commission/)
- [Shopify Now Lets Stores Pay The Company Behind Your AI Shopping Agent - No Hacks](https://nohacks.co/blog/shopify-promoted-placements-pay-ai-shopping-agents)
