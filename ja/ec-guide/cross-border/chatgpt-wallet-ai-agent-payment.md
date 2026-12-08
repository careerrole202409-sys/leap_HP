---
layout: ec-guide-post.njk
title: ChatGPTの「Wallet」とは｜AIエージェントが店の決済画面で支払う仕組みと、日本のEC事業者への影響（2026年12月）
description: OpenAIが2026年11月13日に始めた「ChatGPT Wallet」の仕組み・対象者・店側に必要な対応を、OpenAIの公式発表とヘルプで整理。日本で使えるかは公式に書かれている範囲だけを示し、日本から米国に売るEC事業者が確認したい点を解説します。
thumbnail: https://images.unsplash.com/photo-1621761191319-c6fb62004040?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80
date: 2026-12-08
topic: cross-border
locale: ja
tags:
  - ec-guide
  - ChatGPT
  - ChatGPT Wallet
  - AIエージェント
  - 決済
  - 越境EC
author: Leap 編集部
author_image: https://placehold.co/100x100/e2e8f0/94a3b8?text=Leap
author_bio: ECビジネスのエキスパートチーム
---

## 【1分で解説！】ChatGPTの「Wallet」とは

ChatGPT Walletとは、ChatGPTのAIエージェント「dots（ドッツ）」が、利用者に代わって店のウェブサイトで支払いを行えるようにする決済機能です。OpenAIが2026年11月13日に発表し、American Express・Chase・Mastercard・Visaと組んで作られました。

越境ECの事業者が押さえておきたい点は、次の3つです（2026年12月時点）。

1. **仕組み**：利用者がカードを一度登録し、購入のたびに内容を確認して顔認証・指紋認証で承認します。店とエージェントには実際のカード番号ではなく、決済ネットワークが発行するトークン（カード情報の代わりになる番号）が渡ります
2. **対象**：OpenAIのヘルプでは、米国に住む18歳以上で、米国発行の対象カードと米国の請求先住所を持つ利用者が対象です。日本での提供はOpenAIの公式発表・ヘルプに書かれていません
3. **店側の対応**：Wallet専用の決済連携は不要で、既存のチェックアウト（購入手続きの画面）がそのまま使われます。ただし、ボット対策や不正検知がエージェントの購入を止めてしまう場合があり、設定の見直しが勧められています

本記事では、OpenAIの公式情報をもとに、日本から米国など海外に売るEC事業者が今確認したいことを整理します。

## ChatGPTの「Wallet」とは

ChatGPT Walletとは、エージェントがカード情報を持たずに支払える仕組みです。OpenAIは「エージェントが利用者の実際のカード情報にアクセスせずに支払える初のウォレット」と位置づけ、購入のたびにセキュリティチェックを求めると説明しています。

### dotsとは

dotsとは、OpenAIが2026年9月29日に発表した、常時稼働するAIエージェントです。それぞれが自分専用のクラウド上のコンピューターとブラウザーを持ち、利用者に代わってウェブサイトやアプリを操作します。Walletは、このdotsとの会話の中で使う機能で、通常のチャットでは使えません。

### 発表から現在までの流れ

| 日付 | 内容 |
|---|---|
| 2026年11月13日 | OpenAIがChatGPT Walletを発表。まず米国のChatGPT Pro利用者（18歳以上）から、dotsを通じて段階的に提供 |
| 2026年12月2日 | ChatGPTのリリースノートで、米国の対象のPlus・Pro利用者が、dotsを使えるようになればWalletも使えると案内 |

発表時はPro利用者のみでしたが、12月には米国の対象のPlusにも広がりました。

### 以前の「Instant Checkout」との違い

OpenAIは2025年9月、ChatGPT内で購入が完結するInstant Checkoutを始め、2026年3月に店のアプリ経由の取引へ方針を変えました（Digital Commerce 360の報道）。Walletは、取引を店自身のチェックアウトに残す方式です。

## ChatGPT Walletの仕組み

ChatGPT Walletでの購入は、カードの登録、購入内容の確認、生体認証での承認、トークンでの決済という順で進みます。OpenAIの発表とヘルプに書かれている流れは次のとおりです。

1. **カードを一度登録する**：dotsに依頼するか、アプリの設定のWalletからカードを追加します。カード番号は会話ではなく、専用の入力フォームに入れます
2. **dotsが買い物を進める**：dotsが店のサイトで商品を選び、チェックアウトまで進めます
3. **内容を確認する**：利用者が、店・商品・合計金額・使うカード（配送や定期払いの条件を含む）を確認します
4. **生体認証で承認する**：Face IDやTouch IDなどで承認します。承認のたびに、何を許可したかの記録が残ります
5. **トークンで支払う**：決済ネットワークがカード情報の代わりのトークンを発行し、選んだカードに請求されます。店にもエージェントにも、実際のカード情報は渡りません

OpenAIは、カードの特典と、欠陥商品などの対象となる紛争時の保護はそのまま使えると説明しています。価格・配送・返品・カスタマーサービスは店が持ち続けます。

なお、チェックアウトで入力されるのは、選んだカードにひも付いた仮想カード番号で、手元の物理カードの番号と異なる場合があります（ヘルプ）。Walletに登録するカードは、ChatGPTの月額料金の支払い方法や、ギフトカード・プリペイドの残高とは別に管理されます。

### まだできないこと

支出の上限・購入カテゴリ・期間を決めて、エージェントに購入を任せきる仕組みは、OpenAIが「将来の構想」として示している段階です。現時点の購入は、毎回の承認が前提です。

承認後に出る「Ready to check out」は承認が終わった印で、店が注文を受け付けた印ではありません。注文が成立したかは、店の確認メールや購入履歴で確かめるようヘルプに書かれています。

また、ヘルプには、Walletはすべての店でチェックアウトを完了できるとは限らないと書かれています。報道では、Amazonが2026年9月にMetaのAIエージェント「Muse」の購入をブロックした例も挙げられています（Digital Commerce 360）。

## ChatGPT Walletを使える人と、日本での提供

ChatGPT Walletは、米国に住む対象の利用者向けです。日本での提供は、OpenAIの公式発表・ヘルプ・リリースノートに記述がありません。

### 対象の条件

| 項目 | 内容（OpenAIヘルプ・リリースノート、2026年12月時点） |
|---|---|
| プラン | 対象のChatGPT PlusまたはPro。dotsを使える状態であること |
| 年齢・居住地 | 18歳以上で、米国に住んでいること。カードの請求先住所も米国であること |
| カード | 米国で発行されたAmerican Express・Chase・Mastercard・Visaのカード。一部のデビットカードも対象ですが、Chaseのデビットは対象外です。バーチャルカードは開始時点では非対応です |
| Chaseカード | 本会員のみ。家族カード（追加カード会員）は対象外 |
| 端末 | 顔認証・指紋認証に対応した端末 |

日本の利用者や日本発行のカードについて、公式の記載はありません。

## 日本のEC事業者にどう関係するか

日本のEC事業者に関係するのは、米国の買い物客がWalletを使って、日本の事業者の自社ECサイトで買う場合です。Walletの利用者は米国に限られるため、影響を受けるのは、米国向けに販売しているか、これから販売する事業者です。

OpenAIの「Accept payments（決済を受け付ける）」ガイドでは、次のように説明されています。

- 買い物客はWalletまたは保存済みの支払い方法で支払い、承認はChatGPT側で行われ、決済は事業者の既存のチェックアウトで処理されます
- 注文の処理・配送・サポート・不正かどうかの判断は、事業者が行います
- Wallet専用の連携は必要なく、既存のチェックアウトや決済フォームがそのまま使えます
- OpenAIの発表ページには、利用者や事業者への手数料の記載がありません（2026年12月時点）

### 店側が受け取るもの

事業者がWalletの購入で受け取るのは、カード番号ではなく、ネットワークトークンです。OpenAIのガイドでは、トークンと元の口座を結びつけるPAR（Payment Account Reference）を使うことが案内されています。

利用者が同意しているのは1回の取引だけなので、その決済情報を別の購入に使い回さないよう書かれています。定期購入は、チェックアウトが定期課金に対応し、利用者の同意を得ている場合に認められます。

### 返品・返金・問い合わせの窓口

Walletのヘルプでは、困りごとごとに連絡先が分かれています。

| 困りごと | 連絡先 |
|---|---|
| 注文状況・キャンセル・返品・返金 | 店（店の方針が適用されます） |
| 決済の拒否・保留・紛争・身に覚えのない請求 | カードの発行会社 |
| Walletのエラー、承認した内容と違う購入 | OpenAIサポート |


## 店側が確認したい3つの対応

OpenAIは、エージェントの購入が失敗する主な原因を、サイトのセキュリティが誤ってブロックすることと、不正検知が正当な購入を拒否することだと説明しています。発表と一緒に公開された「Commerce Partner Playbook」では、事業者向けに次の対応が挙げられています。

### 1. エージェントのアクセスをブロックしない（Web Bot Auth）

dotsのクラウドブラウザーによるアクセスが、サイトのファイアウォールやボット対策に止められると、購入が完了しません。OpenAIの「Agent Access」のガイドによると、dotsのアクセスには、Web Bot Auth（ボットの身元を署名で確かめる仕組み。HTTP Message Signaturesという標準規格RFC 9421に基づきます）の署名が付きます。

署名付きリクエストには、`Signature`・`Signature-Input`・`Signature-Agent`の3つのヘッダーが付き、`Signature-Agent`には「https://chatgpt.com」が入ります。公開鍵は`chatgpt.com/.well-known/http-message-signatures-directory`で公開されています。

CDN（コンテンツ配信ネットワーク）の設定は、サービスによって異なります。

| サービス | ガイドの案内 |
|---|---|
| Cloudflare | 「dots, OpenAI」を許可する設定、またはボットタグ`chatgpt-agent`のWAFルールで許可する。署名は自動で検証される |
| Akamai・HUMAN | 「ChatGPT Agent」の項目を許可に設定する |
| Vercel | セキュリティルールで止めていなければ、変更は不要 |
| その他 | `Signature-Agent`の値と公開鍵で署名を検証したうえで、許可の例外を設ける |

許可の設定はサイト全体に効くため、ページごとのアクセス制限は別に残すよう案内されています。このガイドによると、商品フィードやプラグインは不要です。

### 2. 不正検知の設定を決済事業者と見直す

ChatGPTのクラウドブラウザーによる操作は、ボット検知に引っかかる場合があります。OpenAIは、利用者の情報（IPの国・言語・タイムゾーンなど）を、HTTPの`Forwarded`ヘッダーで伝える仕組みを順次広げていると説明しています。自社で不正検知を運用している場合は、このヘッダーの観察を始めるよう案内されています。

OpenAIは、不正対策のForter・Riskified・Sardine・Signifydと、決済のAdyen・Checkout.com・Stripeと、正当なエージェントの購入を見分けられるよう協力していると発表しています。

### 3. 商品情報を整える（任意）

ChatGPT上で自社を申請して認証を受け、価格と在庫を含む最新の商品フィードを出すことも、Playbookで勧められています。申請の手順と商品フィードの項目は「[ChatGPTの「Business Hub」とは](/ja/ec-guide/ec-marketing/chatgpt-business-hub-cross-border-ec/)」で解説しています。在庫確認などのためのプラグインやWebMCPツールも選択肢ですが、必須ではありません。

## 日本の事業者が今やっておきたいこと

日本の事業者が今やるべきことは、Walletの導入ではなく、自社サイトがAIエージェントの買い物を誤って拒否していないかの確認です。Walletの利用者は米国に限られるため、慌てて対応する必要はありません。

1. **米国向けに売っているか、売る予定かを決める**：米国向けでなければ、当面の影響は小さいと考えられます
2. **CDN・ファイアウォールと不正検知の設定を、提供元や決済事業者に確認する**：署名付きのエージェントのアクセスや、`Forwarded`ヘッダーの扱いを聞きます
3. **英語の商品ページ・ドル建ての価格・配送と返品のポリシーを整える**：エージェントが商品を探して比較するときに読むのは、自社サイトの情報です
4. **返品・返金の問い合わせ対応を決める**：エージェント経由の注文でも、窓口は店です

## 越境ECツールのLeapでできること

Leapは、集客までAIに任せられる越境ECツールです。越境ECサイトの決済・通貨・販売国まわりの仕様は次のとおりです（2026年11月時点）。エージェント経由の購入への対応は扱いません。

| 項目 | Leapの仕様 |
|---|---|
| 決済手段 | クレジットカード（Visa・Mastercard）。BtoB専用ECでは銀行振込・請求書払いにも対応 |
| 手数料 | 売上の6%（クレジットカード決済手数料を含む） |
| 通貨 | 米ドル・ユーロ・日本円。商品ごとに基軸通貨を選ぶと、前日の為替レートで自動換算して表示 |
| 販売国 | 商品ごとに販売国を設定でき、設定していない国では商品が表示されない |

料金は[料金ページ](https://www.leap.site/ja/pricing/)で確認できます。

## よくある質問

**Q. ChatGPT Walletは日本で使えますか？**

A. OpenAIの公式発表・ヘルプ・リリースノートには、日本での提供の記載がありません。ヘルプでは、米国に住み、米国の請求先住所と米国発行の対象カードを持つ利用者が対象とされています。

**Q. ChatGPT Walletはどのプランで使えますか？**

A. 発表の時点ではPro利用者が対象でした。2026年12月2日のリリースノートでは、米国の対象のPlusとProの利用者が、dotsを使えるようになればWalletも使えると案内されています。

**Q. 店側はWalletに対応するために、新しい決済連携が必要ですか？**

A. 必要ありません。OpenAIのガイドでは、Wallet専用の連携は不要で、既存のチェックアウトや決済フォームがそのまま使えると説明されています。ただし、ボット対策や不正検知がエージェントの購入を止めないよう、設定の確認が勧められています。

**Q. AIが勝手に買い物をすることはありますか？**

A. 現時点では、購入のたびに利用者が内容を確認し、生体認証で承認する仕組みです。上限や期間を決めてエージェントに任せきる機能は、OpenAIが将来の構想として示している段階で、まだ提供されていません。

**Q. 返品や返金は誰に頼めばよいですか？**

A. 店が窓口です。決済の拒否や身に覚えのない請求はカードの発行会社、WalletのエラーはOpenAIサポートに連絡するよう、ヘルプに書かれています。

## まとめと気づき

ChatGPT Walletは、AIが商品を選ぶだけでなく、支払いの手前まで進める時代が始まったことを示す機能です。ただし現時点では、対象は米国の利用者に限られ、日本での提供は公式に示されていません。購入のたびに利用者の承認が入る点も、完全な自動購入とは異なります。

ここから見えてくるのは、エージェントが買い物をしても、支払いを受け取るのは事業者の自社チェックアウトだということです。決済の連携を新しく作るより、エージェントのアクセスを止めない設定、不正検知の見直し、返品・返金の窓口づくりのほうが、実務では先に効いてきます。

Leapは、集客までAIに任せられる越境ECツールです。チャットで話しかけるだけで、多言語・多通貨の越境ECサイトの作成から、SEOやメルマガなどの海外集客まで進められます。

## 参考資料・出典一覧

- [Introducing ChatGPT Wallet - OpenAI](https://openai.com/index/introducing-chatgpt-wallet/)
- [Making purchases with ChatGPT Wallet - OpenAI Help Center](https://help.openai.com/en/articles/20001654-making-purchases-with-chatgpt-wallet)
- [ChatGPT release notes - OpenAI Help Center](https://help.openai.com/en/articles/6825453-chatgpt-release-notes)
- [Introducing dots - OpenAI](https://openai.com/index/introducing-dots/)
- [Accept payments - OpenAI Developers](https://developers.openai.com/commerce/guides/accept-payments.md)
- [Agent Access - OpenAI Developers](https://developers.openai.com/commerce/agent-access.md)
- [Commerce - OpenAI Developers](https://developers.openai.com/commerce)
- [OpenAI launches ChatGPT Wallet for AI purchases through retailer checkouts - Digital Commerce 360](https://www.digitalcommerce360.com/2026/11/16/openai-chatgpt-wallet-for-ai-purchases-through-retailer-checkouts/)
- [OpenAI launches ChatGPT Wallet for agentic payments in the US - The Paypers](https://thepaypers.com/payments/news/openai-launches-chatgpt-wallet-for-agentic-payments-in-the-us)
- [ChatGPT Wallet、米国でスタート エージェント活用で買い物を代行 - Impress Watch](https://www.watch.impress.co.jp/docs/news/2156473.html)
- [料金プラン - Leap](https://www.leap.site/ja/pricing/)
