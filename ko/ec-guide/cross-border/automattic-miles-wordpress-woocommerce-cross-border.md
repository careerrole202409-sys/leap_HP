---
layout: ec-guide-post.njk
title: 워드프레스 운영사가 AI 디자인 에이전트 'Miles'를 인수｜WooCommerce 크로스보더 쇼핑몰 제작은 어떻게 달라질까? (2026년 12월)
description: WordPress.com을 운영하는 Automattic이 워드프레스 전용 AI 디자인 에이전트 'Miles'를 인수했습니다. 발표 내용, 지금 쓸 수 있는 기능과 아직 쓸 수 없는 기능, WooCommerce로 크로스보더 쇼핑몰을 만들 때 Miles가 맡지 않는 범위를 공식 정보로 정리했습니다.
thumbnail: https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80
date: 2026-12-14
topic: cross-border
locale: ko
tags:
  - ec-guide
  - 크로스보더 이커머스
  - WordPress
  - WooCommerce
  - AI
  - Miles
author: Leap 편집부
author_image: https://placehold.co/100x100/e2e8f0/94a3b8?text=Leap
author_bio: 이커머스 비즈니스 전문가 팀
---

## 【1분 요약】Automattic의 Miles 인수란 무엇인가

Miles는 워드프레스 전용으로 만들어진 AI 디자인 에이전트(지시에 따라 사이트 디자인을 구상하고 만들어 주는 AI)입니다. WordPress.com을 운영하는 Automattic이 2026년 12월 2일(현지 시간)에 Miles를 인수했다고 발표했습니다.

- **Miles로 할 수 있는 일**: 새 사이트 디자인, 기존 사이트 재제작, 편집 가능한 블록 테마(블록을 조합해 편집하는 워드프레스 디자인 형식)로 사이트 제작
- **현재 상황**: Miles 공식 사이트에서 무료 플랜을 포함해 사용할 수 있습니다. Automattic의 발표와 확인할 수 있었던 공식 페이지에는 WordPress.com에 통합하는 시기가 적혀 있지 않습니다
- **온라인 쇼핑몰에 대해서**: Miles 공식 FAQ는 스토어·예약·회원 등의 기능에는 별도의 설정과 확인이 필요하다고 적고 있습니다. Miles가 WooCommerce(워드프레스로 온라인 쇼핑몰을 만드는 확장 기능)의 스토어 구축을 통째로 해 주는 것은 아닙니다
- **크로스보더 이커머스에서는**: 다국어, 다통화, 결제, 해외 고객 유치는 Miles 밖에서 갖춰야 할 부분으로 남습니다

이 글에서는 공식 정보로 확인된 내용을 정리하고, 워드프레스나 WooCommerce로 해외용 사이트를 만드는 사업자가 판단할 때의 포인트를 설명합니다. 정보는 2026년 12월 14일 기준입니다.

## Automattic 발표의 내용

Automattic의 발표란 워드프레스 전용 AI 에이전트인 Miles를 인수하고 창업자인 Andy Peatling 씨를 맞이한다는 내용입니다. Automattic 공식 블로그에 2026년 12월 2일자로 게재되어 있습니다.

발표에서 확인되는 점은 다음과 같습니다.

- Miles는 새 사이트 디자인, 기존 사이트 재제작, 편집 가능한 블록 테마로 워드프레스 사이트를 만들 수 있습니다
- 사용 방식은 브라우저 위, 워드프레스 관리 화면 안, 또는 Claude Code·Codex·Cursor 같은 코딩 에이전트(프로그램을 작성하는 AI)와 나란히 쓰는 형태입니다
- Miles 유료 이용자에게는 90일 무료 이용과 WordPress.com Business 1년 무료 제공이 안내되어 있습니다
- Peatling 씨는 2008년에 Automattic에 입사해 17년간 일한 뒤, Miles를 시작하기 위해 회사를 떠났습니다. 앞으로는 Miles 지원과 AI로 워드프레스를 더 쉽게 만드는 방법에 힘을 쏟습니다

Automattic의 발표에는 인수 금액이 실려 있지 않습니다. 또 CEO인 Matt Mullenweg 씨는 자신의 블로그에 Peatling 씨가 'WordPress.com 등의 제품에 배운 점을 가져온다'고 썼지만, 시기는 적혀 있지 않습니다.

## Miles란: 할 수 있는 일과 아직 할 수 없는 일

Miles는 아이디어, 의뢰 내용 자료, 기존 사이트, 브랜드 소재로부터 디자인 시안을 만들고 워드프레스의 블록 테마로 내보내는 AI입니다. 공식 사이트는 아이디어에서 블록 테마까지 15분 안에 진행할 수 있다고 안내합니다. 이 시간은 자체 보고이며 측정 방법은 제시되어 있지 않습니다.

### 작업 흐름과 사용할 수 있는 곳

흐름은 의뢰 내용을 전달해 설계 메모를 만들고, 여러 디자인 시안 중에서 1안을 골라 다듬은 뒤, 블록 테마로 내보내는 4단계입니다. 처음에 나오는 것은 보기 위한 정지된 디자인이며, '편집 시작'을 선택하면 편집 가능한 톱 페이지와 블록 테마의 기반으로 변환됩니다. 공식 FAQ에 따르면 나머지 페이지와 기능은 'Site Plan'으로 관리합니다.

사용할 수 있는 곳은 공개 중인 사이트와 분리된 디자인 샌드박스, 개발용·테스트용 사이트의 관리 화면에서 쓰는 Miles 플러그인, 코딩 에이전트와의 병용 이렇게 세 가지입니다. 플러그인에서는 지원하는 편집에 대해 복원 지점이 만들어지고, 보호된 사이트에서는 공개 전에 승인이 요구됩니다.

### 공식이 적고 있는 제한

- AI의 출력은 사람의 확인이 필요합니다
- 자동으로 만들 수 있는 기능은 문의 양식부터 시작되었습니다. 스토어, 예약, 회원 등의 기능에는 별도의 설정과 확인이 필요합니다

또한 확인할 수 있었던 Miles의 공식 페이지는 영어이며, 일본어 지원에 대한 기재는 찾지 못했습니다.

## 지금 쓸 수 있는 기능과 아직 쓸 수 없는 기능

결론적으로 Miles는 지금 바로 써 볼 수 있지만, WordPress.com으로의 통합과 WooCommerce에서의 쇼핑 기능 자동 구축은 확인할 수 있었던 공식 정보에 없습니다. 정리하면 다음과 같습니다(2026년 12월 14일 기준).

| 기능 | 상황 | 확인된 점 |
|---|---|---|
| Miles(단독) | 사용 가능 | 공식 사이트에서 이용할 수 있고 무료 플랜이 있습니다 |
| Miles의 WordPress.com 통합 | 시기 기재 없음 | Mullenweg 씨의 블로그에 WordPress.com 등에 가져온다는 말은 있지만 시기는 없습니다 |
| Miles로 스토어 구축 | 자동 대상 아님 | 공식 FAQ가 스토어에는 별도의 설정과 확인이 필요하다고 적고 있습니다 |
| WordPress.com의 AI 사이트 빌더 | 사용 가능(유료 플랜) | Personal·Premium·Business·Commerce 중 하나가 필요합니다. WooCommerce로 스토어를 만드는 것도 지원한다고 합니다 |
| WordPress.com의 WordPress Agent | 사용 가능(유료 플랜) | 에디터 안에서 페이지·문장·이미지 작성을 돕습니다 |
| WordPress.com의 MCP 연결 | 사용 가능(무료 플랜을 포함한 모든 플랜) | ChatGPT나 Claude 등을 MCP(AI가 다른 서비스와 연결되는 공통 방식)로 연결합니다. AI 도구 쪽 이용료는 별도입니다 |
| WooCommerce의 MCP | 개발자 프리뷰 | 상품과 주문의 검색·추가·업데이트 등을 할 수 있습니다. MCP Adapter 플러그인이 별도로 필요합니다 |

WooCommerce의 MCP는 공식 개발자 문서에 '개발자 프리뷰'라고 명시되어 있어, 사양이 앞으로 바뀔 가능성이 있습니다. 문서는 주문 등의 조작에서 개인정보를 다룰 가능성이 있으므로, 필요한 권한만 가진 전용 사용자로 연결하도록 요구합니다.

WooCommerce 공식 블로그(2025년 10월)에는 Stripe의 Agentic Commerce Protocol(AI가 이용자를 대신해 구매를 완료하는 규격) 지원 작업이 시작되었다고 적혀 있습니다. 현재의 제공 상황은 확인하지 못했으므로, 쓸 수 있다는 전제로 삼지 않습니다.

## Miles의 요금과 크레딧의 기준

Miles의 요금은 크레딧(AI 작업량의 단위)으로 정해지는 월정액제입니다. 공식 요금 페이지에 실려 있는 내용은 다음과 같습니다(달러 기준, 2026년 12월 14일 기준).

| 플랜 | 월 요금 | 포함된 크레딧 |
|---|---|---|
| Free | 0달러 | 처음 1,500, 이후 매월 500 |
| Pro | 39달러 | 5,000 |
| Business | 129달러 | 17,000 |
| Agency | 249달러 | 33,000(좌석 수 무제한) |

주의할 점이 있습니다. Free 플랜의 숫자는 요금 페이지에서는 '처음 1,500, 이후 매월 500'인데, FAQ에는 '매월 1,500'이라고 적혀 있습니다. 표기가 어긋나므로 가입 전에 최신 표시를 확인하세요. Automattic의 발표에는 인수 후에 요금이 바뀌는지도 적혀 있지 않습니다.

### 시산 예: 크레딧으로 무엇을 할 수 있나

요금 페이지에는 1회 작업에 필요한 크레딧의 기준이 실려 있습니다. 질문이 약 3, 편집 1회가 약 90, 페이지 1장 작성이 약 250, 여러 페이지의 사이트 전체(수정 포함)가 약 2,000입니다. 이 기준으로 각 플랜의 월 크레딧을 나누면 다음과 같습니다. 공식 기준으로 계산한 예이며, 실제 소비량은 내용에 따라 달라집니다.

| 플랜 | 크레딧 | 페이지 작성(약 250) | 편집(약 90) | 사이트 전체(약 2,000) |
|---|---|---|---|---|
| Free(2개월째부터) | 500 | 약 2페이지 | 약 5회 | 부족 |
| Pro | 5,000 | 약 20페이지 | 약 55회 | 약 2.5개 사이트 분량 |

또한 Miles 요금 페이지의 기준에는 다국어 페이지를 만들 때의 소비량이 적혀 있지 않습니다. 언어를 늘렸을 때의 소비량은 확인되지 않았습니다.

## WooCommerce로 크로스보더 쇼핑몰을 만들 때 Miles가 맡지 않는 부분

크로스보더 이커머스 사이트에 필요한 다국어·다통화·결제·고객 유치 가운데, Miles 공식 페이지에서 확인되는 기능은 디자인의 제작·편집과 문의 양식입니다. 나머지는 WooCommerce나 다른 도구로 갖춥니다.

### 다국어

WooCommerce는 번역 파일을 지원합니다. 사이트 언어를 설정하면 번역 파일이 있는 언어에서는 스토어 표시가 그 언어로 바뀝니다. 공식 문서에 따르면 이용자가 언어를 고를 수 있는 매장으로 만들고 싶을 때는 다국어 플러그인을 사용합니다. 문서는 그 예로 Webis Multilingual for WooCommerce의 절차를 안내하고 있습니다.

### 다통화와 결제

WooCommerce 공식 결제 서비스인 WooPayments는 일본 사업자도 등록할 수 있는 국가에 포함되어 있습니다. 공식 문서에 따르면 등록한 사업자는 100개 이상의 통화로 전 세계 고객에게서 결제를 받을 수 있습니다.

다통화 기능을 활성화하면 고객은 사업자가 정한 통화 목록에서 가격을 표시할 통화를 고를 수 있습니다. 다만 공식 문서는 이 기능이 바꾸는 것은 고객에게 보여 주는 가격 표시뿐이며, 여러 통화로 입금을 받을 수 있게 되는 것은 아니라고 적고 있습니다. 입금 통화는 별도의 설정입니다.

WooPayments는 월 이용료나 초기 비용이 없고, 거래마다 수수료가 듭니다. 요율은 공식 페이지에서 확인하세요.

### 배송·세금·해외 고객 유치

이 글에서 다룬 공식 정보에는 Miles가 배송, 세금, SEO, 뉴스레터 등까지 한다는 기재가 없습니다.

## WordPress＋Miles＋WooCommerce와 Leap의 비교

워드프레스를 쓰는 구성은 디자인과 확장의 자유도가 높은 선택지입니다. 해외 고객 유치까지 AI에 한꺼번에 맡기고 싶다면 Leap 같은 일체형 도구가 적합합니다. 비교는 다음과 같습니다.

| 항목 | WordPress＋Miles＋WooCommerce | Leap |
|---|---|---|
| 사이트 제작 방식 | Miles로 디자인을 만들고 WooCommerce로 스토어 기능을 더합니다. 스토어 기능은 Miles의 자동 구축 대상이 아닙니다 | 인터뷰 형식의 채팅에 답하고 디자인 템플릿에서 고르기만 하면 만들 수 있습니다 |
| 비용 | Miles는 월 0~249달러. 결제의 WooPayments는 월 이용료 없이 거래마다 수수료. 호스팅과 플러그인 비용은 구성에 따라 별도로 듭니다 | 월 0~98,000엔(부가세 별도. 엔터프라이즈는 문의). 크로스보더 이커머스 수수료는 매출의 6%(신용카드 결제 수수료 포함). 2026년 11월 기준 |
| 다국어 | 번역 파일 지원. 언어를 고를 수 있는 매장에는 다국어 플러그인이 필요합니다 | 언어 수는 플랜에 따라 정해집니다(프리 1, 스타터 3, 베이직 5, 스탠더드 10). 로컬라이즈 제안과 자동 수정이 있습니다 |
| 다통화·결제 | WooPayments로 100개 이상의 통화로 받을 수 있습니다. 표시용 다통화는 별도의 설정입니다 | 미국 달러·유로·일본 엔. 신용카드(Visa·Mastercard). BtoB 전용 EC는 은행 송금·청구서 결제도 지원합니다 |
| 고객 유치 기능 | Miles 공식 페이지에 고객 유치 기능의 기재가 없습니다 | 다국어 블로그 자동 작성(베이직 이상), 뉴스레터, CRM, 액세스 분석이 있습니다 |
| 커스터마이징 | 높습니다. WordPress.com은 유료 플랜에서 60,000개 이상의 플러그인을 쓸 수 있다고 안내합니다 | Leap이 뒤지는 항목입니다. 채팅과 템플릿의 범위 안에서 만듭니다 |

### 어떤 사람에게 맞을까

- **디자인이나 기능을 세밀하게 만들고 싶거나, 이미 워드프레스로 운영하고 있다**: 워드프레스와 Miles가 맞습니다. 스토어 기능, 다국어, 결제는 직접 설계해 갖춥니다
- **전문 지식이나 일손이 적고, 해외 고객 유치까지 한꺼번에 맡기고 싶다**: Leap이 맞습니다

## 일본 사업자가 확인하고 싶은 3가지

Miles 인수는 디자인 작업을 AI로 진행하기 쉬워지는 움직임이지만, 크로스보더 이커머스로 판매하기 위한 조건을 이것만으로 충족할 수는 없습니다. 다음 3가지를 확인합니다.

1. **시험해 볼 곳**: 공개 중인 사이트가 아니라 샌드박스나 테스트용 사이트에서 시험하고, 백업을 먼저 받아 둡니다. 가격·양식·링크는 공개 전에 사람이 확인합니다
2. **워드프레스의 종류**: WordPress.com인지, 직접 마련한 서버의 워드프레스인지에 따라 쓸 수 있는 AI 기능이 달라집니다. Miles 플러그인이 지원하는 환경은 공식에서 확인합니다
3. **다국어와 결제**: 번역 플러그인 선정, 언어별 상품 페이지 관리, 결제 서비스의 지원 국가·통화·수수료·입금 통화를 공식에서 확인합니다

## Leap으로 할 수 있는 일

고객 유치까지 AI에 맡기는 크로스보더 이커머스 도구 Leap은 언어와 진출 국가를 고르면 AI가 로컬라이즈를 제안하고, 그대로 수정할 수 있습니다. 액세스 분석에서는 국가별 접속 수를 볼 수 있습니다.

![Leap 액세스 분석 화면](https://res.cloudinary.com/duh6rnjba/image/upload/v1780396709/424a013d-81c9-412d-86ea-5dd63bb63738.png)

## 자주 묻는 질문

**Q. Miles(AI 디자인 에이전트)란 무엇인가요?**

A. 워드프레스 전용 AI 에이전트로, 새 사이트 디자인이나 기존 사이트 재제작을 하고 편집 가능한 블록 테마로 내보냅니다. Automattic이 2026년 12월 2일(현지 시간)에 인수를 발표했습니다.

**Q. Miles는 WordPress.com에서 쓸 수 있나요?**

A. 확인할 수 있었던 공식 정보로는 쓸 수 있다고 말할 수 없습니다. Miles는 자체 공식 사이트에서 사용합니다. WordPress.com으로의 통합에 대해 Automattic의 발표와 Mullenweg 씨의 블로그에는 시기가 적혀 있지 않습니다.

**Q. Miles로 WooCommerce 온라인 쇼핑몰을 만들 수 있나요?**

A. 자동으로 만들 수 있는 것은 디자인과 문의 양식부터입니다. Miles의 공식 FAQ는 스토어, 예약, 회원 등의 기능에는 별도의 설정과 확인이 필요하다고 적고 있습니다.

**Q. Miles의 요금은 얼마인가요?**

A. 무료 플랜이 있고, 유료 플랜은 월 39달러(Pro), 129달러(Business), 249달러(Agency)입니다. 2026년 12월 14일 기준 요금 페이지의 내용이며, 인수 후에 바뀔 수 있습니다.

**Q. WooCommerce로 크로스보더 이커머스를 하려면 무엇이 필요한가요?**

A. 다국어 매장으로 만들려면 번역 파일에 더해 다국어 플러그인이 필요합니다. 결제는 WooPayments 등을 사용하고, 지원 국가·통화·수수료를 공식에서 확인합니다. WooPayments는 일본 사업자도 등록할 수 있는 국가에 포함되어 있습니다.

## 정리와 시사점

Automattic의 Miles 인수는 AI가 사이트의 설계와 외형을 만드는 흐름이 워드프레스의 중심에 가까워졌음을 보여 주는 발표입니다. 다만 현재 Miles는 독립된 공식 사이트에서 쓰는 서비스이며, WordPress.com 통합 시기는 확인할 수 있었던 발표에 없습니다.

주목할 점은 Miles가 대상으로 삼는 것이 '외형과 구조'이며, 크로스보더 이커머스의 핵심인 다국어·다통화·결제·배송·고객 유치가 아니라는 것입니다. 디자인을 빠르게 만들 수 있을수록, 시간을 들여야 할 곳은 매장의 내용과 해외 고객에게 닿게 하는 구조로 옮겨 갑니다.

워드프레스로 공들여 만드는 길과 고객 유치까지 한꺼번에 맡기는 길은 어느 쪽이 더 낫다기보다, 자사의 일손과 목적에 맞춰 고르는 것입니다. 먼저 무료 샌드박스에서 시험해 보고 필요한 작업을 추려 내는 것부터 시작하면 좋습니다.

Leap은 고객 유치까지 AI에 맡기는 크로스보더 이커머스 도구입니다. 채팅으로 말을 걸기만 하면 다국어·다통화 크로스보더 이커머스 사이트 제작부터 SEO, 뉴스레터 등 해외 고객 유치까지 진행할 수 있습니다.

## 참고 자료·출처

- [Automattic Acquires Miles–a WordPress Design AI Agent - Automattic](https://automattic.com/2026/12/02/automattic-acquires-miles/)
- [Automattic Acquires Miles - Matt Mullenweg](https://ma.tt/2026/12/miles/)
- [Miles - Design it. Refine it. Make it real.](https://bymiles.ai/)
- [Miles - Frequently Asked Questions](https://bymiles.ai/faq/)
- [Miles - Plans & Pricing](https://bymiles.ai/plans/)
- [AI Website Builder - WordPress.com](https://wordpress.com/ai-website-builder/)
- [WordPress AI: Edit Your Site With ChatGPT, Claude, and More - WordPress.com](https://wordpress.com/ai/)
- [Model Context Protocol (MCP) Integration - WooCommerce developer docs](https://developer.woocommerce.com/docs/features/mcp/)
- [AI & Agentic Commerce in WooCommerce(2025년 10월 3일) - The WooCommerce Developer Blog](https://developer.woocommerce.com/2025/10/03/ai-agentic-commerce-in-woocommerce/)
- [Translating WooCommerce Documentation - WooCommerce](https://woocommerce.com/document/woocommerce-localization/)
- [WooPayments in Your Country Documentation - WooCommerce](https://woocommerce.com/document/woopayments/compatibility/countries/)
- [Multi-currency with WooPayments Documentation - WooCommerce](https://woocommerce.com/document/woopayments/currencies/multi-currency-setup/)
- [WooPayments - WooCommerce](https://woocommerce.com/products/woopayments/)
- [Automattic buys Miles, an AI design agent for WordPress sites(2026년 12월 3일) - Web Leveling](https://webleveling.com/blog/automattic-miles-ai-wordpress-design-agent/)
- [Automattic Acquires Miles Design Agent - App Developer Magazine](https://appdevelopermagazine.com/automattic-acquires-miles-design-agent/)
- [Automattic Buys WordPress AI Agent Miles(2026년 12월 3일) - webhosting.today](https://webhosting.today/2026/12/03/automattic-buys-ai-design-tool-miles-and-brings-back-its-founder/)
- [Automattic Buys Miles, an AI Design Agent for WordPress Sites - The Brief](https://www.thebrief.news/en/standard/article/49912/automattic-buys-miles-an-ai-design-agent-for-wordpress-sites)
- [AI This Week: Encryption Flaws, Safer Agents and AI Web Designers(2026년 12월 11일) - Trew Knowledge](https://trewknowledge.com/2026/12/11/ai-this-week-encryption-flaws-safer-agents-and-ai-web-designers)
