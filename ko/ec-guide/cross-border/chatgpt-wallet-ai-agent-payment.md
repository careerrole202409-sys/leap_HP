---
layout: ec-guide-post.njk
title: "ChatGPT 「Wallet」이란｜AI 에이전트가 매장 결제 화면에서 대신 결제하는 방식과 일본 EC 사업자에게 미치는 영향(2026년 12월)"
description: "OpenAI가 2026년 11월 13일 시작한 ChatGPT Wallet의 구조·대상자·판매자에게 필요한 대응을 OpenAI 공식 발표와 도움말로 정리했습니다. 일본에서 쓸 수 있는지는 공식 문서에 적힌 범위만 밝히고, 일본에서 미국으로 판매하는 EC 사업자가 확인할 점을 설명합니다."
thumbnail: https://images.unsplash.com/photo-1621761191319-c6fb62004040?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80
date: 2026-12-08
topic: cross-border
locale: ko
tags:
  - ec-guide
  - ChatGPT
  - ChatGPT Wallet
  - AI 에이전트
  - 결제
  - 크로스보더 이커머스
author: Leap 편집부
author_image: https://placehold.co/100x100/e2e8f0/94a3b8?text=Leap
author_bio: 이커머스 전문가 팀
---

## 【1분 요약】ChatGPT 「Wallet」이란

ChatGPT Wallet은 ChatGPT의 AI 에이전트 「dots(닷츠)」가 이용자를 대신해 매장 웹사이트에서 결제할 수 있게 해 주는 결제 기능입니다. OpenAI가 2026년 11월 13일에 발표했으며, American Express·Chase·Mastercard·Visa와 함께 만들었습니다.

크로스보더 이커머스 사업자가 알아 두어야 할 점은 다음 세 가지입니다(2026년 12월 기준).

1. **구조**: 이용자가 카드를 한 번 등록하고, 구매할 때마다 내용을 확인한 뒤 얼굴 인식·지문 인식으로 승인합니다. 매장과 에이전트에게는 실제 카드 번호가 아니라 결제 네트워크가 발급하는 토큰(카드 정보를 대신하는 번호)이 전달됩니다
2. **대상**: OpenAI 도움말에 따르면 미국에 거주하는 만 18세 이상이며, 미국에서 발급된 대상 카드와 미국 청구지 주소를 가진 이용자가 대상입니다. 일본에서의 제공은 OpenAI의 공식 발표와 도움말에 적혀 있지 않습니다
3. **판매자 쪽 대응**: Wallet 전용 결제 연동은 필요 없으며, 기존 체크아웃(구매 절차 화면)이 그대로 쓰입니다. 다만 봇 차단이나 부정 거래 탐지가 에이전트의 구매를 막는 경우가 있어, 설정을 점검할 것을 권장하고 있습니다

이 글에서는 OpenAI의 공식 정보를 바탕으로, 일본에서 미국 등 해외로 판매하는 EC 사업자가 지금 확인해 두어야 할 점을 정리합니다.

## ChatGPT 「Wallet」이란

ChatGPT Wallet은 에이전트가 카드 정보를 가지지 않고도 결제할 수 있게 하는 구조입니다. OpenAI는 이를 「에이전트가 이용자의 실제 카드 정보에 접근하지 않고 결제할 수 있는 최초의 지갑」으로 소개하며, 구매할 때마다 보안 확인을 요구한다고 설명합니다.

### dots란

dots는 OpenAI가 2026년 9월 29일에 발표한, 상시 가동되는 AI 에이전트입니다. 각각 자신만의 클라우드 컴퓨터와 브라우저를 가지고, 이용자를 대신해 웹사이트와 앱을 조작합니다. Wallet은 이 dots와의 대화 안에서 쓰는 기능이며, 일반 채팅에서는 사용할 수 없습니다.

### 발표부터 현재까지의 흐름

| 날짜 | 내용 |
|---|---|
| 2026년 11월 13일 | OpenAI가 ChatGPT Wallet을 발표. 우선 미국의 ChatGPT Pro 이용자(만 18세 이상)부터 dots를 통해 단계적으로 제공 |
| 2026년 12월 2일 | ChatGPT 릴리스 노트에서 미국의 대상 Plus·Pro 이용자가 dots를 쓸 수 있게 되면 Wallet도 쓸 수 있다고 안내 |

발표 당시에는 Pro 이용자만 해당했으나, 12월에는 미국의 대상 Plus 이용자로 확대되었습니다.

### 이전의 「Instant Checkout」과의 차이

OpenAI는 2025년 9월 ChatGPT 안에서 구매가 완료되는 Instant Checkout을 시작했고, 2026년 3월에 매장 앱을 통한 거래로 방침을 바꾸었습니다(Digital Commerce 360 보도). Wallet은 거래를 매장 자체의 체크아웃에 남겨 두는 방식입니다.

## ChatGPT Wallet의 구조

ChatGPT Wallet으로 하는 구매는 카드 등록, 구매 내용 확인, 생체 인증 승인, 토큰 결제의 순서로 진행됩니다. OpenAI의 발표와 도움말에 적힌 흐름은 다음과 같습니다.

1. **카드를 한 번 등록합니다**: dots에 요청하거나 앱 설정의 Wallet에서 카드를 추가합니다. 카드 번호는 대화창이 아니라 전용 입력 양식에 입력합니다
2. **dots가 쇼핑을 진행합니다**: dots가 매장 사이트에서 상품을 고르고 체크아웃까지 진행합니다
3. **내용을 확인합니다**: 이용자가 매장·상품·합계 금액·사용할 카드(배송 및 정기 결제 조건 포함)를 확인합니다
4. **생체 인증으로 승인합니다**: Face ID나 Touch ID 등으로 승인합니다. 승인할 때마다 무엇을 허가했는지 기록이 남습니다
5. **토큰으로 결제합니다**: 결제 네트워크가 카드 정보를 대신하는 토큰을 발급하고, 선택한 카드로 청구됩니다. 매장에도 에이전트에도 실제 카드 정보는 전달되지 않습니다

OpenAI는 카드 혜택과, 결함 상품 등 대상이 되는 분쟁 시의 보호는 그대로 적용된다고 설명합니다. 가격·배송·반품·고객 서비스는 계속 매장이 맡습니다.

한편 체크아웃에서 입력되는 것은 선택한 카드에 연결된 가상 카드 번호로, 손에 든 실물 카드의 번호와 다를 수 있습니다(도움말). Wallet에 등록한 카드는 ChatGPT 월 요금 결제 수단이나 기프트 카드·선불 잔액과는 별도로 관리됩니다.

### 아직 할 수 없는 일

지출 한도·구매 카테고리·기간을 정해 에이전트에게 구매를 완전히 맡기는 구조는 OpenAI가 「향후 구상」으로 제시한 단계입니다. 현재의 구매는 매번 승인하는 것이 전제입니다.

승인 후에 나오는 「Ready to check out」은 승인이 끝났다는 표시이지, 매장이 주문을 접수했다는 표시가 아닙니다. 주문이 성립했는지는 매장의 확인 이메일이나 구매 내역으로 확인하도록 도움말에 적혀 있습니다.

또한 도움말에는 Wallet이 모든 매장에서 체크아웃을 완료할 수 있는 것은 아니라고 적혀 있습니다. 보도에서는 Amazon이 2026년 9월에 Meta의 AI 에이전트 「Muse」의 구매를 차단한 사례도 언급되었습니다(Digital Commerce 360).

## ChatGPT Wallet을 쓸 수 있는 사람과 일본에서의 제공

ChatGPT Wallet은 미국에 거주하는 대상 이용자를 위한 기능입니다. 일본에서의 제공은 OpenAI의 공식 발표·도움말·릴리스 노트에 기재가 없습니다.

### 대상 조건

| 항목 | 내용(OpenAI 도움말·릴리스 노트, 2026년 12월 기준) |
|---|---|
| 플랜 | 대상 ChatGPT Plus 또는 Pro. dots를 쓸 수 있는 상태여야 함 |
| 연령·거주지 | 만 18세 이상이며 미국에 거주할 것. 카드의 청구지 주소도 미국일 것 |
| 카드 | 미국에서 발급된 American Express·Chase·Mastercard·Visa 카드. 일부 체크카드도 대상이지만 Chase 체크카드는 제외. 가상 카드는 시작 시점에는 미지원 |
| Chase 카드 | 본인 회원만 해당. 가족 카드(추가 카드 회원)는 대상 외 |
| 단말기 | 얼굴 인식·지문 인식을 지원하는 단말기 |

일본의 이용자나 일본에서 발급된 카드에 대해서는 공식 기재가 없습니다.

## 일본 EC 사업자와는 어떤 관계가 있는가

일본 EC 사업자와 관계가 있는 경우는, 미국 소비자가 Wallet을 사용해 일본 사업자의 자사 쇼핑몰에서 구매하는 때입니다. Wallet 이용자는 미국에 한정되므로, 영향을 받는 것은 미국 대상으로 판매하고 있거나 앞으로 판매할 사업자입니다.

OpenAI의 「Accept payments(결제 수락)」 가이드에서는 다음과 같이 설명합니다.

- 소비자는 Wallet 또는 저장된 결제 수단으로 결제하고, 승인은 ChatGPT 쪽에서 이루어지며, 결제는 사업자의 기존 체크아웃에서 처리됩니다
- 주문 처리·배송·고객 지원·부정 거래 여부의 판단은 사업자가 합니다
- Wallet 전용 연동은 필요 없으며, 기존 체크아웃과 결제 양식을 그대로 쓸 수 있습니다
- OpenAI의 발표 페이지에는 이용자나 사업자에 대한 수수료 기재가 없습니다(2026년 12월 기준)

### 판매자 쪽이 받는 것

사업자가 Wallet 구매에서 받는 것은 카드 번호가 아니라 네트워크 토큰입니다. OpenAI의 가이드에서는 토큰과 원래 계좌를 연결하는 PAR(Payment Account Reference)을 사용하도록 안내합니다.

이용자가 동의한 것은 1회 거래뿐이므로, 그 결제 정보를 다른 구매에 재사용하지 않도록 적혀 있습니다. 정기 구매는 체크아웃이 정기 결제를 지원하고 이용자의 동의를 얻은 경우에 허용됩니다.

### 반품·환불·문의 창구

Wallet 도움말에서는 문제 유형별로 연락처가 나뉘어 있습니다.

| 문제 | 연락처 |
|---|---|
| 주문 상황·취소·반품·환불 | 매장(매장의 정책이 적용됨) |
| 결제 거절·보류·분쟁·기억에 없는 청구 | 카드 발급사 |
| Wallet 오류, 승인한 내용과 다른 구매 | OpenAI 지원팀 |


## 판매자가 확인해야 할 세 가지 대응

OpenAI는 에이전트의 구매가 실패하는 주된 원인으로, 사이트의 보안이 잘못 차단하는 경우와 부정 거래 탐지가 정당한 구매를 거절하는 경우를 꼽습니다. 발표와 함께 공개된 「Commerce Partner Playbook」에서는 사업자에게 다음 대응을 제시하고 있습니다.

### 1. 에이전트의 접근을 차단하지 않기(Web Bot Auth)

dots의 클라우드 브라우저를 통한 접근이 사이트의 방화벽이나 봇 차단에 막히면 구매가 완료되지 않습니다. OpenAI의 「Agent Access」 가이드에 따르면 dots의 접근에는 Web Bot Auth(봇의 신원을 서명으로 확인하는 구조로, HTTP Message Signatures라는 표준 규격 RFC 9421에 기반함)의 서명이 붙습니다.

서명이 붙은 요청에는 `Signature`·`Signature-Input`·`Signature-Agent`의 세 헤더가 붙으며, `Signature-Agent`에는 「https://chatgpt.com」이 들어갑니다. 공개 키는 `chatgpt.com/.well-known/http-message-signatures-directory`에 공개되어 있습니다.

CDN(콘텐츠 전송 네트워크) 설정은 서비스마다 다릅니다.

| 서비스 | 가이드의 안내 |
|---|---|
| Cloudflare | 「dots, OpenAI」를 허용하도록 설정하거나, 봇 태그 `chatgpt-agent`의 WAF 규칙으로 허용. 서명은 자동으로 검증됨 |
| Akamai·HUMAN | 「ChatGPT Agent」 항목을 허용으로 설정 |
| Vercel | 보안 규칙으로 막고 있지 않다면 변경 불필요 |
| 기타 | `Signature-Agent` 값과 공개 키로 서명을 검증한 뒤 허용 예외를 설정 |

허용 설정은 사이트 전체에 적용되므로, 페이지별 접근 제한은 따로 유지하도록 안내하고 있습니다. 이 가이드에 따르면 상품 피드나 플러그인은 필요 없습니다.

### 2. 부정 거래 탐지 설정을 결제 사업자와 함께 점검하기

ChatGPT 클라우드 브라우저의 조작이 봇 탐지에 걸리는 경우가 있습니다. OpenAI는 이용자 정보(IP 국가·언어·시간대 등)를 HTTP의 `Forwarded` 헤더로 전달하는 방식을 순차적으로 넓히고 있다고 설명합니다. 자체적으로 부정 거래 탐지를 운영하고 있다면 이 헤더를 관찰하기 시작하도록 안내하고 있습니다.

OpenAI는 부정 거래 방지 업체 Forter·Riskified·Sardine·Signifyd, 결제 업체 Adyen·Checkout.com·Stripe와 정당한 에이전트 구매를 구별할 수 있도록 협력하고 있다고 발표했습니다.

### 3. 상품 정보 정비하기(선택)

ChatGPT에서 자사를 신청해 인증을 받고, 가격과 재고를 포함한 최신 상품 피드를 제공하는 것도 Playbook에서 권장합니다. 신청 절차와 상품 피드 항목은 「[ChatGPT 「Business Hub」란](/ko/ec-guide/ec-marketing/chatgpt-business-hub-cross-border-ec/)」에서 설명합니다. 재고 확인 등을 위한 플러그인이나 WebMCP 도구도 선택지이지만 필수는 아닙니다.

## 일본 사업자가 지금 해 두면 좋은 일

일본 사업자가 지금 할 일은 Wallet 도입이 아니라, 자사 사이트가 AI 에이전트의 구매를 잘못 거절하고 있지 않은지 확인하는 것입니다. Wallet 이용자는 미국에 한정되므로 서둘러 대응할 필요는 없습니다.

1. **미국 대상으로 판매하고 있는지, 판매할 예정인지를 정하기**: 미국 대상이 아니라면 당분간 영향은 작다고 볼 수 있습니다
2. **CDN·방화벽과 부정 거래 탐지 설정을 제공사나 결제 사업자에게 확인하기**: 서명이 붙은 에이전트의 접근과 `Forwarded` 헤더의 취급을 문의합니다
3. **영어 상품 페이지·달러 가격·배송 및 반품 정책을 정비하기**: 에이전트가 상품을 찾아 비교할 때 읽는 것은 자사 사이트의 정보입니다
4. **반품·환불 문의 대응을 정하기**: 에이전트를 통한 주문이라도 창구는 매장입니다

## 크로스보더 이커머스 도구 Leap으로 할 수 있는 일

Leap은 고객 유치까지 AI에 맡기는 크로스보더 이커머스 도구입니다. 크로스보더 이커머스 사이트의 결제·통화·판매 국가에 관한 사양은 다음과 같습니다(2026년 11월 기준). 에이전트를 통한 구매에 대한 대응은 다루지 않습니다.

| 항목 | Leap의 사양 |
|---|---|
| 결제 수단 | 신용카드(Visa·Mastercard). B2B 전용 EC에서는 은행 송금·청구서 결제도 지원 |
| 수수료 | 매출의 6%(신용카드 결제 수수료 포함) |
| 통화 | 미국 달러·유로·일본 엔. 상품별로 기준 통화를 고르면 전날 환율로 자동 환산해 표시 |
| 판매 국가 | 상품별로 판매 국가를 설정할 수 있으며, 설정하지 않은 국가에서는 상품이 표시되지 않음 |

요금은 [요금 페이지](https://www.leap.site/ko/pricing/)에서 확인할 수 있습니다.

## 자주 묻는 질문

**Q. ChatGPT Wallet은 일본에서 쓸 수 있나요?**

A. OpenAI의 공식 발표·도움말·릴리스 노트에는 일본에서의 제공에 관한 기재가 없습니다. 도움말에서는 미국에 거주하며 미국 청구지 주소와 미국 발급 대상 카드를 가진 이용자가 대상이라고 합니다.

**Q. ChatGPT Wallet은 어떤 플랜에서 쓸 수 있나요?**

A. 발표 시점에는 Pro 이용자가 대상이었습니다. 2026년 12월 2일 릴리스 노트에서는 미국의 대상 Plus·Pro 이용자가 dots를 쓸 수 있게 되면 Wallet도 쓸 수 있다고 안내하고 있습니다.

**Q. 판매자는 Wallet에 대응하기 위해 새로운 결제 연동이 필요한가요?**

A. 필요 없습니다. OpenAI의 가이드에서는 Wallet 전용 연동은 필요 없고, 기존 체크아웃과 결제 양식을 그대로 쓸 수 있다고 설명합니다. 다만 봇 차단이나 부정 거래 탐지가 에이전트의 구매를 막지 않도록 설정을 확인할 것을 권장합니다.

**Q. AI가 마음대로 쇼핑을 하는 일이 있나요?**

A. 현재는 구매할 때마다 이용자가 내용을 확인하고 생체 인증으로 승인하는 구조입니다. 한도나 기간을 정해 에이전트에게 완전히 맡기는 기능은 OpenAI가 향후 구상으로 제시한 단계이며, 아직 제공되지 않습니다.

**Q. 반품이나 환불은 누구에게 요청해야 하나요?**

A. 매장이 창구입니다. 결제 거절이나 기억에 없는 청구는 카드 발급사에, Wallet 오류는 OpenAI 지원팀에 연락하도록 도움말에 적혀 있습니다.

## 정리와 시사점

ChatGPT Wallet은 AI가 상품을 고르는 데서 그치지 않고 결제 직전까지 진행하는 시대가 시작되었음을 보여 주는 기능입니다. 다만 현재로서는 대상이 미국 이용자에 한정되며, 일본에서의 제공은 공식적으로 제시되지 않았습니다. 구매할 때마다 이용자의 승인이 들어가는 점도 완전 자동 구매와는 다릅니다.

여기서 알 수 있는 것은, 에이전트가 쇼핑을 하더라도 결제를 받는 곳은 사업자의 자체 체크아웃이라는 점입니다. 결제 연동을 새로 만드는 것보다 에이전트의 접근을 막지 않는 설정, 부정 거래 탐지 점검, 반품·환불 창구 마련이 실무에서는 먼저 효과를 냅니다.

Leap은 고객 유치까지 AI에 맡기는 크로스보더 이커머스 도구입니다. 채팅으로 말을 걸기만 하면 다국어·다통화 크로스보더 이커머스 사이트 제작부터 SEO, 뉴스레터 등 해외 고객 유치까지 진행할 수 있습니다.

## 참고 자료·출처

- [Introducing ChatGPT Wallet - OpenAI](https://openai.com/index/introducing-chatgpt-wallet/)
- [Making purchases with ChatGPT Wallet - OpenAI Help Center](https://help.openai.com/en/articles/20001654-making-purchases-with-chatgpt-wallet)
- [ChatGPT release notes - OpenAI Help Center](https://help.openai.com/en/articles/6825453-chatgpt-release-notes)
- [Introducing dots - OpenAI](https://openai.com/index/introducing-dots/)
- [Accept payments - OpenAI Developers](https://developers.openai.com/commerce/guides/accept-payments.md)
- [Agent Access - OpenAI Developers](https://developers.openai.com/commerce/agent-access.md)
- [Commerce - OpenAI Developers](https://developers.openai.com/commerce)
- [OpenAI launches ChatGPT Wallet for AI purchases through retailer checkouts - Digital Commerce 360](https://www.digitalcommerce360.com/2026/11/16/openai-chatgpt-wallet-for-ai-purchases-through-retailer-checkouts/)
- [OpenAI launches ChatGPT Wallet for agentic payments in the US - The Paypers](https://thepaypers.com/payments/news/openai-launches-chatgpt-wallet-for-agentic-payments-in-the-us)
- [ChatGPT Wallet, 미국에서 시작 — 에이전트가 쇼핑을 대행(일본어) - Impress Watch](https://www.watch.impress.co.jp/docs/news/2156473.html)
- [요금제 - Leap](https://www.leap.site/ko/pricing/)
