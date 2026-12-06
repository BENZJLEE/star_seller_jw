/* ==========================================================================
   이달의 가격 · 할인 데이터
   --------------------------------------------------------------------------
   매월 이 파일만 바꾸면 첫 화면 할인 카드와 전체 가격표가 함께 바뀝니다.

   ※ 고객에게 안내 가능한 내용만 입력하세요.
     영업사원 · 회사 내부용 프로그램은 절대 넣지 마세요.

   항목 설명
     my        연식 ("MY26", "MY27")
     cls       가격표 탭 구분 (아래 CLASSES 중 하나)
     name      모델명
     msrp      권장소비자가격 (부가세 포함, 개별소비세 5%, 원 단위)
     cash      기본 현금 할인율 (%)            없으면 0
     cashWon   정액 할인 (원)                   예) 1000000  (100만원)
     mbf       벤츠파이낸셜 이용 시 추가 할인율 (%)  없으면 생략
     mbfNote   MBF 할인 조건 설명 (생략 시 "벤츠파이낸셜 이용 시")
     free      무이자 할부 안내 (예: "24개월 무이자")
     down      무이자 할부에 필요한 선수금 비율(%). 생략하면 위 freeDown 값 사용
     badge     카드 위 강조 문구 (예: "11월 할인 상향")
     guide     차량 가이드 모델 id (상담 폼 관심 차량 자동 선택용, 선택)
     note      기타 안내
   extras 의 until: "2026-11-30" 처럼 적으면 그 날짜가 지나면 자동으로 숨겨집니다.
     msrp 를 0 으로 두면 가격은 "상담 시 안내", 할인율만 표시됩니다.

   최종가 = (권장소비자가격 ÷ 1.1) × (1 − 현금할인 − MBF할인) × 1.1 − 정액할인, 만원 미만 절사 (딜러 견적 방식)
   ========================================================================== */

window.PRICING = {
  month: "2026년 12월",
  period: "2026년 12월 1일 ~ 12월 31일",
  priceListDate: "2026년 11월 16일",

  /* 무이자 할부에 필요한 선수금 비율(%). 모델마다 다르면 그 줄에 down: 75 처럼 따로 적습니다. */
  freeDown: 65,

  CLASSES: ["A · CLA · GLA · GLB", "C-Class", "E-Class", "S-Class", "CLE · SL · AMG GT", "GLC", "GLE · GLS", "G-Class", "V-Class", "EQ · Electric"],

  /* 첫 화면 '이달의 조건' 카드에 보여줄 모델 (아래 items 의 my + name 과 정확히 일치) */
  featured: [
    "MY26 E 200 EXCLUSIVE",
    "MY26 E 200 AMG Line",
    "MY26 GLE 450 4MATIC AMG Line",
    "MY26 GLB 250 4MATIC",
    "MY26 GLC 300 4MATIC AVANTGARDE",
    "MY27 E 300 4MATIC EXCLUSIVE"
  ],

  /* 첫 화면 '이달의 별' — 이달 핵심 조건 차종 (첫 화면에서 돌아가며 보여주고, 바로 아래 카드로도 보여줍니다)
     rate  : 총 할인율 (%)          rateText : 할인 구성 설명
     quote : 할부 견적 예시 (없으면 생략) — down 선수금, months 기간, apr 금리, monthly 월 납입금, reg 등록비용
     free / down : 견적 예시가 없을 때 보여줄 무이자 조건과 선수금 비율(%) (없으면 생략)
     ※ 12월은 이달 판매가 열리는 물량이 많은 차종 위주로 골랐습니다.
     ※ 견적 예시(quote)는 11월 견적서 기준입니다. 12월 견적서가 나오면 숫자를 바꿔 주세요. */
  specials: [
    { my: "MY26", name: "GLE 450 4MATIC Coupé AMG Line", msrp: 142500000, rate: 20, minusWon: 1400000, badge: "블랙 · 블랙 시트 한정 재고",
      rateText: "할인 15% + 한정 재고 1% + 개소세 인하분 140만원 + 벤츠파이낸셜 4%", guide: "gle", image: "assets/images/gle-coupe-my26-black.jpg",
      quote: { downRate: 57, down: 64182000, months: 24, apr: 0, monthly: 2017410, reg: 8719490 } },   // 12월 견적서
    { my: "MY27", name: "E 200 EXCLUSIVE", msrp: 77500000, rate: 18, rateText: "할인 14% + 벤츠파이낸셜 4%", guide: "e-class",
      quote: { est: true, downRate: 75, down: 47662500, months: 24, apr: 0, monthly: 661979 } },   // 예상 견적 (선수금 75% 기준 계산, 견적서 나오면 교체)
    { my: "MY27", name: "E 200 AMG Line", msrp: 81000000, rate: 17, rateText: "할인 14% + 벤츠파이낸셜 3%", guide: "e-class",
      quote: { est: true, downRate: 75, down: 50422500, months: 24, apr: 0, monthly: 700313 } },   // 예상 견적 (선수금 75% 기준 계산, 견적서 나오면 교체)
    { my: "MY27", name: "E 300 4MATIC EXCLUSIVE", msrp: 94800000, rate: 14, rateText: "할인 10% + 벤츠파이낸셜 4%", guide: "e-class",
      quote: { downRate: 64, down: 52172800, months: 24, apr: 0, monthly: 1222800, reg: 6038360 } },
    { my: "MY27", name: "E 300 4MATIC AMG Line", msrp: 100100000, rate: 14, rateText: "할인 10% + 벤츠파이낸셜 4%", guide: "e-class",
      quote: { downRate: 64, down: 55091200, months: 24, apr: 0, monthly: 1291200, reg: 6371660 } },
    { my: "MY27", name: "GLC 300 4MATIC Coupé AVANTGARDE", msrp: 86600000, rate: 12, rateText: "할인 11% + 벤츠파이낸셜 1%", guide: "glc",
      quote: { downRate: 70, down: 53340000, months: 24, apr: 0, monthly: 952500, reg: 5594110 } },
    { my: "MY27", name: "GLC 300 4MATIC Coupé AMG Line", msrp: 97900000, rate: 12, rateText: "할인 11% + 벤츠파이낸셜 1%", guide: "glc",
      quote: { downRate: 70, down: 60305000, months: 24, apr: 0, monthly: 1076870, reg: 6314120 } },
    { my: "MY26", name: "GLE 450 4MATIC Coupé AMG Line", msrp: 142500000, rate: 19, price: 115430000, badge: "화이트 · 블랙 시트 재고",
      rateText: "할인 15% + 벤츠파이낸셜 4%", guide: "gle", image: "assets/images/gle-coupe-my26-white.jpg",
      quote: { downRate: 58, down: 66949400, months: 24, apr: 0, monthly: 2020020, reg: 8936620 } },   // 12월 견적서 (실판매가 115,430,000원)
    { my: "MY27", name: "GLE 450 4MATIC AMG Line", msrp: 136700000, rate: 5, rateText: "할인 5% · 신형 GLE", guide: "gle" }
  ],

  /* 모든 고객에게 공통으로 안내 가능한 추가 혜택 */
  extras: [
    { title: "재구매 고객", desc: "메르세데스-벤츠 보유(최근 3개월 내) 고객이 신차 구매 시 모델에 따라 +1~2% 추가 할인. 가족 명의 차량도 범위에 따라 인정됩니다." },
    { title: "트레이드인", desc: "타던 벤츠를 공식 인증중고차로 매각하면 +1% 추가 할인 (6년 · 15만 km 미만 등 조건, V-Class 제외)." },
    { title: "타 브랜드 고객", desc: "BMW(MINI 제외) · Audi · Genesis · Volvo · Porsche · Land Rover · Lexus 보유 고객이 GLC · GLE 구매 시 +1% 추가 할인. 마이바흐 S 680 · GLS 600 · EQS 680 SUV는 롤스로이스 · 벤틀리 보유 고객까지 +7%, 신형 S-Class는 +2% + 보증연장 +1년 / 3만 km. V-Class는 카니발(하이리무진 포함) · 알파드 · 시에나 · 렉서스 LM 보유 시 +2%(사전계약 고객 +3%)." },
    { title: "빠른 결정 고객 사은품", desc: "계약금 입금 후 7일 이내 잔금 완납 시 골프백 · 보스턴백 · 캠핑 체어 등 사은품 1종 (G-Class · V-Class 제외)." },
    { title: "AMG 최대 48개월 무이자", desc: "AMG GLB 35 · E 53 · S 63 · GLE 53 · GLS 63 · G 63은 24 · 36 · 48개월 무이자 할부, 일반 할부도 연 3%대(3.16~3.57%) 저금리." },
    { title: "벤츠 장기렌트 추가 할인", desc: "벤츠 장기렌트(MBMK) 이용 시 추가 현금 할인: C 200 · GLB 250 5%, E 200 · E 300 4%(26년식 E 200 EXCLUSIVE 5%), S 450 6%, GLC 300 4%, GLE 450 5%(쿠페 4%), GLA · A 45 4%, EQE · EQS 1%, V-Class 2%." },
    { title: "신형 전기차 100만원 할인", desc: "CLA electric(전 트림) · GLB 250+ electric 구매 시 100만원 현금 할인." },
    { title: "전기차 보증연장", desc: "EQA · EQB · EQE · EQS · GLB 전기차 구매 시 보증기간 +2년 / +7만 km (CLA · GLC 전기차 제외)." },
    { title: "KB · 하나캐피탈 고잔가 리스", desc: "12월 31일까지 GLE · GLS 전 모델, E 200, GLB 250 · AMG GLB 35, AMG E 53 · S 63, 마이바흐 GLS 600, MY27 E 300 · GLC(전체 재고)는 잔존가치를 높게 잡은 운용리스로 월 리스료를 낮출 수 있습니다. 이 상품은 일반 할인 대신 전용 할인율이 적용됩니다." },
    { title: "S-Class 재구매+", desc: "E-Class 이상 보유 고객이 신형 S-Class 구매 시 구매 횟수에 따라 재구매 할인 + 보증연장 최대 2년 / 7만 km." },
    { title: "S-Class → The New S-Class", desc: "S-Class 보유 고객이 신형 S-Class로 바꾸시면 재구매 할인 2% + 취득세 지원 4% + 특별 트레이드인 3%로 최대 9%(12월부터 전체 재고). 주유 바우처 50만원, 재구매 전용 24개월 무이자 · 저금리 금융, 운용리스 · 장기렌트 이용 시 여행상품권 100만원." },
    { title: "GLC 전기차 우선 배정", desc: "12월 31일까지 GLC(가솔린 · 디젤) 또는 GLB 전기차를 출고하시면, 2027년 GLC 전기차를 원하시는 시기에 우선 배정받을 수 있습니다." },
    { title: "MY27 E 300 저금리", desc: "MY27 E 300 벤츠파이낸셜 저금리 할부 연 5.23% · 24개월 무이자 · 저금리 리스. 12월부터 할인 10% + 벤츠파이낸셜 4%가 전체 재고에 적용됩니다." },
    { title: "Mercedes-Maybach 고객", desc: "11~12월 마이바흐 구매 고객 전원 뮤지컬 〈오페라의 유령〉 프리미엄석 2매, 100명 추첨 한국여자오픈 코스 라운딩. 마이바흐 EQS SUV는 재구매 +9% · 타 프리미엄 브랜드 보유 +7% 추가 할인." }
  ],

  items: [
    /* ---------- A · CLA · GLA · GLB ---------- */
    { my: "MY26", cls: "A · CLA · GLA · GLB", name: "A 220", msrp: 48700000, cash: 10 },
    { my: "MY26", cls: "A · CLA · GLA · GLB", name: "Mercedes-AMG A 45 S 4MATIC+", msrp: 81400000, cash: 7, mbf: 4 },
    { my: "MY26", cls: "A · CLA · GLA · GLB", name: "CLA 250 4MATIC AMG Line", msrp: 64500000, cash: 7 },
    { my: "MY26", cls: "A · CLA · GLA · GLB", name: "Mercedes-AMG CLA 45 S 4MATIC+", msrp: 91800000, cash: 5 },
    { my: "MY26", cls: "A · CLA · GLA · GLB", name: "GLA 250 4MATIC AMG Line", msrp: 70000000, cash: 9, mbf: 4 },
    { my: "MY27", cls: "A · CLA · GLA · GLB", name: "GLA 250 4MATIC AMG Line", msrp: 70800000, cash: 9, mbf: 4 },
    { my: "MY26", cls: "A · CLA · GLA · GLB", name: "GLB 250 4MATIC", msrp: 72000000, cash: 13, mbf: 5, badge: "12월 금융 할인 +5%", guide: "glb" },
    { my: "MY26", cls: "A · CLA · GLA · GLB", name: "Mercedes-AMG GLB 35 4MATIC", msrp: 79500000, cash: 9, mbf: 4, free: "24/36/48개월 무이자", badge: "AMG 최대 48개월 무이자", guide: "glb" },
    { my: "MY27", cls: "A · CLA · GLA · GLB", name: "CLA 220", msrp: 59900000, cash: 0, badge: "신규 출시" },
    { my: "MY27", cls: "A · CLA · GLA · GLB", name: "CLA 220 AMG Line", msrp: 62900000, cash: 0, badge: "신규 출시" },

    /* ---------- C-Class ---------- */
    { my: "MY26", cls: "C-Class", name: "C 200 AVANTGARDE", msrp: 65100000, cash: 10, mbf: 5, guide: "c-class" },
    { my: "MY26", cls: "C-Class", name: "C 200 AMG Line", msrp: 68300000, cash: 10, mbf: 5, guide: "c-class" },
    { my: "MY26", cls: "C-Class", name: "C 200 Special Edition", msrp: 66300000, cash: 10, mbf: 5, guide: "c-class" },

    /* ---------- E-Class ---------- */
    { my: "MY26", cls: "E-Class", name: "E 200 AVANTGARDE", msrp: 77500000, cash: 16, guide: "e-class" },
    { my: "MY26", cls: "E-Class", name: "E 200 EXCLUSIVE", msrp: 77500000, cash: 15, mbf: 5, free: "24개월 무이자", down: 75, guide: "e-class" },
    { my: "MY26", cls: "E-Class", name: "E 200 AMG Line", msrp: 81000000, cash: 15, mbf: 4, free: "24개월 무이자", down: 75, guide: "e-class" },
    { my: "MY26", cls: "E-Class", name: "E 220 d 4MATIC EXCLUSIVE", msrp: 87200000, cash: 12, guide: "e-class" },
    { my: "MY26", cls: "E-Class", name: "E 300 4MATIC EXCLUSIVE", msrp: 94800000, cash: 10, mbf: 4, free: "24개월 무이자", guide: "e-class" },
    { my: "MY26", cls: "E-Class", name: "E 300 4MATIC AMG Line", msrp: 99000000, cash: 10, mbf: 4, free: "24개월 무이자", guide: "e-class" },
    { my: "MY26", cls: "E-Class", name: "E 350 e 4MATIC EXCLUSIVE", msrp: 100000000, cash: 14, guide: "e-class" },
    { my: "MY26", cls: "E-Class", name: "E 450 4MATIC AMG Line", msrp: 116000000, cash: 11, guide: "e-class" },
    { my: "MY26", cls: "E-Class", name: "E 450 4MATIC EXCLUSIVE", msrp: 129600000, cash: 11, guide: "e-class" },
    { my: "MY26", cls: "E-Class", name: "Mercedes-AMG E 53 HYBRID 4MATIC+", msrp: 148400000, cash: 10, free: "24/36/48개월 무이자", badge: "AMG 최대 48개월 무이자", guide: "amg-e" },
    { my: "MY27", cls: "E-Class", name: "E 200 EXCLUSIVE", msrp: 77500000, cash: 14, mbf: 4, free: "24개월 무이자", down: 75, badge: "무이자 할부", guide: "e-class" },
    { my: "MY27", cls: "E-Class", name: "E 200 AMG Line", msrp: 81000000, cash: 14, mbf: 3, free: "24개월 무이자", down: 75, badge: "무이자 할부", guide: "e-class" },
    { my: "MY27", cls: "E-Class", name: "E 300 4MATIC EXCLUSIVE", msrp: 94800000, cash: 10, mbf: 4, free: "24개월 무이자", down: 64, badge: "12월 할인 10% 상향", guide: "e-class" },
    { my: "MY27", cls: "E-Class", name: "E 300 4MATIC AMG Line", msrp: 100100000, cash: 10, mbf: 4, free: "24개월 무이자", down: 64, badge: "12월 할인 10% 상향", guide: "e-class" },
    { my: "MY27", cls: "E-Class", name: "E 450 4MATIC AMG Line", msrp: 117200000, cash: 10, guide: "e-class" },
    { my: "MY27", cls: "E-Class", name: "E 450 4MATIC EXCLUSIVE", msrp: 129500000, cash: 10, guide: "e-class" },

    /* ---------- S-Class ---------- */
    { my: "MY26", cls: "S-Class", name: "S 350 d 4MATIC", msrp: 155000000, cash: 10, guide: "s-class" },
    { my: "MY26", cls: "S-Class", name: "S 450 4MATIC", msrp: 162000000, cash: 7, mbf: 4, mbfNote: "벤츠파이낸셜 할부 시 (운용리스 이용 시 +6%)", free: "24개월 무이자", guide: "s-class" },
    { my: "MY26", cls: "S-Class", name: "S 450 4MATIC Long", msrp: 195000000, cash: 10, guide: "s-class" },
    { my: "MY26", cls: "S-Class", name: "S 500 4MATIC Long", msrp: 217000000, cash: 10, guide: "s-class" },
    { my: "MY26", cls: "S-Class", name: "S 580 4MATIC Long", msrp: 260000000, cash: 10, guide: "s-class" },
    { my: "MY26", cls: "S-Class", name: "Mercedes-AMG S 63 E Performance", msrp: 299000000, cash: 10, free: "24/36/48개월 무이자", badge: "AMG 최대 48개월 무이자", guide: "s-class" },
    { my: "MY26", cls: "S-Class", name: "Mercedes-Maybach S 580", msrp: 317000000, cash: 9, mbf: 2, mbfNote: "벤츠파이낸셜 운용리스 이용 시", guide: "s-class" },
    { my: "MY26", cls: "S-Class", name: "Mercedes-Maybach S 680", msrp: 403000000, cash: 9, mbf: 2, mbfNote: "벤츠파이낸셜 운용리스 이용 시", note: "재구매 시 +9%", guide: "s-class" },
    { my: "MY27", cls: "S-Class", name: "S 350 d 4MATIC", msrp: 154000000, cash: 0, badge: "The New S-Class", note: "S-Class 재구매(K2K) 시 24개월 무이자 · 재구매+ 혜택 대상", guide: "s-class" },
    { my: "MY27", cls: "S-Class", name: "S 450 4MATIC", msrp: 162400000, cash: 0, badge: "The New S-Class", note: "S-Class 재구매(K2K) 시 24개월 무이자 · 재구매+ 혜택 대상", guide: "s-class" },
    { my: "MY27", cls: "S-Class", name: "S 450 4MATIC Long Exclusive", msrp: 175400000, cash: 0, badge: "The New S-Class", note: "S-Class 재구매(K2K) 시 24개월 무이자 · 재구매+ 혜택 대상", guide: "s-class" },
    { my: "MY27", cls: "S-Class", name: "S 450 4MATIC Long AMG Line", msrp: 195400000, cash: 0, badge: "The New S-Class", note: "S-Class 재구매(K2K) 시 24개월 무이자 · 재구매+ 혜택 대상", guide: "s-class" },
    { my: "MY27", cls: "S-Class", name: "S 500 4MATIC Long", msrp: 220000000, cash: 0, badge: "The New S-Class", note: "S-Class 재구매(K2K) 시 24개월 무이자 · 재구매+ 혜택 대상", guide: "s-class" },
    { my: "MY27", cls: "S-Class", name: "S 580 4MATIC Long", msrp: 270000000, cash: 0, badge: "The New S-Class", note: "S-Class 재구매(K2K) 시 24개월 무이자 · 재구매+ 혜택 대상", guide: "s-class" },
    { my: "MY27", cls: "S-Class", name: "Mercedes-Maybach S 580", msrp: 317000000, cash: 0, note: "S-Class 재구매(K2K) 시 24개월 무이자 · 재구매+ 혜택 대상", guide: "s-class" },
    { my: "MY27", cls: "S-Class", name: "Mercedes-Maybach S 680", msrp: 407000000, cash: 0, note: "S-Class 재구매(K2K) 시 24개월 무이자 · 재구매+ 혜택 대상", guide: "s-class" },

    /* ---------- CLE · SL · AMG GT ---------- */
    { my: "MY26", cls: "CLE · SL · AMG GT", name: "CLE 200 Coupé AMG Line", msrp: 76700000, cash: 5 },
    { my: "MY26", cls: "CLE · SL · AMG GT", name: "CLE 450 4MATIC Coupé AMG Line", msrp: 99700000, cash: 9 },
    { my: "MY26", cls: "CLE · SL · AMG GT", name: "Mercedes-AMG CLE 53 4MATIC+ Coupé", msrp: 109100000, cash: 3 },
    { my: "MY26", cls: "CLE · SL · AMG GT", name: "CLE 200 Cabriolet AMG Line", msrp: 83100000, cash: 4 },
    { my: "MY26", cls: "CLE · SL · AMG GT", name: "CLE 450 4MATIC Cabriolet AMG Line", msrp: 104000000, cash: 6 },
    { my: "MY26", cls: "CLE · SL · AMG GT", name: "Mercedes-AMG CLE 53 4MATIC+ Cabriolet", msrp: 115000000, cash: 3 },
    { my: "MY27", cls: "CLE · SL · AMG GT", name: "CLE 200 Coupé", msrp: 77600000, cash: 2 },
    { my: "MY27", cls: "CLE · SL · AMG GT", name: "CLE 450 4MATIC Coupé", msrp: 100800000, cash: 2 },
    { my: "MY27", cls: "CLE · SL · AMG GT", name: "Mercedes-AMG CLE 53 4MATIC+ Coupé", msrp: 110600000, cash: 2 },
    { my: "MY27", cls: "CLE · SL · AMG GT", name: "CLE 200 Cabriolet", msrp: 84100000, cash: 2 },
    { my: "MY27", cls: "CLE · SL · AMG GT", name: "CLE 450 4MATIC Cabriolet", msrp: 105200000, cash: 2 },
    { my: "MY27", cls: "CLE · SL · AMG GT", name: "Mercedes-AMG CLE 53 4MATIC+ Cabriolet", msrp: 116600000, cash: 2 },
    { my: "MY26", cls: "CLE · SL · AMG GT", name: "Mercedes-AMG SL 43", msrp: 160000000, cash: 9 },
    { my: "MY26", cls: "CLE · SL · AMG GT", name: "Mercedes-AMG SL 63 4MATIC+", msrp: 250000000, cash: 9 },
    { my: "MY26", cls: "CLE · SL · AMG GT", name: "Mercedes-Maybach SL 680", msrp: 344000000, cash: 2 },
    { my: "MY27", cls: "CLE · SL · AMG GT", name: "Mercedes-AMG SL 43", msrp: 161800000, cash: 8 },
    { my: "MY26", cls: "CLE · SL · AMG GT", name: "Mercedes-AMG GT 55 4MATIC+", msrp: 210000000, cash: 3, guide: "amg-gt" },
    { my: "MY26", cls: "CLE · SL · AMG GT", name: "Mercedes-AMG GT 63 S E Performance", msrp: 280000000, cash: 4, guide: "amg-gt" },
    { my: "MY26", cls: "CLE · SL · AMG GT", name: "Mercedes-AMG GT 43 4MATIC+ 4-Door Coupé", msrp: 164000000, cash: 9, guide: "amg-gt" },
    { my: "MY27", cls: "CLE · SL · AMG GT", name: "Mercedes-AMG GT 43", msrp: 149500000, cash: 8, guide: "amg-gt" },
    { my: "MY27", cls: "CLE · SL · AMG GT", name: "Mercedes-AMG GT 55 4MATIC+", msrp: 212600000, cash: 2, guide: "amg-gt" },

    /* ---------- GLC ---------- */
    { my: "MY26", cls: "GLC", name: "GLC 220 d 4MATIC", msrp: 82200000, cash: 10, note: "GLC 전기차 2027년 우선 배정권", guide: "glc" },
    { my: "MY26", cls: "GLC", name: "GLC 300 4MATIC AVANTGARDE", msrp: 82500000, cash: 7, mbf: 4, free: "24개월 무이자", note: "GLC 전기차 2027년 우선 배정권", guide: "glc" },
    { my: "MY26", cls: "GLC", name: "GLC 300 4MATIC AMG Line", msrp: 92500000, cash: 12, mbf: 4, free: "24개월 무이자", note: "GLC 전기차 2027년 우선 배정권", guide: "glc" },
    { my: "MY26", cls: "GLC", name: "Mercedes-AMG GLC 43 4MATIC", msrp: 103600000, cash: 7, note: "GLC 전기차 2027년 우선 배정권", guide: "glc" },
    { my: "MY26", cls: "GLC", name: "GLC 300 4MATIC Coupé AVANTGARDE", msrp: 86600000, cash: 7, mbf: 4, free: "24개월 무이자", note: "GLC 전기차 2027년 우선 배정권", guide: "glc" },
    { my: "MY26", cls: "GLC", name: "GLC 300 4MATIC Coupé AMG Line", msrp: 96900000, cash: 9, mbf: 4, free: "24개월 무이자", note: "GLC 전기차 2027년 우선 배정권", guide: "glc" },
    { my: "MY26", cls: "GLC", name: "Mercedes-AMG GLC 43 4MATIC Coupé", msrp: 108300000, cash: 3, note: "GLC 전기차 2027년 우선 배정권", guide: "glc" },
    { my: "MY27", cls: "GLC", name: "GLC 300 4MATIC", msrp: 77000000, cash: 11, mbf: 1, badge: "12월 할인 11% 상향", note: "GLC 전기차 2027년 우선 배정권", guide: "glc" },
    { my: "MY27", cls: "GLC", name: "GLC 300 4MATIC AVANTGARDE", msrp: 82500000, cash: 11, mbf: 1, badge: "12월 할인 11% 상향", note: "GLC 전기차 2027년 우선 배정권", guide: "glc" },
    { my: "MY27", cls: "GLC", name: "GLC 300 4MATIC AMG Line", msrp: 95500000, cash: 11, mbf: 1, badge: "12월 할인 11% 상향", note: "GLC 전기차 2027년 우선 배정권", guide: "glc" },
    { my: "MY27", cls: "GLC", name: "GLC 300 4MATIC Coupé AVANTGARDE", msrp: 86600000, cash: 11, mbf: 1, free: "24개월 무이자", badge: "12월 할인 11% 상향", guide: "glc" },
    { my: "MY27", cls: "GLC", name: "GLC 300 4MATIC Coupé AMG Line", msrp: 97900000, cash: 11, mbf: 1, free: "24개월 무이자", badge: "12월 할인 11% 상향", guide: "glc" },

    /* ---------- GLE · GLS ---------- */
    { my: "MY26", cls: "GLE · GLS", name: "GLE 300 d 4MATIC", msrp: 119200000, cash: 8, guide: "gle" },
    { my: "MY26", cls: "GLE · GLS", name: "GLE 350 4MATIC", msrp: 118000000, cash: 14, free: "24개월 무이자", badge: "12월 할인 14% 상향", guide: "gle" },
    { my: "MY26", cls: "GLE · GLS", name: "GLE 450 4MATIC", msrp: 129000000, cash: 12, mbf: 5, badge: "12월 금융 할인 +5%", guide: "gle" },
    { my: "MY26", cls: "GLE · GLS", name: "GLE 450 4MATIC AMG Line", msrp: 139000000, cash: 12, mbf: 5, badge: "12월 금융 할인 +5%", guide: "gle" },
    { my: "MY26", cls: "GLE · GLS", name: "Mercedes-AMG GLE 53 4MATIC+", msrp: 166000000, cash: 14, free: "24/36/48개월 무이자", badge: "AMG 최대 48개월 무이자", guide: "gle" },
    { my: "MY26", cls: "GLE · GLS", name: "GLE 450 d 4MATIC Coupé AMG Line", msrp: 134000000, cash: 19, free: "24개월 무이자", badge: "12월 할인 19% 상향", guide: "gle" },
    { my: "MY26", cls: "GLE · GLS", name: "GLE 450 4MATIC Coupé AMG Line", msrp: 142500000, cash: 15, mbf: 4, price: 115430000, free: "24개월 무이자", guide: "gle" },
    { my: "MY26", cls: "GLE · GLS", name: "Mercedes-AMG GLE 53 4MATIC+ Coupé", msrp: 170000000, cash: 14, free: "24/36/48개월 무이자", badge: "AMG 최대 48개월 무이자", guide: "gle" },
    { my: "MY26", cls: "GLE · GLS", name: "GLS 450 4MATIC AMG Line Premium", msrp: 158500000, cash: 12, free: "24개월 무이자", badge: "12월 할인 12% 상향", guide: "gls" },
    { my: "MY26", cls: "GLE · GLS", name: "GLS 580 4MATIC AMG Line", msrp: 193400000, cash: 13, free: "24개월 무이자", badge: "12월 할인 13% 상향", guide: "gls" },
    { my: "MY26", cls: "GLE · GLS", name: "Mercedes-AMG GLS 63 4MATIC+", msrp: 210000000, cash: 5, free: "24/36/48개월 무이자", badge: "AMG 최대 48개월 무이자", guide: "gls" },
    { my: "MY26", cls: "GLE · GLS", name: "Mercedes-Maybach GLS 600", msrp: 295000000, cash: 9, free: "24개월 무이자", note: "재구매 시 +9% / 타 프리미엄 브랜드 보유 시 +7%", guide: "gls" },
    { my: "MY26", cls: "GLE · GLS", name: "Mercedes-Maybach GLS 600 MANUFAKTUR", msrp: 337000000, cash: 9, free: "24개월 무이자", note: "재구매 시 +9% / 타 프리미엄 브랜드 보유 시 +7%", guide: "gls" },
    { my: "MY27", cls: "GLE · GLS", name: "GLE 450 4MATIC AMG Line", msrp: 136700000, cash: 5, badge: "신형 GLE 5% 할인 신설", guide: "gle" },
    { my: "MY27", cls: "GLE · GLS", name: "GLE 450 4MATIC Coupé", msrp: 140800000, cash: 0, badge: "신형", note: "할인 조건은 상담 시 안내", guide: "gle" },
    { my: "MY27", cls: "GLE · GLS", name: "GLS 450 4MATIC", msrp: 155100000, cash: 0, badge: "신형", note: "할인 조건은 상담 시 안내", guide: "gls" },
    { my: "MY27", cls: "GLE · GLS", name: "GLS 450 4MATIC 6-seater", msrp: 152000000, cash: 0, badge: "신형", note: "할인 조건은 상담 시 안내", guide: "gls" },
    { my: "MY27", cls: "GLE · GLS", name: "GLS 450 4MATIC AMG Line", msrp: 161200000, cash: 0, badge: "신형", note: "할인 조건은 상담 시 안내", guide: "gls" },
    { my: "MY27", cls: "GLE · GLS", name: "GLS 450 4MATIC AMG Line 6-seater", msrp: 158100000, cash: 0, badge: "신형", note: "할인 조건은 상담 시 안내", guide: "gls" },

    /* ---------- G-Class ---------- */
    { my: "MY26", cls: "G-Class", name: "G 450 d", msrp: 194900000, cash: 0, guide: "g-class" },
    { my: "MY26", cls: "G-Class", name: "G 450 d MANUFAKTUR", msrp: 219100000, cash: 0, guide: "g-class" },
    { my: "MY26", cls: "G-Class", name: "Mercedes-AMG G 63", msrp: 262600000, cash: 0, free: "24/36/48개월 무이자", badge: "AMG 최대 48개월 무이자", guide: "amg-g63" },
    { my: "MY26", cls: "G-Class", name: "Mercedes-AMG G 63 MANUFAKTUR", msrp: 289800000, cash: 0, free: "24/36/48개월 무이자", badge: "AMG 최대 48개월 무이자", guide: "amg-g63" },
    { my: "MY26", cls: "G-Class", name: "G 580 with EQ Technology", msrp: 216100000, cash: 0, guide: "g-class" },

    /* ---------- V-Class ---------- */
    { my: "MY27", cls: "V-Class", name: "V 300 d 4MATIC EXCLUSIVE", msrp: 124000000, cash: 0, badge: "신형", note: "사전계약 고객 2% 할인 · 보증연장 +1년 / 3만 km (선착순 50대) · 카니발 · 알파드 등 보유 시 +2~3%", guide: "v-class" },

    /* ---------- EQ · Electric ---------- */
    { my: "MY27", cls: "EQ · Electric", name: "CLA 200 electric Essential", msrp: 52900000, cash: 0, cashWon: 1000000, badge: "신규 출시", note: "전기차 100만원 현금 할인", guide: "cla-electric" },
    { my: "MY27", cls: "EQ · Electric", name: "CLA 200 electric Advanced", msrp: 55800000, cash: 0, cashWon: 1000000, badge: "신규 출시", note: "전기차 100만원 현금 할인", guide: "cla-electric" },
    { my: "MY27", cls: "EQ · Electric", name: "CLA 200 electric AMG Line", msrp: 58900000, cash: 0, cashWon: 1000000, badge: "신규 출시", note: "전기차 100만원 현금 할인", guide: "cla-electric" },
    { my: "MY27", cls: "EQ · Electric", name: "CLA 250+ electric", msrp: 63700000, cash: 0, cashWon: 1000000, badge: "신규 출시", note: "전기차 100만원 현금 할인", guide: "cla-electric" },
    { my: "MY27", cls: "EQ · Electric", name: "CLA 250+ electric AMG Line", msrp: 67700000, cash: 0, cashWon: 1000000, badge: "신규 출시", note: "전기차 100만원 현금 할인", guide: "cla-electric" },
    { my: "MY27", cls: "EQ · Electric", name: "GLB 250+ electric", msrp: 69900000, cash: 0, cashWon: 1000000, badge: "신규 출시", note: "GLC 전기차 2027년 우선 배정권 · 보증연장 +2년 / 7만 km", guide: "glb-electric" },
    { my: "MY27", cls: "EQ · Electric", name: "GLC 300 4MATIC electric AMG Line (Launch Edition)", msrp: 90000000, cash: 0, badge: "신규 출시", note: "할인 조건은 상담 시 안내", guide: "glc-electric" },
    { my: "MY27", cls: "EQ · Electric", name: "GLC 300 4MATIC electric AMG Line+ (Launch Edition)", msrp: 94800000, cash: 0, badge: "신규 출시", note: "할인 조건은 상담 시 안내", guide: "glc-electric" },
    { my: "MY26", cls: "EQ · Electric", name: "EQE 350+", msrp: 110000000, cash: 10, note: "보증연장 +2년 / 7만 km", mbf: 1, guide: "eqe" },
    { my: "MY26", cls: "EQ · Electric", name: "EQE 350+ SUV", msrp: 106000000, cash: 10, note: "보증연장 +2년 / 7만 km", mbf: 1, guide: "eqe-suv" },
    { my: "MY26", cls: "EQ · Electric", name: "EQE 500 4MATIC SUV", msrp: 141000000, cash: 10, note: "보증연장 +2년 / 7만 km", mbf: 1, guide: "eqe-suv" },
    { my: "MY26", cls: "EQ · Electric", name: "EQS 450 4MATIC SUV", msrp: 166000000, cash: 10, note: "보증연장 +2년 / 7만 km", mbf: 1, guide: "eqs-suv" },
    { my: "MY26", cls: "EQ · Electric", name: "EQS 580 4MATIC SUV", msrp: 192000000, cash: 10, note: "보증연장 +2년 / 7만 km", mbf: 1, guide: "eqs-suv" },
    { my: "MY26", cls: "EQ · Electric", name: "Mercedes-Maybach EQS 680 SUV", msrp: 235000000, cash: 0, note: "재구매 시 +9% / 타 프리미엄 브랜드 보유 시 +7%", guide: "eqs-suv" },
    { my: "MY26", cls: "EQ · Electric", name: "EQA 250 Progressive", msrp: 70000000, cash: 0, note: "보증연장 +2년 / 7만 km · 할인 조건은 상담 시 안내" },
    { my: "MY26", cls: "EQ · Electric", name: "EQB 300 4MATIC Progressive", msrp: 78800000, cash: 0, note: "보증연장 +2년 / 7만 km · 할인 조건은 상담 시 안내" },
  ]
};
