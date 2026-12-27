---
layout: ec-guide-post.njk
title: Google 'Universal Cart'와 UCP 최신 현황(2026년 11월)｜일본 미지원인 지금, 크로스보더 이커머스 사업자가 해야 할 일
description: Google의 AI 쇼핑 기능 'Universal Cart'와 새로운 결제 규격 'UCP'가 주목받고 있습니다. 2026년 11월 기준 대상 국가와 제공 현황을 공식 정보로 확인하고, 일본이 포함되지 않은 지금 크로스보더 이커머스 사업자가 미리 준비할 수 있는 일을 설명합니다.
thumbnail: https://images.unsplash.com/photo-1697577418970-95d99b5a55cf?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80
date: 2026-11-20
topic: cross-border
locale: ko
tags:
  - ec-guide
  - Google
  - UCP
  - AI 에이전트 커머스
  - 크로스보더 이커머스
author: Leap 편집부
author_image: https://placehold.co/100x100/e2e8f0/94a3b8?text=Leap
author_bio: 이커머스 비즈니스 전문가 팀
---

## 【1분 요약】Universal Cart와 UCP, 지금은 일본 사업자와 아직 거리가 멉니다

'Google Universal Cart', 'UCP'를 검색하는 분들 대부분은 AI로 쇼핑이 완결되는 새로운 구조가 자신의 크로스보더 이커머스 사업과 어떤 관련이 있는지 알고 싶을 것입니다. 결론부터 말하면, 2026년 11월 기준으로 Universal Cart와 UCP를 통한 체크아웃 기능은 모두 미국의 대상 소매업체를 중심으로 한 얼리 액세스 단계에 있으며, 일본 사업자가 지금 바로 대응할 수 있는 상태가 아닙니다. 이 글에서는 공식 정보로 확인할 수 있는 대상 국가와 제공 현황을 정리하고, 이 구조가 앞으로 확대될 때에 대비해 크로스보더 이커머스 사업자가 지금 할 수 있는 일을 설명합니다.

## Universal Cart란 무엇인가

Universal Cart는 Google 검색의 AI 모드와 Gemini 앱 안에 마련된, 여러 사이트의 상품을 한곳에서 관리할 수 있는 장바구니 기능입니다. 2026년 10월 15일에 미국에서 제공이 시작되었습니다. 사용자는 검색이나 Gemini에서 찾은 상품을 장바구니에 저장하고, 가격이 내려가거나 재입고되었을 때 알림을 받을 수 있습니다. 결제는 Google Pay나 각 판매점의 사이트를 통해 이루어집니다.

## UCP(Universal Commerce Protocol)란 무엇인가

UCP는 Universal Cart 같은 체크아웃 기능을 뒷받침하는 기반으로 Google이 발표한, 에이전트형 커머스를 위한 새로운 오픈 규격입니다. 상품 탐색부터 구매, 구매 후 지원까지의 일련의 흐름을 AI 에이전트와 판매점·결제 사업자가 공통된 구조로 주고받을 수 있게 하는 것을 목적으로 합니다. Agent2Agent(A2A), Agent Payments Protocol(AP2), Model Context Protocol(MCP) 같은 기존 규격과도 함께 쓸 수 있도록 설계되어 있습니다. Google의 발표에 따르면 Shopify, Etsy, Wayfair, Target, Walmart가 공동 개발에 참여했고, Adyen, Mastercard, Stripe, Visa 등 20개 이상의 기업이 지지 기업으로 이름을 올렸습니다.

## 대상 국가와 대상 판매점은 지금 어디까지 확대되었나

크로스보더 이커머스 사업자에게 가장 궁금한 부분입니다. Google Merchant Center 공식 도움말에서는 UCP를 사용한 체크아웃 기능이 "미국, 캐나다, 호주의 대상 상품에만 적용됩니다"라고 안내되어 있습니다. 한편 Google의 공식 발표에서는 "처음 대상은 미국의 적격 소매업체"라고 되어 있으며, 세계 확대는 "앞으로 몇 개월" 안에 예정되어 있다고 하지만 구체적인 대상 국가나 시기는 제시되지 않았습니다. 일본을 대상으로 하는 기재는 두 공식 정보 어디에서도 찾을 수 없었습니다.

또한 현재는 참여할 수 있는 판매점도 제한적입니다. 공식 도움말에 따르면 참여는 초대제 얼리 액세스 프로그램으로, 개발자용 기술 요건을 충족한 뒤 관심 표명 양식을 제출하고, Google Pay & Wallet 계정 생성과 기술 구현을 마쳐야 합니다. 결제 수단도 지금은 Google Wallet에 저장된 표준 결제 수단으로 한정됩니다. 즉, 일본 사업자가 "오늘부터" UCP를 통한 구매에 대응할 수 있는 상황이 아닙니다.

## 크로스보더 이커머스 사업자가 지금 할 수 있는 일

대응이 시작되지 않았다고 해서 아무것도 하지 않아도 되는 것은 아닙니다. UCP는 상품 데이터를 어떻게 갖추고 있는지를 전제로 한 규격이므로, 앞으로 대응이 확대되었을 때 순조롭게 올라탈 수 있도록 지금 상품 정보를 정비해 두는 데는 의미가 있습니다. 구체적으로는 상품명, 상품 설명, 가격, 재고 상황 같은 기본 정보를 Google Merchant Center의 피드에 정확하게 등록해 두는 것이 토대가 됩니다. 이는 UCP와 관계없이 Google 쇼핑 광고나 일반 검색 결과 노출에도 도움이 되는 작업입니다.

또 하나 중요한 것은 어느 나라 독자가 자사 상품에 얼마나 관심을 갖고 있는지를 지금 파악해 두는 것입니다. AI 에이전트를 통한 구매가 확산되었을 때 가장 먼저 대응이 진행되는 국가부터 우선적으로 움직일 수 있도록, 국가별 수요를 볼 수 있는 상태로 만들어 두면 판단이 빨라집니다. 고객 유치까지 AI에 맡기는 크로스보더 이커머스 도구 Leap에는 국가별 접속 현황을 시각화하는 접속 분석 기능이 있어, 국가별 테스트 마케팅(시장 조사)에 활용할 수 있도록 설계되어 있습니다. UCP 같은 새로운 구조가 확산되기 전 단계에서 어느 나라 진출을 우선할지 가늠하는 자료로 쓸 수 있습니다.

## 자주 묻는 질문

**Q. Universal Cart는 일본에서도 사용할 수 있나요?**

A. 2026년 11월 기준으로는 사용할 수 없습니다. 2026년 10월 15일에 미국에서 제공이 시작된 기능이며, 일본에서의 제공 개시일은 공식 정보로 확인되지 않았습니다.

**Q. UCP에 대응하지 않으면 크로스보더 이커머스에서 불리해지나요?**

A. 현재로서는 불리하지 않습니다. UCP를 통한 체크아웃 기능은 미국의 대상 소매업체를 중심으로 한 초대제 얼리 액세스 단계이고, 대상 국가도 한정되어 있습니다. 다만 앞으로의 대응 확대에 대비해 상품 데이터를 정비해 두는 것은 의미가 있습니다.

**Q. UCP와 Shopify Editions Fall '26의 AI 에이전트 기능은 같은 것인가요?**

A. 같지 않습니다. UCP는 Google이 발표한, 판매점과 결제 사업자가 공통으로 쓸 수 있는 오픈 규격입니다. 반면 Shopify Editions Fall '26은 Shopify 자체 플랫폼에서의 AI 에이전트 활용에 관한 발표입니다. 두 가지가 연계될 가능성은 있지만, 발표 주체도 적용 범위도 다릅니다.

**Q. UCP에는 어떤 기업이 참여하고 있나요?**

A. Google의 발표에 따르면 Shopify, Etsy, Wayfair, Target, Walmart가 공동 개발에 참여했고, Adyen, American Express, Mastercard, Stripe, Visa 등 20개 이상의 기업이 지지 기업으로 이름을 올렸습니다.

## 정리와 시사점

Universal Cart와 UCP는 앞으로 AI가 쇼핑의 입구가 될 수 있음을 보여주는 주목할 만한 움직임입니다. 다만 2026년 11월 기준으로는 대상이 미국의 적격 소매업체를 중심으로 한 얼리 액세스 단계에 머물러 있어, 일본의 크로스보더 이커머스 사업자가 지금 바로 대응할 수 있는 상황이 아닙니다. 중요한 것은 서둘러 개별 대응에 나서는 것보다 상품 데이터를 정비하고 어느 나라에 수요가 있는지를 파악해 두는 것입니다. 정보가 자주 갱신되는 분야이므로 공식 도움말과 개발자용 페이지를 정기적으로 확인하는 자세도 빼놓을 수 없습니다.

Leap은 고객 유치까지 AI에 맡기는 크로스보더 이커머스 도구입니다. 채팅으로 말을 걸기만 하면 다국어·다통화 크로스보더 이커머스 사이트 제작부터 SEO, 뉴스레터 등 해외 고객 유치까지 진행할 수 있습니다.

## 참고 자료·출처

- [New tech and tools for retailers to succeed in an agentic shopping era - Google](https://blog.google/products/ads-commerce/agentic-commerce-ai-tools-protocol-retailers-platforms/)
- [About the Universal Commerce Protocol (UCP) and UCP-powered checkout feature on Google - Google Merchant Center Help](https://support.google.com/merchants/answer/16837055?hl=en)
- [Google's Universal Cart shopping tool launches in the US - TechCrunch](https://techcrunch.com/2026/10/15/googles-universal-cart-shopping-tool-launches-in-the-us/)
