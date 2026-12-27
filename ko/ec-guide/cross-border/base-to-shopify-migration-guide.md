---
layout: ec-guide-post.njk
title: BASE에서 Shopify로 이전하기｜크로스보더 이커머스 도전과 데이터 이전 방법
description: BASE에서 Shopify로 이전해야 할 시점, 해외 판매에 꼭 필요한 Shopify 기능, 상품·고객 데이터의 CSV 이전 절차, URL 리디렉션을 통한 SEO 평가 유지, 다국어·배송 설정 시 유의점을 설명합니다.
thumbnail: https://images.unsplash.com/photo-1557838923-2985c318be48?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80
date: 2026-10-21
topic: cross-border
locale: ko
tags:
  - ec-guide
  - BASE
  - Shopify
  - 이전
  - 크로스보더 이커머스
author: Leap 편집부
author_image: https://placehold.co/100x100/e2e8f0/94a3b8?text=Leap
author_bio: 해외 비즈니스 전문가 팀
---

## 【1분 요약】이전은 시스템 이사가 아니라 크로스보더 이커머스를 갖춰 나가는 시작입니다

'BASE Shopify 이전'을 검색하는 분들 대부분은 단순한 시스템 교체 절차보다, 국내 판매에서 해외 진출로 나아가는 구체적인 길을 알고 싶어 합니다. 이 글에서는 크로스보더 이커머스로 가는 로드맵으로서 BASE에서 Shopify로 이전을 검토해야 할 시점, 해외 판매에 꼭 필요한 Shopify 기능, 상품·고객 데이터의 CSV 이전 절차, URL 리디렉션을 통한 검색 평가 유지, 그리고 이전 시 다국어·배송 설정의 유의점까지 설명합니다.

## BASE에서 Shopify로 이전해야 할 시점

BASE는 2026년 3월부터 '간편 해외 판매'를 모든 상점의 기본 기능으로 제공하고 있으며, 기본 이용료 없이 해외 고객의 주문을 받을 수 있습니다(해외에서 판매된 주문에는 주문 합계 금액(상품 대금과 일본 국내 배송비)의 5% 이용료와, 이용 중인 플랜의 신용카드 결제와 같은 수수료가 부과됩니다. 2026년 11월 기준). 즉 해외 판매를 시작하는 것만이 목적이라면 BASE 그대로도 대응할 수 있는 단계가 되었습니다.

이전을 구체적으로 검토해야 할 시점은 '해외 판매를 시험해 보는' 단계를 넘어 '해외 시장별로 가격 표시·언어·배송 경험을 세밀하게 만들고 싶다'고 느끼기 시작한 단계입니다. BASE의 기본 기능은 해외 발송과 해외 구매자 대응을 대행 사업자에게 맡기는 구조여서 가볍게 시작할 수 있는 반면, 현지 고객을 위한 가격 표시나 상품 페이지의 세부 사항까지 다듬기에는 한계가 있습니다. Shopify는 플랫폼 자체의 기본 기능으로 다국어·다통화를 지원하므로, 해외 매출이 일정 규모에 이르고 지역별 최적화에 투자할 가치가 생긴 시점이 이전을 검토하는 현실적인 기준이 됩니다.

## 해외 판매에 꼭 필요한 Shopify 기능: Shopify Markets

Shopify에서 크로스보더 이커머스에 대응할 때 중심이 되는 기능이 'Shopify Markets'입니다. Shopify 공식 사이트에 따르면, 대상 지역과 상품을 선택하기만 하면 마켓을 만들 수 있고, 각 마켓의 고객에게 보이는 화면을 미리 보면서 상품과 가격 표시를 확인할 수 있습니다. 지역 언어에 맞춰 스토어를 현지화할 수 있으며, Shopify Payments를 사용하는 경우 고객이 자국 통화로 결제하는 것도 가능합니다. 마켓별로 고유 URL을 설정할지 하위 폴더로 관리할지도 선택할 수 있어 SEO에 미치는 영향을 줄이는 운영이 가능하다고 합니다. 관세와 세제 대응으로는 마켓별 세금 설정 기능이 마련되어 있으며, 관세·수입세의 견적 금액을 결제 시점에 징수하도록 설정할 수도 있습니다(2026년 11월 기준). 다만 징수하는 것은 견적 금액이므로, 취급 상품이나 대상 국가에 따라서는 별도로 전문가에게 확인하시기를 권합니다.

## 상품·고객 데이터의 CSV 이전 절차

### 상품 데이터 이전

Shopify 공식 블로그(2020년 9월 게시)에는 'BASE 숍 정보 이전 앱'이라는 전용 앱이 소개되어 있지만, 이 앱은 현재 Shopify App Store에서 제공되지 않습니다(2026년 11월 기준). 지금 이전한다면 상품 데이터를 Shopify의 샘플 상품 CSV 형식에 맞춰 CSV 파일로 직접 가져오거나, 이전 앱 이용 또는 Shopify 파트너 의뢰를 검토합니다. 참고로 전용 앱의 기본 흐름은 다음과 같았습니다.

1. BASE 쪽 앱 기능을 사용해 숍 데이터를 CSV 파일로 다운로드한다
2. 그 CSV 파일을 형식 그대로 'BASE 숍 정보 이전 앱'에 업로드한다
3. 가져오기 버튼을 클릭해 Shopify 쪽에 데이터를 등록한다

전용 앱에서는 같은 절차로 주문 정보와 상품 카테고리도 이전할 수 있었습니다. 상품 정보만 따로 이전하는 것도 가능했지만, 재고 수량이나 배송 상태 등 일부 항목은 이전할 수 없었습니다. 또한 과거 주문 내역은 Shopify의 표준 CSV로 관리 화면에서 직접 가져올 수 없습니다. 이전하려면 이전 앱이나 API를 이용하거나 Shopify 파트너에게 의뢰합니다(2026년 11월 기준).

### 고객 데이터 이전

고객 데이터는 Shopify 공식 도움말에 따르면 Shopify 관리 화면의 'Customers(고객)'에서 'Import'를 선택해 CSV 파일을 업로드하는 방식으로 이전합니다. 이름·이메일 주소·전화번호·주소 외에 이메일 마케팅과 SMS 마케팅 수신 여부, 태그 등도 열로 지정할 수 있습니다. 이메일 주소 열은 필수이지만 값 자체는 비어 있어도 등록할 수 있습니다. 한편 'Total Spent'나 'Total Orders'와 같은 구매 이력 집계 항목은 CSV에서 고객 정보로 가져와지지 않으며, 주문 정보 자체도 이 고객 CSV로는 이전할 수 없습니다. 그리고 가장 주의할 점은 고객의 비밀번호를 CSV로 이전할 수 없다는 것입니다. 이전 후에는 기존 고객에게 새 비밀번호를 설정하도록 안내해야 합니다.

## URL 리디렉션을 통한 SEO 평가 유지

BASE에서 운영하던 숍의 URL과 Shopify로 이전한 뒤의 URL은 보통 구조가 다릅니다. 지금까지 검색엔진에서 평가받아 온 페이지의 URL이 바뀌면 그 평가가 이어지지 않아 접속이 줄어들 우려가 있습니다.

Shopify 공식 도움말에 따르면, Shopify 관리 화면의 '콘텐츠'에서 'URL redirects'를 열고 'Redirect from(원래 URL)'과 'Redirect to(전달할 URL)'를 지정하면 301 리디렉션을 설정할 수 있습니다. 설정한 리디렉션은 저장 후 바로 적용됩니다. 다만 이미 실제 페이지가 표시되는 유효한 URL에는 리디렉션을 설정할 수 없고, 전달할 수 있는 것은 오류가 나는 깨진 URL에 한한다는 점, 그리고 `/products`나 `/collections` 같은 고정 경로는 전달할 수 없다는 점에 주의해야 합니다. 만들 수 있는 리디렉션 수에는 상한(보통 10만 건)이 있으므로, 이전할 상품 페이지가 많다면 서드파티 앱 활용도 검토할 만합니다.

## 이전 시 다국어·배송 설정의 유의점

이전할 때 놓치기 쉬운 것이 다국어 대응과 배송 설정입니다. BASE의 '간편 해외 판매'에서 쓰던 해외 발송 구조는 Shopify 쪽으로 그대로 이어지지 않습니다. Shopify Markets에서 마켓과 현지화된 스토어의 URL을 새로 설정해야 합니다. 배송 설정 역시 국내 배송·해외 배송 각각의 배송 방법과 배송비를 Shopify 관리 화면에서 다시 설정하는 작업이 필요합니다. 이전 직후 숍을 공개하기 전에, 실제 해외 접속을 가정한 화면 확인과 테스트 주문을 통한 점검을 해 두시기를 권합니다.

국내 대상으로 작게 시작한 숍이 해외 진출이라는 새로운 단계에 들어설 때는, 플랫폼 이전 작업 자체보다 이전 후 다국어·다통화 대응을 어떻게 다듬어 가느냐가 장기적인 성과를 좌우합니다. 고객 유치까지 AI에 맡기는 크로스보더 이커머스 도구 Leap처럼, 언어와 진출국에 맞춘 현지화 제안과 수정을 AI에 맡길 수 있는 도구도 있습니다.

## Shopify로 이전한 뒤 해외에도 판매하려면

BASE에서 Shopify로 이전한 뒤 해외에도 판매하려면, 판매할 국가·언어·통화·관세·배송을 직접 설정하고 해외 발송과 문의 대응도 직접 마련해야 합니다(이하 2026년 11월 기준). BASE의 '간편 해외 판매'에서는 대행 사업자인 want.jp 주식회사가 해외 발송, 배송 문의, 반품·환불을 담당했기 때문입니다.

1. **판매할 국가**: '간편 해외 판매' 주문에서는 해외 구매자의 '국가명'과 '주·지역명'을 확인할 수 있습니다. 주문이 많은 국가부터 Shopify 마켓에 추가합니다. 배송지가 want.jp 주식회사이므로 구매자의 연락처는 이전할 수 없습니다.
2. **언어**: 언어를 추가해도 번역이 붙는 것은 대응하는 테마와 결제 화면뿐입니다. 상품 등은 Translate & Adapt 앱이나 외부 번역 앱으로 번역합니다.
3. **통화와 결제**: Shopify Payments로 현지 통화 결제를 받으면, 일본 스토어에서는 2%의 통화 환전 수수료가 부과되며 그만큼은 구매자에게 제시하는 가격에 포함됩니다. 판매 대상 국가에서 쓰이는 현지 결제 수단도 확인합니다.
4. **관세·수입세**: 견적 금액을 결제 시점에 징수할 수 있습니다. 징수하는 경우 상품에 HS 코드(국제 거래 품목 번호)와 원산지를 등록하고, DDP(관세 포함 조건) 배송 라벨로 발송합니다. 관세 등을 계산한 주문에는 거래 수수료(한시적으로 0.5%)가 부과됩니다.
5. **배송**: 국가나 지역 그룹별로 배송 지역과 배송비를 설정하고, 테스트 주문으로 확인합니다.
6. **세금과 규제**: 국가별 수입 금지 품목을 확인합니다. 영국에 거점이 없고 영국 소비자에게 직접 판매하는 경우, 과세 가격이 135파운드 이하이면 VAT(부가가치세)를 신고·납부합니다.

사이트 제작부터 해외 고객 유치까지 맡기고 싶다면, 고객 유치까지 AI에 맡기는 크로스보더 이커머스 도구 Leap을 사용하는 방법도 있습니다.

## 자주 묻는 질문

**Q. BASE에서 Shopify로 이전하려면 작업 기간을 어느 정도로 잡아야 하나요?**

A. 상품 수와 고객 수, 이전 후 다국어·다통화를 어디까지 다듬을지에 따라 크게 달라집니다. 'BASE 숍 정보 이전 앱'은 현재 제공되지 않으므로(2026년 11월 기준) 상품 데이터를 Shopify의 CSV 형식에 맞추는 작업이 필요합니다. 이 작업에 더해 URL 리디렉션 설정, 배송 설정 다시 하기, Shopify Markets에서의 현지화 작업까지 포함하면, 충분한 검증 기간을 확보하고 계획적으로 진행하시기를 권합니다.

**Q. 이전 후 BASE 시절의 고객은 그대로 Shopify에 로그인할 수 있나요?**

A. 할 수 없습니다. 고객 데이터는 CSV로 이전할 수 있지만 비밀번호는 이전할 수 없는 사양입니다. 이전 후 기존 고객에게 안내를 보내 새 비밀번호를 설정하도록 하는 절차가 필요합니다.

**Q. URL 리디렉션을 설정하지 않으면 어떻게 되나요?**

A. 과거 검색엔진에서 평가받던 페이지의 URL이 이전 후 존재하지 않는 페이지(오류)가 되어, 그 페이지의 검색 평가가 이어지지 않을 우려가 있습니다. 특히 검색 유입이 많았던 상품 페이지와 블로그 글의 URL은 우선적으로 리디렉션을 설정하시기를 권합니다.

**Q. BASE에서 Shopify로 이전한 뒤 해외 발송을 하려면 어떤 설정이 필요한가요?**

A. 판매할 국가를 활성화된 마켓에 넣고, 그 국가를 포함하는 배송 지역과 배송비를 설정하는 것입니다. 설정은 Shopify 관리 화면의 '설정'에서 '배송 및 배달'을 열어 진행합니다(2026년 11월 기준). 활성화된 마켓에 들어 있지 않은 국가의 구매자는 배송 지역과 배송비가 있어도 주문할 수 없습니다. 또한 BASE의 '간편 해외 판매'에서는 해외 배송 방법 설정이 필요 없었으므로, 이전 후에는 새로 설정하는 작업이 됩니다.

## 정리와 시사점

'BASE에서 Shopify로 이전한다'는 것은 단순히 시스템을 갈아타는 작업이 아니라, 국내 판매 중심의 운영에서 해외 시장별로 다듬어 가는 운영으로 사업 단계 자체를 바꾸는 의사결정입니다. CSV를 통한 데이터 이전과 URL 리디렉션 설정은 이전 작업 중에서 비교적 절차가 분명한 부분이며, 정말 중요한 것은 이전 후 Shopify Markets를 사용해 해외 고객을 위한 경험을 어디까지 다듬어 가느냐 하는, 이전 후 단계에 있습니다. 이전을 목표가 아니라 크로스보더 이커머스를 본격적으로 갖춰 나가는 출발점으로 받아들이는 것이 이전을 성공시키는 열쇠입니다.

더 알아보고 싶다면 BASE·STORES·컬러미숍·Shopify 4개 서비스를 크로스보더 이커머스 대응력이라는 기준으로 비교한 글도 참고해 보세요.

Leap은 고객 유치까지 AI에 맡기는 크로스보더 이커머스 도구입니다. 채팅으로 말을 걸기만 하면 다국어·다통화 크로스보더 이커머스 사이트 제작부터 SEO, 뉴스레터 등 해외 고객 유치까지 진행할 수 있습니다.

## 참고 자료·출처

- [BASE에서 Shopify로의 이전 방법 설명 - Shopify 공식 블로그](https://www.shopify.com/jp/blog/migrate-base-to-shopify)
- [Shopify Markets - Shopify 공식](https://www.shopify.com/jp/markets)
- [고객 가져오기 - Shopify 도움말 센터](https://help.shopify.com/ja/manual/customers/import-export-customers)
- [URL 리디렉션 관리 - Shopify 도움말 센터](https://help.shopify.com/ja/manual/online-store/menus-and-links/url-redirect)
- [다국어로 판매하기 위한 요건과 고려 사항 - Shopify 도움말 센터](https://help.shopify.com/ja/manual/international/languages/requirements)
- [Translate & Adapt 앱을 사용한 번역 추가 - Shopify 도움말 센터](https://help.shopify.com/ja/manual/international/languages/translate-adapt-app)
- [현지 통화 판매에 드는 수수료와 비용 - Shopify 도움말 센터](https://help.shopify.com/ja/manual/international/pricing/fees)
- [관세와 수입세 - Shopify 도움말 센터](https://help.shopify.com/ja/manual/international/duties-and-import-taxes)
- ['간편 해외 판매'에 대해 알려 주세요 - 도움말 | BASE](https://help.thebase.in/hc/ja/articles/52804478331929)
- [웹 호스트 이전 방법: Shopify로의 이전 절차도 설명 - Shopify 공식 블로그](https://www.shopify.com/jp/blog/migrate)
- [BASE 숍 정보 이전 앱 - Shopify App Store](https://apps.shopify.com/base?locale=ja)
- [결제 시 해외 관세 및 수입세 징수하기(영어) - Shopify 도움말 센터](https://help.shopify.com/en/manual/international/duties-and-import-taxes/charging-duties)
- [결제 시 관세 및 수입세 청구에 관한 고려 사항(영어) - Shopify 도움말 센터](https://help.shopify.com/en/manual/international/duties-and-import-taxes/considerations)
- [배송 지역과 배송료 설정(영어) - Shopify 도움말 센터](https://help.shopify.com/en/manual/fulfillment/setup/shipping-rates/setting-up-shipping-rates)
- [테스트 주문(영어) - Shopify 도움말 센터](https://help.shopify.com/en/manual/checkout-settings/test-orders)
- ['간편 해외 판매' 주문을 확인하고 발송하는 방법을 알려 주세요 - 도움말 | BASE](https://help.thebase.in/hc/ja/articles/52804505173657)
- ['BASE', 3월 18일부터 '간편 해외 판매'를 기본 기능으로 - 넷숍 담당자 포럼(PR TIMES)](https://netshop.impress.co.jp/r/prtimes/items/000000288.000030814)
- [Shopify로 해외 발송하는 방법과 추천 앱 - Shopify 공식 블로그](https://www.shopify.com/jp/blog/apps-for-crossborder-ec)
- [크로스보더 이커머스 시작하는 법과 Shopify로 해외 판매를 시작하는 방법 - Shopify 공식 블로그](https://www.shopify.com/jp/blog/how-to-start-ekkyoec)
- [크로스보더 이커머스 판매의 VAT: EU·영국 대상 수출 - 일본무역진흥기구(JETRO)](https://www.jetro.go.jp/world/qa/F-220812.html)
