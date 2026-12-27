---
layout: ec-guide-post.njk
title: "Shopify 차지백 대응을 AI가 작성｜새 기능의 내용과 크로스보더 이커머스 대책(2026년 11월)"
description: "Shopify는 2026년 11월 25일, 차지백 반박문을 AI가 작성하는 기능을 모든 분쟁 사유로 확대했습니다. 결제 증빙의 자동 추가, AI 경유 주문의 기록, 이의 제기 절차와 기한, 일본의 수수료 1,300엔과 손실 시산, 자동 승인 시 주의점, 크로스보더 이커머스의 차지백 대책을 공식 정보로 설명합니다."
thumbnail: https://images.unsplash.com/photo-1523995462485-3d171b5c8fa9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80
date: 2026-11-30
topic: cross-border
locale: ko
tags:
  - ec-guide
  - 크로스보더 이커머스
  - Shopify
  - 차지백
  - AI
author: Leap 편집부
author_image: https://placehold.co/100x100/e2e8f0/94a3b8?text=Leap
author_bio: 이커머스 비즈니스 전문가 팀
---

## 【1분 요약】Shopify의 차지백 대응은 어떻게 달라졌나?

Shopify는 2026년 11월 25일, 차지백(카드 소유자가 은행이나 카드사에 결제 취소를 요청하는 절차)에 대한 반박문을 AI가 작성하는 기능을 모든 분쟁 사유로 확대했습니다. 그전에는 '상품 미수령' 분쟁만 대상이었습니다.

- **AI 반박문**: 판매자가 제출한 증빙과 자동으로 들어가는 증빙을 조합해 작성됩니다. 기본값으로 켜져 있으며, 끌 수도 있습니다
- **증빙 자동 추가**: 부정 사용 분쟁에는 보안 코드·주소 대조 결과와 3D Secure(본인 인증) 기록이 들어갑니다. AI 쇼핑 어시스턴트가 한 주문에는 결제 승인 기록이 들어갑니다
- **아무것도 하지 않으면 지는 경우도 있음**: 이길 가능성이 매우 낮다고 판단된 차지백은 기한까지 대응하지 않으면 자동으로 승인됩니다
- **비용**: 일본 Shopify Payments의 수수료는 건당 1,300엔이며, 이기면 돌려받습니다
- **판매자가 준비할 것**: 구매자와 주고받은 내용, 배송 서명, 구매 당시의 상품 페이지 등입니다

본 기사에서는 Shopify의 공식 정보를 바탕으로 새 기능의 내용, 이의 제기 절차, 손실 시산, 해외 주문에서의 대책을 설명합니다. 정보는 2026년 11월 30일 시점입니다.

## 차지백이란

차지백이란 카드 소유자가 청구에 이의를 제기하고 은행이 그 결제를 취소하는 절차입니다. Shopify Payments(Shopify의 결제 서비스)에서는 분쟁이 제기된 금액과 차지백 수수료가 즉시 차감됩니다. 결과를 정하는 것은 Shopify가 아니라 구매자의 은행과 카드사입니다.

### 차지백과 문의·환불의 차이

차지백과 문의의 차이는 심사 중에 돈이 차감되는지 여부입니다. 문의는 구매자의 질문이나 우려를 받아 은행이 판매자에게 확인하는 절차입니다.

| | 차지백 | 문의 | 일반 환불 |
|---|---|---|---|
| 시작하는 사람 | 구매자(은행에 연락) | 구매자(은행에 연락) | 판매자 |
| 돈의 흐름 | 즉시 차감 | 조사 중에는 차감 없음 | 판매자가 환불 |
| 차지백 수수료 | 일본은 1,300엔 | 없음(차지백으로 넘어가면 발생) | 없음 |
| 시작된 후의 환불 | 불가능 | 전액 환불하면 차지백을 제기할 수 없음 | － |

문의 단계의 환불에 대해서는 공식 도움말의 설명이 갈립니다. 분쟁 내용이 타당하면 전액 환불할 수 있다고 하는 페이지와, '환불은 가능하지만 권장하지 않습니다'라고 하는 페이지가 있습니다. 일부만 환불하면 전액 차지백으로 번질 수 있습니다.

### 차지백이 발생하는 이유

차지백 사유로 가장 흔한 것은 부정 사용입니다. 그 밖에 기억에 없는 청구, 중복 청구, 상품 미수령, 설명과 다름, 환불 미처리, 정기 구매 취소 등이 있습니다. 도난당한 카드뿐 아니라 가족이 카드 소유자 모르게 구매한 경우에도 부정 거래로 분쟁이 제기될 수 있습니다.

## Shopify 차지백에서 2026년 11월 25일에 바뀐 4가지

Shopify의 차지백 대응에서 바뀐 것은 반박문, 결제 증빙, AI 경유 주문의 증빙, 알림의 4가지입니다.

### AI 반박문: 모든 분쟁 사유가 대상

AI 반박문은 Shopify Payments 카드 결제의 차지백과 문의에서 기본값으로 답변에 포함됩니다. 분쟁 사유 코드별로 카드사와 은행이 요구하는 내용에 답하는 형태로 작성되며, 증빙은 주장을 뒷받침하는 순서대로 제목이 붙어 나열됩니다.

사용하지 않으려면 증빙 제출 양식에서 'Shopify가 생성한 인사이트를 포함해 반증 자료를 강화(권장)' 선택을 해제합니다.

### 부정 사용 분쟁: 결제 증빙을 자동으로 추가

'본인이 승인하지 않았다'는 분쟁에서는 판매자가 찾지 않아도 다음 증빙이 자동으로 들어갑니다.

- 카드 보안 코드(CVV)와 주소 확인(AVS) 결과, 승인 번호
- 3D Secure 인증 상세 정보(구매자가 인증을 마쳤고 결과가 주장을 뒷받침하는 경우)
- 대면 결제에서는 IC 칩 데이터와 영수증
- Visa에서는 'Compelling Evidence 3.0' 조건을 충족하는, 같은 구매자의 과거 문제 없는 주문

### AI 에이전트 경유 주문: 결제 승인 기록을 추가

AI 쇼핑 어시스턴트가 대신 한 주문에서는 구매자가 설정한 지출 한도, 결제 시 결제 승인, 확인되는 경우 어시스턴트의 이름이 증빙으로 자동 추가됩니다. AI 경유 주문도 관리 화면에서는 일반 주문과 똑같이 보여서, 판매자의 기록만으로는 구매자가 무엇을 설정했는지 보여 줄 수 없었습니다.

관련해서, 2026년 11월 23일 발표에서 AI가 구매자 대신 구매할 수 있는 '에이전틱 체크아웃(agentic checkout)'을 ChatGPT에서도 쓸 수 있게 되었습니다. 조건을 충족하는 스토어에서는 일부 설정의 경우를 제외하고 기본 상태로 켜져 있습니다. 조건 중 하나는 미국 구매자에게 판매하고 있을 것이며, 스토어의 소재지는 미국 밖이어도 됩니다. 받고 싶지 않다면 ChatGPT 설정에서 끌 수 있지만, Shop 스킬이나 Shop 앱을 통한 구매는 멈추지 않으며 다른 방법도 막지 못할 수 있습니다.

### 알림: 담당 직원에게도 전달 가능

분쟁의 발생·단계 변화·승패 알림을 스토어 소유자 외에 담당 직원도 이메일·푸시 알림·관리 화면에서 받을 수 있게 되었습니다. '설정'의 '알림'에 있는 '직원 알림'에서 '주문 분쟁 업데이트'를 켭니다. 받을 수 있는 사람은 분쟁 관리 권한이 있는 직원뿐이며, 이메일 주소만 등록한 상대에게는 가지 않습니다. 기존 스토어는 소유자만 켜져 있으므로, 크로스보더 이커머스 담당자가 따로 있다면 설정을 확인합니다.

## Shopify 차지백에 이의를 제기하는 방법

Shopify 차지백에 대한 대응은 '증빙을 내고 다툰다', '동의한다', '구매자에게 철회해 달라고 한다'의 3가지입니다. 동의하면 수수료는 돌아오지 않습니다. 철회는 구매자만 할 수 있으며, 은행이 발행한 정식 철회서를 증빙으로 보냅니다. 구매자가 '철회했다'고 말해도 해결됐다고 단정할 수 없으므로 증빙은 반드시 제출합니다.

### 이의 제기 절차

이의 제기는 Shopify 관리 화면의 주문에서 합니다.

1. '주문 관리'에서 해당 주문을 열어 사유와 기한을 확인합니다
2. 차지백 배너에서 '증빙 추가'를 클릭합니다
3. 증빙 종류별로 파일을 추가하고 저장합니다
4. '지금 제출'을 누르거나 기한 당일의 자동 제출을 기다립니다

단, '이 차지백에 이의를 제기하기에는 증빙이 부족합니다'라고 표시되면 기다려도 제출되지 않습니다. 기한까지 증빙 추가, 답변 편집, 제출 중 하나를 해야 합니다.

### 기한과 파일 조건

증빙 제출 기한은 보통 분쟁이 제기된 날부터 7~21일입니다.

| 항목 | 내용(Shopify Payments, 2026년 11월 시점) |
|---|---|
| 제출 기한 | 보통 7~21일. 시각 표시가 없으면 스토어의 시간대로 당일 오후 11시 59분 |
| 제출 후 편집 | 일찍 제출하면 이후에는 편집할 수 없음 |
| 심사 | 제출 후 최대 75일 |
| 파일 | PDF·JPEG·PNG. 파일 1개와 증빙 종류별 합계는 2.5MB까지, 전체는 3.5MB까지. PDF는 50페이지 미만 |
| 넣을 수 없는 것 | 음성·동영상, 외부 링크, 전화나 이메일로 확인해 달라는 요청 |
| 판단 확정 | 불복 신청은 불가. 이긴 뒤에 은행이 같은 거래로 다시 분쟁을 제기하는 경우는 있음 |

PayPal 등 외부 결제 서비스의 분쟁은 절차와 기한이 다를 수 있습니다.

## Shopify 차지백 수수료와 손실 시산

일본 Shopify Payments의 차지백 수수료는 건당 1,300엔입니다(2026년 11월 시점). 이긴 경우에는 분쟁이 제기된 금액과 수수료가 다음 지급(Shopify의 입금) 때 돌아옵니다. 결과에 따라서는 일부만 돌아오기도 합니다. 구매자의 결제 수단 국가가 스토어와 다르면 금액이 환율의 영향을 받습니다.

다음 표는 해외 주문 1건(매출 12,000엔, 원가 4,000엔, 국제 배송비 3,000엔의 가상 예)에서 상품이 돌아오지 않을 때 손에 남는 금액을 결과별로 계산한 본 기사의 시산입니다. 결제 수수료, 관세, 환율 차이는 포함하지 않았습니다.

| 결과 | 계산 | 손에 남는 금액 |
|---|---|---|
| 이긴 경우 | 12,000엔－4,000엔－3,000엔 | 5,000엔 |
| 문의 단계에서 전액 환불 | 0엔－4,000엔－3,000엔 | －7,000엔 |
| 차지백에서 진 경우 | 0엔－4,000엔－3,000엔－1,300엔 | －8,300엔 |

이 예에서 졌을 때의 8,300엔을 만회하려면 건당 5,000엔이 남는 주문이 2건 필요합니다. 이기느냐 지느냐의 차이는 13,300엔이므로, 반박 준비는 비용을 들일 가치가 있습니다.

## 크로스보더 이커머스의 차지백 대책

크로스보더 이커머스의 차지백 대책은 수상한 주문을 발송 전에 막는 것과 배송·연락 기록을 남기는 것의 2가지가 축입니다. AI가 반박문을 써 주어도 증빙이 갖춰졌다고 반드시 이기는 것은 아니며, 은행은 구매자에게 유리한 판단을 내릴 수도 있습니다.

### 수상한 주문을 발송 전에 막기

Shopify에서는 다음 기능으로 부정 주문을 발송 전에 확인할 수 있습니다.

- **부정 분석**: 대상 카드 주문의 차지백 위험을 낮음·중간·높음으로 보여 줍니다. 위험이 높은 주문은 검증·취소·환불 중 하나로 대응합니다
- **결제 수동 확정**: 대금을 받기 전에 위험이 높은 주문을 확인할 수 있습니다
- **Shopify Flow**: 위험이 높은 주문에 자동으로 표시를 달거나 보류·취소할 수 있습니다
- **3D Secure**: Shopify Payments에서는 카드 발급사나 규제가 요구하는 경우 등에 자동으로 사용됩니다. 인증한 결제는 '승인하지 않았다'는 분쟁의 책임이 보통 카드 발급사로 넘어갑니다. 일본에서는 2025년 3월 말까지 원칙적으로 모든 EC 가맹점에 'EMV 3-D Secure' 도입이 요구되었습니다
- **주소 대조(AVS)**: 미국·영국·캐나다로 발송하는 상품은 대조에 통과한 주문만 발송하는 방안을 검토하도록 권장합니다

### 사유별로 증빙 남기기

해외 주문에서는 분쟁 사유별로 다음 기록을 남깁니다.

| 분쟁 사유 | 남겨 둘 증빙 | 발생을 막는 대책 |
|---|---|---|
| 상품 미수령 | 추적 번호, 배송 증명(서명이나 사진이 있으면 좋음), 주문 시 주소로 보낸 기록 | 배송 지연을 구매자에게 알린다. 고액 주문은 서명을 필수로 한다 |
| 설명과 다름·파손 | 구매 당시의 상품 페이지, 발송 전 사진, 주고받은 내용 | 이미지와 설명을 정확하게 하고, 운송 중 파손되지 않도록 포장한다 |
| 기억에 없음 | 구매자의 연락, 과거 주문 내역 | 명세서에 표시되는 이름을 가게 이름이나 도메인 이름으로 하고, 영수증을 보낸다 |
| 환불 미처리 | 환불 기록, 반품 추적, 환불 조건 | 반품 조건을 찾기 쉬운 곳에 표시하고 빨리 환불한다 |
| 금액이 예상과 다름 | 항목별 영수증, 결제 전 금액, 처리 시 환율 | 세금·배송비·통화 환산 조건을 먼저 보여 준다 |

관리 화면의 주문 정보와 추적 번호는 자동으로 들어가고, 일부 배송업체는 배송 사진도 들어갑니다. 그 밖의 증빙은 추적 페이지나 연락 화면을 이미지로 만들고, 날짜와 내용을 알 수 있는 설명을 붙여 가장 강력한 것을 맨 앞에 둡니다. 통관 지연 시의 연락이나 구매자의 언어로 쓴 반품 조건도 기록으로 남겨 두면 도움이 됩니다.

### 문의에 바로 답하기

문의에 빠르게 답하는 것은 차지백을 줄이는 대책의 하나입니다. 카드 네트워크는 구매자가 은행에 분쟁을 제기하기 전에 판매자와 해결을 시도하기를 상정하고 있습니다. 연락처를 알기 쉽게 하고, 언어나 시차 때문에 답변이 늦어지지 않는 체제를 만듭니다. 고객 유치까지 AI에 맡기는 크로스보더 이커머스 도구 Leap에서는 양식으로 들어온 문의를 목록으로 관리하고, 답장 작성을 AI 채팅에 맡길 수 있습니다.

## 차지백 비율이 높으면 어떻게 되나

차지백 비율이 높으면 Shopify Payments 입금의 일부가 보류되거나 분쟁에서 다툴 수 없게 되는 경우가 있습니다. 비율은 그달의 차지백 건수를 같은 달의 대상 거래 건수로 나눈 것이며, 이긴 건수도 포함됩니다.

최근 90일 비율이 1.5% 이상이 되면 '네트워크 분쟁 해결 프로그램(NDRP)'에 자동으로 등록될 수 있습니다. 등록되면 새 분쟁은 자동으로 전액 환불 처리되어 다툴 수 없고, 일본에서는 건당 1,300엔의 수수료와 입금액 10%의 보류금이 부과됩니다. 최소 주문 수에 못 미치는 판매자는 제외됩니다. 예를 들어 90일간 대상 거래가 200건이면 3건으로 1.5%에 도달하는 계산입니다.

AI 반박문으로 이길 가능성이 높아지기를 기대하기보다 분쟁 자체를 줄이는 쪽이 비율에 미치는 효과가 큽니다. 결제 서비스 전반의 선택 방법은 '[크로스보더 이커머스 결제 대행 서비스 비교](/ko/ec-guide/cross-border/cross-border-ec-payment-service-comparison/)'에서 소개합니다.

## 자주 묻는 질문

**Q. Shopify 차지백에 보상이 있나요?**

A. 일본 스토어는 Shopify의 보상 제도 'Shopify Protect'의 대상이 아닙니다. Shopify Protect는 Shop Pay를 쓰는 미국 스토어의 대상 주문을 부정 주문이나 기억에 없는 차지백으로부터 보호하는 기능입니다. 은행이 취소한 청구를 Shopify가 보상하는 일도 없습니다.

**Q. Shopify 차지백에 이의를 제기할 수 있는 기한은 언제까지인가요?**

A. 보통은 분쟁이 제기된 날부터 7~21일입니다. 관리 화면에 표시된 기한이 지나면 예외 없이 증빙을 추가할 수 없습니다.

**Q. 차지백을 받으면 매출은 어떻게 되나요?**

A. 분쟁이 제기된 금액과 수수료(일본은 건당 1,300엔)가 즉시 차감됩니다. 이기면 둘 다 돌아오고, 지면 둘 다 잃습니다.

**Q. 부정 주문을 취소하면 차지백을 반드시 막을 수 있나요?**

A. 반드시 막을 수 있는 것은 아닙니다. 취소하면 위험은 줄지만, 은행이 차지백을 신청하는 것을 막을 수는 없습니다.

**Q. 차지백을 거부할 수 있나요?**

A. 차감은 즉시 이루어지지만, 증빙을 내서 다툴 수는 있습니다. AI 반박문과 자동으로 들어가는 증빙에 더해, 구매자와 주고받은 내용 등 자신만 가진 증빙을 추가합니다.

## 정리와 시사점

Shopify의 차지백 대응은 2026년 11월 25일 업데이트로 반박문 작성이 모든 분쟁 사유에서 자동이 되었고, 결제 증빙도 자동으로 들어가게 되었습니다. AI 쇼핑 어시스턴트의 주문에도 구매자의 승인 기록이 남습니다.

자동이 된 것은 '쓰는 일'과 'Shopify가 가진 데이터를 모으는 일'입니다. 지연을 알린 연락, 구매 당시의 상품 페이지, 자동으로 들어가지 않는 배송 서명 등은 판매자가 직접 추가합니다. AI에 맡길 수 있는 부분이 늘수록, 발송과 연락의 기록을 평소에 남겨 두었는지가 차이를 만들게 됩니다.

Leap은 고객 유치까지 AI에 맡기는 크로스보더 이커머스 도구입니다. 채팅으로 말을 걸기만 하면 다국어·다통화 크로스보더 이커머스 사이트 제작부터 SEO, 뉴스레터 등 해외 고객 유치까지 진행할 수 있습니다.

## 참고 자료·출처

- [Get AI-written responses for every chargeback reason(2026년 11월 25일) - Shopify Changelog](https://changelog.shopify.com/posts/get-ai-written-responses-for-every-chargeback-reason)
- [Fraud and unauthorized chargebacks now include payment verification proof(2026년 11월 25일) - Shopify Changelog](https://changelog.shopify.com/posts/fraud-and-unauthorized-chargebacks-now-include-payment-verification-proof)
- [Get more evidence for chargebacks on Agentic orders(2026년 11월 25일) - Shopify Changelog](https://changelog.shopify.com/posts/get-more-evidence-for-chargebacks-on-agentic-orders)
- [Choose which staff get chargeback notifications(2026년 11월 25일) - Shopify Changelog](https://changelog.shopify.com/posts/choose-which-staff-get-chargeback-notifications)
- [Manage agentic checkout for ChatGPT(2026년 11월 23일) - Shopify Changelog](https://changelog.shopify.com/posts/manage-whether-ai-agents-can-buy-your-products-for-shoppers-through-chatgpt)
- [Chargeback and inquiry process - Shopify Help Center](https://help.shopify.com/en/manual/payments/chargebacks/chargeback-process)
- [Resolve a chargeback or inquiry - Shopify Help Center](https://help.shopify.com/en/manual/payments/chargebacks/resolve-chargeback)
- [Managing chargebacks in the admin - Shopify Help Center](https://help.shopify.com/en/manual/payments/chargebacks/chargebacks-in-admin)
- [Chargeback and inquiry reasons - Shopify Help Center](https://help.shopify.com/en/manual/payments/chargebacks/chargeback-reasons)
- [Preventing chargebacks and inquiries - Shopify Help Center](https://help.shopify.com/en/manual/payments/chargebacks/preventing-chargebacks)
- [Chargeback monitoring with Shopify Payments - Shopify Help Center](https://help.shopify.com/en/manual/payments/chargebacks/chargeback-monitoring)
- [Network dispute resolution programs - Shopify Help Center](https://help.shopify.com/en/manual/payments/chargebacks/network-dispute-resolution-programs)
- [Staff notifications - Shopify Help Center](https://help.shopify.com/en/manual/fulfillment/setup/notifications/staff-notifications)
- [Fraud analysis - Shopify Help Center](https://help.shopify.com/en/manual/fulfillment/managing-orders/protecting-orders/fraud-analysis)
- [Preventing fraud - Shopify Help Center](https://help.shopify.com/en/manual/payments/fraud-prevention/preventing-fraud)
- [PSD2 and 3D Secure checkout - Shopify Help Center](https://help.shopify.com/en/manual/payments/shopify-payments/transactions/psd2-and-3d-secure-checkout)
- [Selling on ChatGPT - Shopify Help Center](https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts/chatgpt)
- [카드 결제 시 본인 인증 서비스(EMV 3-D Secure) 도입 안내(일본어) - JCB](https://www.jcb.co.jp/merchant/release/emv3-dsecure.html)
