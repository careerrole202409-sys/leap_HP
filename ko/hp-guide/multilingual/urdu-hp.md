---
layout: hp-guide-post.njk
title: "우르두어 홈페이지 제작 시 주의점·완전 가이드"
description: "RTL(오른쪽에서 왼쪽) 레이아웃의 올바른 구현, 나스탈리크 서체 설정, PTA 규제, WhatsApp Business 활용 등 파키스탄 시장을 겨냥한 우르두어 사이트의 핵심 포인트를 해설합니다."
thumbnail: https://cdn.jsdelivr.net/npm/flag-icons@7.2.3/flags/4x3/pk.svg
date: 2026-06-09
topic: multilingual
topic_label: 다국어화
locale: ko
tags: ['hp-guide']
author: Leap 편집부
author_image: https://placehold.co/100x100/e2e8f0/94a3b8?text=Leap
author_bio: "해외 비즈니스 전문가 팀"
---

## 0. 들어가며

### RTL 레이아웃과 이슬람 문화 — 우르두어 사이트의 2대 함정

"우르두어 홈페이지를 만들었는데 파키스탄 사용자들이 전혀 이용하지 않는다"는 경우에는 간과하기 쉬운 근본적인 원인이 있습니다.

가장 큰 함정은 **글자의 방향**입니다. 우르두어는 아랍 문자를 기반으로 하며 **오른쪽에서 왼쪽(RTL: Right to Left)**으로 읽고 씁니다. 일반적인 일본어·영어 사이트를 그대로 우르두어로 번역하기만 하면 글자의 흐름이 거꾸로 되어 레이아웃 전체가 무너집니다.

또한 우르두어가 주로 쓰이는 파키스탄에서는 WhatsApp과 YouTube가 압도적인 영향력을 갖고 있으며, 독자적인 모바일 문화와 이슬람 문화에 대한 배려가 사이트의 신뢰도로 직결됩니다.

이 가이드에서는 우르두어 사이트를 제대로 작동시키기 위해 반드시 필요한 기술·디자인·문화 측면의 핵심 포인트를 빠짐없이 해설합니다.

---

## 1. 인터넷 환경과 현지 규칙 파악하기

### 1-1. 나스탈리크 서체·UTF-8·dir="rtl" — 3종 세트가 가장 먼저 필요한 필수 설정

우르두어는 아랍 문자를 확장한 **나스탈리크(Nastaliq) 서체**로 표기합니다. 아랍어나 페르시아어와도 문자를 공유하지만, 우르두어 고유의 문자(ٹ·ڈ·ڑ·ں·ہ 등)가 추가되어 있어 아랍어 글꼴을 그대로 쓰면 정확하게 표시되지 않습니다.

- **문자 코드는 반드시 UTF-8로 지정:** `<meta charset="UTF-8">`가 없으면 우르두어 문자가 깨져서 표시됩니다.
- **lang 속성과 dir 속성 설정:** `<html lang="ur" dir="rtl">`로 지정하면 브라우저가 우르두어의 RTL 표시를 올바르게 인식합니다.
- **아랍어와 혼동하지 않기:** 아랍어(`lang="ar"`)와 우르두어(`lang="ur"`)는 서로 다른 언어입니다. 콘텐츠에 맞춰 올바른 lang 속성을 구분해서 사용하세요.

**주의:** 기계 번역 도구로 우르두어로 변환하면 문법상의 격변화나 경어 표현에서 오류가 자주 발생합니다. 특히 비즈니스용 정중한 표현은 원어민의 확인이 필수입니다.

### 1-2. RTL 레이아웃 전체 반전 — 텍스트만 바꿔서는 무너진다

우르두어 사이트에서 가장 간과하기 쉬운 기술적 문제가 **RTL(오른쪽에서 왼쪽) 레이아웃**의 구현입니다. 텍스트의 방향만 바꾸는 것이 아니라 페이지 전체의 구조를 반전시켜야 합니다.

**자주 있는 구현 실수:**

- `direction: rtl;`을 텍스트에만 지정하여 내비게이션이나 여백(padding/margin)의 좌우가 반전되지 않은 채로 남아 있음
- 아이콘이나 화살표(→)가 LTR 방향 그대로 쓰여 RTL에서는 의미가 거꾸로 됨
- 폼의 입력란이 왼쪽 정렬 그대로여서 우르두어 문자를 입력할 때 글자가 오른쪽 끝에서 넘침

글자의 방향은 CSS가 아니라 `html` 요소의 `dir="rtl"`로 지정하고, padding·margin의 좌우도 서로 바꿉니다(2026년 11월 기준). 보다 효율적인 방법으로 CSS의 논리 속성(`margin-inline-start` 등)이나 자동으로 LTR/RTL을 전환해 주는 **RTLCSS 라이브러리**의 활용도 권장됩니다. 또한 전화번호처럼 왼쪽에서 오른쪽으로 읽는 문자열은 RTL 문장 안에서 순서가 흐트러질 수 있으므로 `dir="ltr"`을 붙인 요소로 감쌉니다(2026년 11월 기준).

### 1-3. PTA 규제와 회선 속도 대책 — 인터넷 보급률 46%의 시장

파키스탄에서는 통신·콘텐츠 규제를 담당하는 기관인 **PTA(Pakistan Telecommunication Authority)**가 웹 콘텐츠를 감시합니다. 이슬람 가치관이나 국가에 대한 비판과 관련된 콘텐츠는 규제 대상이 될 수 있습니다.

또한 파키스탄은 2025년 기준 인터넷 보급률이 약 46%로 발전 도상에 있으며, **회선 속도가 불안정한 지역도 많기** 때문에 페이지 표시 속도가 사용자 이탈률에 직접 영향을 줍니다.

**권장 대응:** 이미지는 WebP 형식으로 압축하고, 불필요한 JavaScript는 지연 로딩(Lazy Load)하는 것이 기본입니다. 서버는 일본이나 동남아시아에 있어도 문제없지만, 파키스탄에서의 접속이 빠른 CDN을 활용하고 퍼스트 뷰가 빠르게 표시되도록 최적화하세요. SSL 도입(HTTPS화)은 필수입니다.

---

## 2. 현지에서 평가받는 콘텐츠와 SEO 대책

### 2-1. "신뢰성"과 "성실함" — 이슬람 가치관에 맞춘 기업 정보 충실화

파키스탄 사용자는 웹사이트에 "신뢰성"과 "성실함"을 강하게 요구합니다. 종교적·문화적 배경에서 다음 사항이 특히 중요합니다.

- **기업 정보의 상세한 기재:** 주소, 전화번호, 담당자 이름 등을 명기하여 "실재하는 기업"임을 보여줍니다.
- **이슬람에 대한 배려:** 할랄 인증(식품·의약품 관련인 경우)과 이슬람 가치관에 어긋나지 않는 표현·이미지를 철저히 지킵니다. 피부 노출이 많은 사진이나 종교적으로 민감한 내용은 피해야 합니다.
- **실적 제시:** 이용자 수나 거래 실적을 숫자로 보여 주면 신뢰감이 높아집니다. 또한 이용자 리뷰나 추천사(후기)는 파키스탄 사용자에게 매우 효과적입니다.

### 2-2. 우르두어 롱테일 검색 급증 — hreflang과 Google 활용

파키스탄에서는 Google이 검색 엔진의 주류이며 **Google 대상 SEO 대책**이 기본입니다. 최근 우르두어 롱테일 검색이 빠르게 늘고 있어 우르두어 콘텐츠의 충실화가 집객의 열쇠를 쥐고 있습니다.

- **우르두어 키워드 조사:** 영어 키워드를 그대로 번역하는 것만으로는 부족합니다. 파키스탄 현지에서 어떤 말로 검색되는지 원어민과 함께 확인하세요.
- **hreflang 태그 설정:** 우르두어판 페이지에는 `<link rel="alternate" hreflang="ur">`을 설정하여 Google에 언어·지역 타깃을 올바르게 전달합니다.
- **Google 비즈니스 프로필 활용:** "near me(내 주변의 ○○)" 검색이 파키스탄에서 급증하고 있습니다. 비즈니스 프로필에 우르두어 정보를 등록하면 로컬 검색에서의 노출이 크게 향상됩니다.

### 2-3. pk 도메인보다 LCP 점수 우선 — Core Web Vitals 대책

파키스탄에서는 `.pk` 도메인이 현지 사용자에게 친숙함과 신뢰감을 높여 줍니다. 다만 글로벌 `.com` 도메인으로도 문제없이 운영할 수 있습니다.

중요한 것은 도메인보다 페이지 속도입니다. 파키스탄의 평균적인 모바일 회선 속도는 일본보다 느린 환경도 많아, **Core Web Vitals(특히 LCP: Largest Contentful Paint)** 점수를 의식한 최적화가 검색 순위와 직접 연결됩니다. Google Search Console에 등록하여 우르두어 사이트의 인덱스 상황을 정기적으로 확인하기를 권장합니다.

---

## 3. 우르두어 사이트의 디자인·폰트 정답

### 3-1. 녹색·흰색·금색이 메인 — 파키스탄·이슬람 문화의 컬러 설계

색은 파키스탄·이슬람 문화에서도 중요한 메시지를 지닙니다. 우르두어 사이트용 디자인에서는 다음 색의 의미를 이해해 두세요.

- **녹색(Green):** 가장 중요한 색입니다. 이슬람교의 상징색이며 파키스탄 국기에도 쓰입니다. "신앙", "번영", "평화"를 상징하며 메인 컬러로 널리 선호됩니다. 비즈니스 사이트의 포인트 컬러로 적극 활용하세요.
- **흰색(White):** 파키스탄 국기의 흰색은 "소수 민족과의 공존"을 나타내며 청결함·성실함의 상징입니다. 배경색으로 널리 쓰이며 부정적인 의미는 없습니다.
- **금색·노란색(Gold):** 고귀함과 풍요의 상징으로 선호됩니다. 녹색과 조합하면 고급스러운 인상을 연출할 수 있습니다.
- **빨간색·검은색(Red / Black):** 강조·경고 색으로 쓸 수 있지만 페이지 전체에 많이 쓰면 불길한 인상을 줄 수 있습니다. CTA 버튼 등 부분적인 사용에 그치세요.

### 3-2. Noto Nastaliq Urdu를 셀프 호스팅 — line-height 2.0~2.5가 필수

우르두어 표시에는 전용 폰트 지정이 필수입니다. 일본어·영어용 기본 폰트에서는 우르두어 문자의 합자(리거처)가 올바르게 그려지지 않아 글자가 뿔뿔이 흩어져 표시됩니다.

권장 CSS 폰트 지정:
```
font-family: "Noto Nastaliq Urdu", "Jameel Noori Nastaleeq", "Mehr Nastaliq Web", serif;
```

"Noto Nastaliq Urdu"는 Google이 개발한 오픈소스 폰트로, 웹폰트로 셀프 호스팅(자체 서버에 배치)할 수 있습니다. 우르두어 폰트는 파일 크기가 커지기 쉬우므로 사용하는 글리프만 잘라 낸 **서브셋화**를 하여 표시 속도에 미치는 영향을 최소화하세요. 또한 우르두어 텍스트는 세로 방향 문자 공간이 넓으므로 **line-height를 2.0~2.5** 정도로 넉넉하게 설정하면 읽기 쉬워집니다.

### 3-3. RTL 모바일 디자인 — 햄버거 메뉴의 위치도 오른쪽 끝으로

파키스탄에서는 스마트폰을 통한 인터넷 접속이 압도적으로 많아 **모바일 퍼스트 디자인**은 절대 조건입니다. RTL 레이아웃의 모바일 표시는 햄버거 메뉴의 위치(오른쪽 끝이 자연스럽습니다)나 스크롤 방향 등 LTR 사이트와 세부 사항이 다르므로 스마트폰에서의 동작 확인을 반드시 하세요.

디자인의 방향성으로는 단순하고 보기 쉬운 레이아웃이 선호됩니다. 글자 양이 많아지기 쉬운 우르두어 콘텐츠에서는 적절한 여백(RTL이므로 오른쪽 여백이 중심)을 확보하여 가독성을 높이는 것이 중요합니다. 또한 이슬람 문화의 관점에서 **인물 사진 선정**에는 신중을 기하고, 특히 여성의 노출이 많은 이미지는 피하도록 배려하세요.

---

## 4. 문의 채널과 SNS 활용

### 4-1. WhatsApp Business·YouTube·Facebook — 파키스탄 3대 도구

파키스탄에서는 비즈니스 문의와 상담의 대부분이 **WhatsApp**을 통해 이루어집니다. 이메일 폼보다 WhatsApp으로 직접 유도하는 쪽이 압도적으로 전환율이 높습니다.

- **WhatsApp Business:** 필수 도구입니다. 문의 페이지에는 WhatsApp Business로 바로 연결되는 링크 버튼(`https://wa.me/국가번호+전화번호`)을 눈에 띄는 곳에 설치하세요. 파키스탄의 국가번호는 **+92**입니다.
- **YouTube:** 파키스탄에서 가장 큰 도달 범위를 가진 동영상 플랫폼입니다(이용자 수 5,590만 명 이상). 제품 설명이나 브랜드 소개 동영상을 YouTube에 공개하고 사이트에 임베드하는 것이 효과적입니다.
- **Facebook:** 파키스탄 2위 SNS(이용자 수 4,940만 명 이상)입니다. 기업 공식 Facebook 페이지 링크를 설치하면 현지 사용자의 신뢰감이 높아집니다.

### 4-2. 모바일 퍼스트 + 폰트 서브셋화 — 파키스탄의 통신 사정에 대응

파키스탄은 모바일 퍼스트 사회로, PC 없이 스마트폰만으로 인터넷을 이용하는 사용자가 대다수를 차지합니다. 반응형 디자인은 필수 조건입니다.

회선 속도가 불안정한 지역도 많으므로 페이지 경량화가 특히 중요합니다. 이미지는 WebP 형식으로 압축하고, 퍼스트 뷰에서 필요한 이미지 외에는 Lazy Load로 지연 로딩하세요. 또한 우르두어 폰트를 셀프 호스팅하는 경우 폰트 파일의 서브셋화와 `font-display: swap;` 설정을 조합하면 폰트를 불러오는 동안 레이아웃이 어긋나는 것을 막을 수 있습니다.

---

## 우르두어 홈페이지를 해외용·다국어로 만들려면

우르두어 홈페이지를 해외용·다국어로 만들려면 영어판 등과 URL을 나누고, 글자 방향·숫자 표기·통관 안내를 국가에 맞게 정비합니다(2026년 11월 기준).

1. **영어판과 URL을 분리하기**: 파키스탄 헌법은 국어를 우르두어로 정하고, 전환 준비가 갖춰질 때까지 영어의 공적 사용도 인정하고 있습니다. Google은 언어별로 URL을 나누고 hreflang(언어별 페이지를 지정하는 속성)으로 표시하도록 권장합니다. 제목도 본문과 같은 언어와 문자로 씁니다.
2. **국가별 페이지 정하기**: 우르두어는 인도 헌법의 제8부칙에도 실려 있습니다. 국가에 따라 내용을 바꾼다면 파키스탄은 `ur-PK`, 인도는 `ur-IN`으로 하고, 지역을 특정할 수 없는 사람을 위한 `ur`도 준비합니다.
3. **방향은 HTML로 지정하기**: W3C(웹 표준 단체)는 방향을 CSS가 아니라 `dir` 속성으로 지정하고, 여백과 문자 정렬을 `start`·`end`로 쓰도록 권장합니다. 영어 상품명이나 전화번호는 `dir="ltr"` 요소로 감싸고, 로고나 사진은 반전하지 않습니다. 테마나 플러그인의 RTL(오른쪽에서 왼쪽) 지원도 확인합니다.
4. **숫자를 국가별로 확인하기**: 이 글을 쓰면서 Node.js 24로 1234567 인도 루피를 표시해 보니, `ur-PK`는 "₹1,234,567.00", `ur-IN`은 "₹ ۱۲٬۳۴٬۵۶۷٫۰۰"으로 숫자의 형태도 자릿수 구분도 달라졌습니다. 날짜의 숫자도 달라집니다.
5. **구매자에게 통관을 안내하기**: DHL 파키스탄에 따르면 개인 수취인에게는 신분증(CNIC) 사본 등이 필요하며 이름은 송장과 일치해야 합니다. 일본무역진흥기구(JETRO)에 따르면 관세 외에 판매세 등이 부과되며, 수입 금지·규제 품목도 있습니다.

사이트 제작과 해외 고객 유치를 함께 진행하려면 고객 유치까지 AI에 맡기는 크로스보더 이커머스 도구 Leap이 있습니다. 다만 파키스탄은 판매 지원 대상 국가가 아닙니다.

---

## 자주 묻는 질문

**Q. 파키스탄에 판매한다면 우르두어와 영어 중 어느 쪽 사이트를 준비해야 하나요?**

A. 기업 거래처를 찾는다면 영어부터 시작하고, 일반 소비자에게 판매한다면 우르두어와 영어를 모두 준비하는 것을 권장합니다. 둘 다 준비할 때는 한 페이지에 원문과 번역문을 나란히 두지 말고 URL을 나누어 본문까지 번역하세요. Google은 lang 속성이나 URL이 아니라 페이지에 표시된 내용으로 언어를 판단하기 때문입니다. 판매를 시작하기 전에 사용하는 이커머스 도구가 파키스탄 판매를 지원하는지도 확인하세요.

---

## 5. 정리와 시사점

### 우르두어 홈페이지 제작에서 성공하기 위한 체크리스트

- `<html lang="ur" dir="rtl">`을 설정하고 RTL 레이아웃을 페이지 전체에 적용했는가?
- 우르두어 지원 폰트(Noto Nastaliq Urdu 등)를 셀프 호스팅으로 지정하고 line-height를 넉넉하게 설정했는가?
- 내비게이션·여백·아이콘 등 페이지 전체 레이아웃이 RTL용으로 반전되어 있는가?
- 이슬람 문화에 대한 배려(이미지 선정·표현)를 했는가?
- hreflang 태그(`hreflang="ur"`)와 Google Search Console 설정을 했는가?
- WhatsApp Business로 바로 연결되는 링크 버튼을 눈에 띄는 곳에 설치했는가?

RTL 레이아웃 구현은 LTR 사이트와는 근본적으로 다른 설계가 필요하며 높은 기술 지식이 요구됩니다.

Leap은 고객 유치까지 AI에 맡기는 크로스보더 이커머스 도구입니다. 채팅으로 말을 걸기만 하면 다국어·다통화 크로스보더 이커머스 사이트 제작부터 SEO, 뉴스레터 등 해외 고객 유치까지 진행할 수 있습니다.

## 참고 자료·출처

- [Constitution of Pakistan (Article 251) - Constitute](https://www.constituteproject.org/constitution/Pakistan_2018?lang=en)
- [Constitution of India (Eighth Schedule) - Constitute](https://www.constituteproject.org/constitution/India_2016?lang=en)
- [Localized versions of your pages - Google Search Central](https://developers.google.com/search/docs/specialty/international/localized-versions?hl=ja)
- [Managing multi-regional and multilingual sites - Google Search Central](https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites?hl=ja)
- [Influencing your title links in Google Search - Google Search Central](https://developers.google.com/search/docs/appearance/title-link?hl=ja)
- [Structural markup and right-to-left text in HTML - W3C](https://www.w3.org/International/questions/qa-html-dir)
- [Inline markup and bidirectional text in HTML - W3C](https://www.w3.org/International/articles/inline-bidi-markup/)
- [RTL Guidelines - Firefox Source Docs (Mozilla)](https://firefox-source-docs.mozilla.org/code-quality/coding-style/rtl_guidelines.html)
- [Bidirectionality - Codex (Wikimedia)](https://doc.wikimedia.org/codex/main/style-guide/bidirectionality.html)
- [cldr-json: Urdu (India) numbers, version 47 - Unicode CLDR (GitHub)](https://github.com/unicode-org/cldr-json/tree/47.0.0/cldr-json/cldr-numbers-full/main/ur-IN)
- [Importing a Parcel in Pakistan? - DHL Pakistan](https://www.dhl.com/discover/en-pk/logistics-advice/import-export-advice/importing-a-parcel-in-pakistan-)
- [무역관리제도 | 파키스탄 - JETRO](https://www.jetro.go.jp/world/asia/pk/trade_02.html)
- [관세제도 | 파키스탄 - JETRO](https://www.jetro.go.jp/world/asia/pk/trade_03.html)
