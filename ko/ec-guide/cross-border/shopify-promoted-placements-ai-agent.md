---
layout: ec-guide-post.njk
title: "Shopify, AI 에이전트 검색 결과에 유료 노출 영역 추가｜Promoted Placements의 구조와 판매자의 준비 (2026년 12월)"
description: Shopify가 AI 에이전트가 검색하는 상품 카탈로그에 유료 노출 영역 'Promoted Placements'를 마련했습니다. 개발자 보상 0.3%, 판매자가 내는 추가분, 미국 한정 조건, 초대제 개발자 프리뷰라는 현황을 Shopify 공식 문서로 정리하고, 일본 사업자의 준비 사항을 설명합니다.
thumbnail: https://images.unsplash.com/photo-1518770660439-4636190af475?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80
date: 2026-12-08
topic: cross-border
locale: ko
tags:
  - ec-guide
  - 크로스보더 이커머스
  - Shopify
  - AI 에이전트
  - Promoted Placements
  - AI
author: Leap 편집부
author_image: https://placehold.co/100x100/e2e8f0/94a3b8?text=Leap
author_bio: 이커머스 전문가 팀
---

## 【1분 요약】Shopify의 Promoted Placements란 무엇인가

Promoted Placements(프로모티드 플레이스먼트)란 AI 에이전트(이용자를 대신해 상품을 찾고 쇼핑을 진행하는 AI)가 검색하는 Shopify의 상품 카탈로그 'Global Catalog'의 검색 결과에 유료 노출 영역을 섞는 구조입니다. Shopify의 개발자용 문서에 게재되어 있으며, 2026년 12월 초 해외 마케팅 전문 매체들이 잇따라 보도했습니다.

- **돈의 흐름**: AI 에이전트를 만든 개발자가 그 에이전트를 통한 구매에 대해 기본 보상률 0.3%를 받습니다. 판매자가 추가분을 부담하면 보상률이 올라갑니다
- **판매자의 부담**: 추가분은 Shopify의 광고 서비스 'Shop Campaigns'를 통해 냅니다. Shop Campaigns에서 다른 플랫폼으로의 게재를 활성화하면 Catalog API(Shopify의 카탈로그를 사용하는 AI 에이전트 등에 대한 게재)도 대상에 포함됩니다
- **대상 지역**: 추가분은 미국의 유효한 캠페인이면서 미국 달러로 책정된 상품만 대상입니다. Shop Campaigns의 Catalog API 게재는 미국에서만 가능합니다
- **현황**: 초대제 개발자 프리뷰입니다. Shopify는 요율과 사양이 정식 제공 전에 바뀔 수 있다고 밝히고 있습니다

본 기사에서는 Shopify 공식 문서로 확인된 내용만 정리하고, 일본에서 해외로 판매하는 사업자가 지금 할 수 있는 준비를 설명합니다. 정보는 2026년 12월 8일 기준입니다.

## Promoted Placements의 구조

Promoted Placements의 구조란, 개발자가 AI 에이전트의 검색에 카탈로그 ID를 붙여 호출하면 Shopify가 유료 상품을 일반 검색 결과에 섞어 반환하고, 구매가 일어나면 개발자에게 보상이 지급되는 흐름입니다.

### Global Catalog란

Global Catalog란 Shopify가 개발자에게 공개하는, Shopify 위 판매자들의 상품을 가로질러 검색할 수 있는 상품 카탈로그입니다. AI 에이전트는 검색(search_catalog), 상품 ID로 조회(lookup_catalog), 상품 상세 조회(get_product)의 세 가지 기능으로 상품을 찾습니다.

### 유료 영역이 섞이기까지의 흐름

1. 개발자가 저장한 카탈로그에서 'Earn commission(보상 받기)' 설정을 켭니다
2. 에이전트가 검색할 때 해당 카탈로그의 ID를 붙입니다
3. Shopify가 유료 상품(Promoted)과 일반 상품(Organic)을 섞어 순위를 매긴 결과를 반환합니다. 유료 상품에는 보상률을 나타내는 정보가 붙어 있습니다
4. 구매자를 Shopify가 반환한 URL 그대로 상품 페이지로 안내합니다. 구매가 성립하면 개발자에게 보상이 지급됩니다

유료 상품의 정보에는 종류가 항상 'affiliate(제휴 보상)'로 표기되며, 일반 상품에는 이 정보가 없습니다.

### 누가 얼마를 받는가

| 항목 | 공식 문서의 내용 |
|---|---|
| 기본 보상률 | 대상 상품 구매액의 0.3%(30bps) |
| 판매자가 추가할 수 있는 분 | Shop Campaigns에서 추가분을 내면 기본 보상률에 더해집니다. 합계 보상률이 하나의 숫자로 표시되며, 예시로 1.5%가 실려 있습니다 |
| 추가분이 지급되는 조건 | 구매자가 Shop(Shop 앱 또는 shop.com)에서 구매를 완료했을 때만 해당됩니다 |
| 추가분의 대상 | 미국의 유효한 캠페인 상품이면서 미국 달러로 책정된 것만 해당됩니다 |
| 카트·체크아웃 API | Shopify의 에이전트용 카트·체크아웃 기능에서 시작된 구매는 기본 보상률만 적용됩니다 |
| 보상 대상이 되는 상품 | 구매된 주문 가운데 Global Catalog에서 구매할 수 있는 대상 상품 전체입니다. 클릭된 상품만이 아닙니다 |
| 귀속 방식 | 마지막 간접 클릭 기준이며, 기간은 7일입니다 |
| 지급 | 월 1회, Shopify의 파트너용 지급 체계를 통해 지급됩니다. 구매는 Shopify가 확인하는 보류 기간을 거쳐 확정됩니다 |
| 대상 외 상품 | Shopify 이외에서 판매되는 상품은 유료 영역이 되지 않으며 보상도 발생하지 않습니다 |
| 보상이 되지 않는 경우 | 취소·반품·환불된 주문, 부정 접속, 개발자 본인이나 관계자의 구매, URL 파라미터가 사라지거나 변경된 구매 |

추가분이 붙는 상품에서는 Shopify가 반환하는 상품 URL이 판매자의 온라인 스토어가 아니라 Shop(shop.com)의 페이지를 가리킵니다. 개발자는 이 URL을 바꾸지 않고 사용하도록 요구받습니다.

### 개발자에게 요구되는 공개 의무

Shopify는 개발자에게 다음 세 가지를 요구합니다.

- 보상을 받을 수 있다는 사실을 이용자에게 알린다
- 유료 영역을 일반 결과와 구별할 수 있도록 표시한다
- 공개 내용을 푸터나 개인정보처리방침 속에 묻어 두지 않는다

Shopify는 미국 FTC(연방거래위원회)의 규칙과 EU·영국의 광고 관련 규칙을 언급하면서도, 문구와 위치는 개발자가 정한다고 밝히고 있습니다.

## 판매자의 비용: Shop Campaigns의 구조

판매자가 부담하는 비용이란 Shop Campaigns(Shopify의 성과 보상형 광고 서비스)에서 주문이 성립했을 때 지불하는 고객 획득 비용(CAC)입니다. Promoted Placements라는 이름의 비용이 판매자에게 따로 청구되는 것은 아닙니다.

Shopify 헬프 센터에서 확인되는 주요 조건은 다음과 같습니다.

| 항목 | 내용 |
|---|---|
| 과금 방식 | 성과 보상형입니다. 고객이 광고를 본 뒤 혜택을 사용하거나 주문했을 때 과금됩니다. 건별 금액은 설정한 평균보다 높거나 낮을 수 있지만, 평균은 설정 금액에 가까워집니다 |
| 예산 | 1일 예산을 정합니다. 쓰지 않은 분은 일요일부터 토요일까지의 주 안에서 이월되며, 주간 지급 상한은 1일 예산의 7배입니다 |
| 환불·취소 | 주문이 취소되거나 환불되어도 고객 획득 비용은 돌아오지 않습니다 |
| 귀속 기간 | 클릭 후 7일 이내의 주문이 대상입니다. 캠페인을 중지한 뒤에도 최대 7일간 청구가 올 수 있습니다 |
| 다른 플랫폼으로의 게재 | 선택 사항이지만, 선택하면 게재 가능한 모든 플랫폼에 노출됩니다. 하나씩 제외할 수는 없습니다 |
| 지원 국가 | Catalog API, ChatGPT, Microsoft Monetize, Pinterest, Snapchat, X는 미국만 해당됩니다. Bing·Google·Meta는 호주·캐나다·영국·미국입니다 |

주의할 점은, Shop Campaigns의 다른 플랫폼 게재를 활성화한 스토어는 이미 Catalog API에도 게재되고 있을 가능성이 있다는 것입니다. 확인하려면 Shopify 관리자 화면의 '설정'에서 '청구'를 열고, 청구서의 '요금 보기'에서 Shop Campaigns 요금을 확인하세요.

## 일본 사업자에게 어떤 의미가 있는가

결론적으로, 일본 사업자가 지금 바로 쓸 수 있는 광고 기능은 아닙니다. 이유는 세 가지입니다.

1. **초대제 개발자 프리뷰입니다**: 참여할 수 있는 것은 AI 에이전트를 만드는 개발자 중 대기자 명단에서 안내를 받은 사람입니다. 판매자가 직접 신청하는 화면은 확인된 공식 문서에 없습니다
2. **추가분은 미국 한정입니다**: 판매자가 내는 추가분은 미국의 유효한 캠페인이면서 미국 달러로 책정된 상품만 대상입니다. Shop Campaigns의 다른 플랫폼 게재 중 Catalog API도 미국에서만 가능합니다
3. **일본 사업자의 이용 가능 여부는 확인된 문서에 적혀 있지 않습니다**: 헬프 센터에는 Shop Campaigns를 사용할 수 있는 통화나 계약 플랜이 적혀 있지 않습니다. 사용할 수 있는지는 Shopify 관리자 화면과 헬프 센터에서 확인해야 합니다

한편, 유료 영역의 유무와 관계없이 AI 에이전트가 상품을 찾는 입구는 이미 넓어지고 있습니다. Shopify는 2026년 12월 1일 발표에서 AI를 통한 주문이 전년의 6.6배가 되었다고 공표했습니다([BFCM 2026 해설 기사](/ko/ec-guide/cross-border/shopify-bfcm-2026-results-cross-border-prep/)). Shopify의 Agentic storefronts(AI 판매 채널에서 상품을 판매하는 구조)는 대상 스토어에서 기본 설정으로 활성화되어 있으며, ChatGPT, Google AI 모드와 Gemini, Microsoft Copilot, Meta의 화면 등이 대상입니다. 대상 국가는 채널별 조건을 따른다고 되어 있습니다. AI 채널의 전체 그림은 [Shopify Editions Fall '26 해설 기사](/ko/ec-guide/ec-marketing/shopify-editions-fall-2026-ai-agent/)에서 정리했습니다.

### 유료 영역으로 순위를 살 수 있는가

Shopify의 문서에는 보상률이 높으면 검색 결과의 순위가 올라가는지 적혀 있지 않습니다. Shopify는 유료 상품을 순위가 매겨진 결과에 섞는다고 설명할 뿐입니다. 순위를 살 수 있는지는 공식적으로 알려지지 않았습니다.

## 시산 예시: 보상 0.3%와 고객 획득 비용을 보는 법

여기서는 공식 문서에 실린 조건을 사용해 가상의 숫자로 생각해 봅니다. 실제 금액이 아니라 구조를 이해하기 위한 예시입니다.

### 개발자가 받는 보상

주문 금액 200달러의 구매가 AI 에이전트를 통해 성립했다고 가정합니다.

| 케이스 | 보상률 | 개발자의 보상 |
|---|---|---|
| 기본 보상률만 | 0.3% | 0.60달러 |
| 판매자가 추가분을 내고 Shop에서 구매됨(공식 문서 예시의 합계) | 1.5% | 3.00달러 |

보상률의 차이는 1.2포인트이며, 금액으로는 2.40달러 차이입니다. 추가분을 내는 판매자는 이 차이를 만들어 내기 위해 Shop Campaigns 설정에서 비용을 부담합니다.

### 판매자의 고객 획득 비용과 환불

판매자가 평균 고객 획득 비용을 20달러로 설정했다고 가정합니다. 클릭 후 7일 이내의 주문이 10건이고, 그중 1건이 환불되었습니다.

- 10건의 주문에 대한 비용은 평균 약 200달러입니다(건별 금액은 오르내립니다)
- 환불된 1건의 비용은 돌아오지 않습니다
- 실제로 매출이 남은 주문은 9건이므로 1건당 비용은 약 22.2달러입니다(200달러 ÷ 9건)

반품이나 환불이 많은 상품일수록 설정한 고객 획득 비용보다 실질 부담이 무거워집니다. 또한 이 계산에 개발자에 대한 보상 0.3%는 포함되지 않습니다. Shopify 문서에는 기본 0.3%를 판매자가 낸다는 기술이 없기 때문입니다.

## 판매자의 준비

유료 영역을 쓸 수 없는 스토어라도 AI 에이전트가 상품을 찾게 하기 위한 준비는 같습니다. 다음 다섯 가지를 갖춥니다.

1. **상품 정보를 구매하는 사람의 언어로 구체적으로 쓴다**: 상품명, 소재, 사이즈, 용도, 배송 가능 국가, 반품 조건을 진출국의 언어로 씁니다. AI 에이전트는 배너가 아니라 상품 정보의 텍스트를 읽고 비교합니다
2. **스토어 정책을 정비한다**: Agentic storefronts 헬프에서는 '이용약관', '개인정보처리방침', '반품 및 환불 정책'의 설정이 조건으로 꼽혀 있습니다
3. **반품·환불 상황을 파악한다**: Shop Campaigns 광고의 노출 범위는 배송 속도, 추적, 배송 일수, 환불, 취소, 리뷰 평점 등을 바탕으로 한 스토어 평가에 따라 정해지며, 'Critical'이면 좁아진다고 헬프에 적혀 있습니다. 대상이 되는 스토어는 이 수치를 정기적으로 확인합니다
4. **유입 경로를 기록한다**: Global Catalog를 경유한 URL에는 `utm_source=shopify`와 `utm_medium=catalog`가 붙는다고 Shopify 문서에 적혀 있습니다. 접속 분석에서 이 유입이 있는지 확인하고, 유료 경로와 자연 경로는 나누어 기록합니다. 다만 shop.com에서 구매된 분은 자사 스토어의 분석에 나타나지 않습니다
5. **AI 에이전트용 유료 시책은 작게 시험한다**: 사용할 수 있게 되면 상품을 좁혀, 반품·환불을 포함한 실질 비용으로 측정합니다

## Leap으로 할 수 있는 일

Leap은 고객 유치까지 AI에 맡기는 크로스보더 이커머스 도구입니다. 언어와 진출국을 선택하면 AI가 현지화를 제안하고, 그대로 수정할 수 있습니다. 다국어 블로그 기사(SEO/AIO)도 채팅으로 작성할 수 있습니다. 접속 분석에서는 국가별 접속 수를 볼 수 있으므로, 어느 나라에서 방문이 있는지 확인하는 데에도 쓸 수 있습니다.

![Leap의 접속 분석 화면](https://res.cloudinary.com/duh6rnjba/image/upload/v1780396709/424a013d-81c9-412d-86ea-5dd63bb63738.png)

## 자주 묻는 질문

**Q. Shopify Promoted Placements란 무엇인가요?**

A. AI 에이전트가 검색하는 Shopify의 상품 카탈로그(Global Catalog)에 유료 노출 영역을 섞는 구조입니다. AI 에이전트를 만든 개발자가 구매에 대해 기본 0.3%의 보상을 받으며, 판매자가 추가분을 부담하면 보상률이 올라갑니다. 2026년 12월 8일 기준으로는 초대제 개발자 프리뷰입니다.

**Q. 일본 사업자도 자사 상품을 유료 영역에 내보낼 수 있나요?**

A. 확인된 공식 문서로는 가능하다고 말할 수 없습니다. 판매자가 추가분을 내는 수단은 Shop Campaigns이며, Catalog API 게재는 미국에서만 가능하고, 추가분의 대상은 미국의 유효한 캠페인이면서 미국 달러로 책정된 상품뿐입니다. 일본 사업자가 이용할 수 있는지는 공식 문서에 적혀 있지 않습니다.

**Q. 판매자에게 Promoted Placements 이용료가 부과되나요?**

A. Promoted Placements라는 이름의 이용료는 확인된 공식 문서에 없습니다. 판매자의 비용은 Shop Campaigns에서 주문이 성립했을 때 지불하는 고객 획득 비용입니다. 기본 0.3%를 판매자가 낸다는 기술도 Shopify 문서에는 없습니다.

**Q. 보상률을 올리면 검색 결과의 순위가 올라가나요?**

A. Shopify 문서에는 순위가 올라간다고 적혀 있지 않습니다. 유료 상품을 순위가 매겨진 결과에 섞는다고만 설명되어 있습니다. 순위에 미치는 영향은 공식적으로 밝혀지지 않았습니다.

**Q. 유료 영역을 쓸 수 없어도 AI 에이전트가 상품을 찾을 수 있나요?**

A. 찾을 가능성은 있습니다. Shopify의 대상 스토어에서는 Agentic storefronts가 기본 설정으로 활성화되어, ChatGPT나 Google의 AI 모드 등에 상품이 표시됩니다. 다만 Shopify는 노출이나 순위를 보장하지 않습니다.

## 정리와 시사점

Promoted Placements는 AI 에이전트의 상품 검색이 무료 입구에서 유료 영역을 포함한 장소로 바뀌기 시작했음을 보여 주는 발표입니다. 다만 현재는 초대제 개발자 프리뷰이며, 판매자가 추가분을 내는 수단도 미국 한정의 Shop Campaigns로 제한됩니다. 일본 사업자에게는 지금 당장 예산을 편성할 이야기가 아니라, 동향을 알아 두는 단계입니다.

주목할 점은 추가분이 지급되는 조건이 Shop에서의 구매 완료라는 것입니다. 유료 영역 경로에서는 구매가 자사 스토어가 아니라 shop.com에서 완료되므로, 고객과의 관계를 어떻게 이어 갈지 생각해야 합니다. 이 점에 관해 Shopify 문서는 고객 데이터의 취급에 언급하지 않습니다. 사용할 수 있게 되었을 때 확인해야 할 사항입니다.

지금 할 수 있는 일은 유료 영역이 있든 없든 같습니다. 상품 정보를 진출국의 언어로 구체적으로 정리하고, 정책을 설정하고, 반품·환불 상황을 파악하고, 유입 경로를 기록하는 것입니다.

Leap은 고객 유치까지 AI에 맡기는 크로스보더 이커머스 도구입니다. 채팅으로 말을 걸기만 하면 다국어·다통화 크로스보더 이커머스 사이트 제작부터 SEO, 뉴스레터 등 해외 고객 유치까지 진행할 수 있습니다.

## 참고 자료·출처

- [Earn with promoted placements - Shopify Developer Docs](https://shopify.dev/docs/agents/catalog/promoted-placement)
- [Promoted Placements beta now includes Shop Campaigns(2026년 10월 27일) - Shopify developer changelog](https://shopify.dev/changelog/posts/promoted-placements-beta-now-includes-shop-campaigns)
- [About Catalogs - Shopify Developer Docs](https://shopify.dev/docs/agents/catalog)
- [Global Catalog MCP - Shopify Developer Docs](https://shopify.dev/docs/agents/catalog/global-catalog)
- [Understanding Shop Campaigns - Shopify Help Center](https://help.shopify.com/en/manual/online-sales-channels/shop/shop-campaigns/understanding-campaigns)
- [Shop Campaigns payment - Shopify Help Center](https://help.shopify.com/en/manual/online-sales-channels/shop/shop-campaigns/payment)
- [Shop Campaigns Merchant Terms - Shopify](https://www.shopify.com/legal/shop-campaigns-merchant-terms)
- [Agentic storefronts - Shopify Help Center](https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts)
- [Shopify Adds Paid Placements to the Catalog AI Agents Search(2026년 12월 5일) - The Keyword](https://www.thekeyword.co/news/shopify-catalog-promoted-placements)
- [Shopify will pay AI shopping agents commission on promoted products - Relevant Audience](https://www.relevantaudience.com/ecommerce-marketing/shopify-promoted-placements-ai-agent-commission/)
- [Shopify Now Lets Stores Pay The Company Behind Your AI Shopping Agent - No Hacks](https://nohacks.co/blog/shopify-promoted-placements-pay-ai-shopping-agents)
