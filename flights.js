/* =========================================================
   항공일정 후보 — 인천 ⇄ 스페인 오픈조 (성인 3인 기준)
   자동 조회 없음 — 사용자가 조사한 표를 Claude에게 주면 그 내용으로 이 파일을 갱신합니다(README 참고).
   조건: 직항 또는 1회 경유 · 중동 경유 제외 · 인천 도착 2027-09-19(일) 17:00 이전
   정렬: 9박 = 최저가순 / 8박 = 금(9/10) 출발만, 최저가순 (사용자 표의 순위 그대로)
   필드: out/back.via 가 null 이면 직항 · wait = 경유지 대기 또는 총 소요 · total = 성인 3인(한 가족) 합계
         (원, 세금·유류할증료 포함) · src = 조회 플랫폼 → 예매처 · link = 카약 검색 바로가기
   ========================================================= */
const FLIGHT_META = {
  updated: "2026-11-20", // 조사 날짜 (화면에 "11/20 조회"로 표시)
  sources: ["Kayak"],
};

const R_A = "A · 마드리드 IN / 바르셀로나 OUT", R_B = "B · 바르셀로나 IN / 마드리드 OUT";
const KAYAK = (o, r) => `https://www.kayak.co.kr/flights/${o}/${r}/3adults?sort=price_a&fs=stops%3D0%2C1`;
const L9A = KAYAK("ICN-MAD/2027-09-09", "BCN-ICN/2027-09-18"), L9B = KAYAK("ICN-BCN/2027-09-09", "MAD-ICN/2027-09-18");
const L8FA = KAYAK("ICN-MAD/2027-09-10", "BCN-ICN/2027-09-18"), L8FB = KAYAK("ICN-BCN/2027-09-10", "MAD-ICN/2027-09-18");
const BAG = "23kg 위탁 수하물 포함 조건(Standard/일반석) · 예약 시 재확인";
const BAG8 = "23kg 위탁 수하물 포함 조건(Standard/일반석) · 예약 시 재확인";

const FLIGHTS = [
  /* ---------- 9박 · 9/9(목) 출발 → 9/18(토) 귀국 ---------- */
  { id: "n9-01", group: "9박", rank: 1, pattern: "A", route: R_A, trip: "9/9(목)~9/18(토)",
    out:  { date: "9/9(목)", airline: "중국국제항공(CA)", from: "ICN", dep: "10:50", to: "MAD", arr: "21:00", arrDate: "9/9(목)", via: "베이징", wait: "총 17h10m" },
    back: { date: "9/18(토)", airline: "선전항공·중국국제항공", from: "BCN", dep: "12:30", to: "ICN", arr: "11:35", arrDate: "9/19(일)", via: "베이징", wait: "총 16h05m" },
    total: 5748000, src: "카약 → 투어비스 / 중국국제항공 공식홈", bag: BAG, link: L9A, tags: [["💰 9박 최저가", "good"], ["🌙 마드리드 당일 밤 도착", ""]] },
  { id: "n9-02", group: "9박", rank: 2, pattern: "A", route: R_A, trip: "9/9(목)~9/18(토)",
    out:  { date: "9/9(목)", airline: "중국국제항공(CA)", from: "ICN", dep: "13:40", to: "MAD", arr: "21:00", arrDate: "9/9(목)", via: "베이징", wait: "총 14h20m" },
    back: { date: "9/18(토)", airline: "선전항공·중국국제항공", from: "BCN", dep: "12:30", to: "ICN", arr: "11:35", arrDate: "9/19(일)", via: "베이징", wait: "총 16h05m" },
    total: 5748000, src: "카약 → 마이트립 / 중국국제항공 공식홈", bag: BAG, link: L9A, tags: [["⚡ 최단 환승 동선", "good"], ["🌙 마드리드 당일 밤 도착", ""]] },
  { id: "n9-03", group: "9박", rank: 3, pattern: "A", route: R_A, trip: "9/9(목)~9/18(토)",
    out:  { date: "9/9(목)", airline: "중국동방항공(MU)", from: "ICN", dep: "18:25", to: "MAD", arr: "08:40", arrDate: "9/10(금)", via: "상하이 푸둥", wait: "총 21h15m" },
    back: { date: "9/18(토)", airline: "핀에어(AY)", from: "BCN", dep: "10:05", to: "ICN", arr: "11:20", arrDate: "9/19(일)", via: "헬싱키", wait: "총 18h15m" },
    total: 5760000, src: "카약 → 트립닷컴 (수하물 추가형)", bag: BAG, link: L9A, tags: [] },
  { id: "n9-04", group: "9박", rank: 4, pattern: "B", route: R_B, trip: "9/9(목)~9/18(토)",
    out:  { date: "9/9(목)", airline: "중국국제항공(CA)", from: "ICN", dep: "10:50", to: "BCN", arr: "20:30", arrDate: "9/9(목)", via: "베이징", wait: "총 16h40m" },
    back: { date: "9/18(토)", airline: "중국국제항공(CA)", from: "MAD", dep: "12:00", to: "ICN", arr: "11:35", arrDate: "9/19(일)", via: "베이징", wait: "총 16h35m" },
    total: 5850000, src: "카약 → 중국국제항공 공식홈", bag: BAG, link: L9B, tags: [["✈️ 왕복 같은 항공사 · 공식홈 예매 가능", "good"], ["🌙 바르셀로나 당일 밤 도착", ""]] },
  { id: "n9-05", group: "9박", rank: 5, pattern: "B", route: R_B, trip: "9/9(목)~9/18(토)",
    out:  { date: "9/9(목)", airline: "선전항공·중국국제항공", from: "ICN", dep: "13:40", to: "BCN", arr: "20:30", arrDate: "9/9(목)", via: "베이징", wait: "총 13h50m" },
    back: { date: "9/18(토)", airline: "중국국제항공(CA)", from: "MAD", dep: "12:00", to: "ICN", arr: "11:35", arrDate: "9/19(일)", via: "베이징", wait: "총 16h35m" },
    total: 5850000, src: "카약 → 트립닷컴 (스타얼라이언스)", bag: BAG, link: L9B, tags: [["⚡ 최단 환승 동선", "good"]] },
  { id: "n9-06", group: "9박", rank: 6, pattern: "A", route: R_A, trip: "9/9(목)~9/18(토)",
    out:  { date: "9/9(목)", airline: "중국국제항공(CA)", from: "ICN", dep: "10:50", to: "MAD", arr: "21:00", arrDate: "9/9(목)", via: "베이징", wait: "총 17h10m" },
    back: { date: "9/18(토)", airline: "핀에어(AY)", from: "BCN", dep: "10:05", to: "ICN", arr: "11:20", arrDate: "9/19(일)", via: "헬싱키", wait: "총 18h15m" },
    total: 5967000, src: "카약 → 트립닷컴 / 핀에어 공식홈", bag: BAG, link: L9A, tags: [] },
  { id: "n9-07", group: "9박", rank: 7, pattern: "A", route: R_A, trip: "9/9(목)~9/18(토)",
    out:  { date: "9/9(목)", airline: "캐세이퍼시픽(CX)", from: "ICN", dep: "08:00", to: "MAD", arr: "21:55", arrDate: "9/9(목)", via: "홍콩", wait: "총 20h55m" },
    back: { date: "9/18(토)", airline: "캐세이퍼시픽(CX)", from: "BCN", dep: "13:00", to: "ICN", arr: "12:40", arrDate: "9/19(일)", via: "홍콩", wait: "총 16h40m" },
    total: 6390000, src: "카약 → 캐세이퍼시픽 공식홈", bag: BAG, link: L9A, tags: [["✈️ 왕복 같은 항공사 · 공식홈 예매 가능", "good"], ["⭐ 서비스 우수", "good"]] },
  { id: "n9-08", group: "9박", rank: 8, pattern: "A", route: R_A, trip: "9/9(목)~9/18(토)",
    out:  { date: "9/9(목)", airline: "캐세이퍼시픽(CX)", from: "ICN", dep: "08:00", to: "MAD", arr: "21:55", arrDate: "9/9(목)", via: "홍콩", wait: "총 20h55m" },
    back: { date: "9/18(토)", airline: "캐세이퍼시픽(CX)", from: "BCN", dep: "13:00", to: "ICN", arr: "14:05", arrDate: "9/19(일)", via: "홍콩", wait: "총 18h05m" },
    total: 6390000, src: "카약 → 캐세이퍼시픽 공식홈 (대체 귀국편)", bag: BAG, link: L9A, tags: [["✈️ 왕복 같은 항공사 · 공식홈 예매 가능", "good"]] },
  { id: "n9-09", group: "9박", rank: 9, pattern: "A", route: R_A, trip: "9/9(목)~9/18(토)",
    out:  { date: "9/9(목)", airline: "KLM 네덜란드항공", from: "ICN", dep: "22:25", to: "MAD", arr: "13:45", arrDate: "9/10(금)", via: "암스테르담", wait: "총 22h20m" },
    back: { date: "9/18(토)", airline: "KLM 네덜란드항공", from: "BCN", dep: "06:00", to: "ICN", arr: "16:25", arrDate: "9/19(일)", via: "암스테르담", wait: "총 17h25m" },
    total: 6720000, src: "카약 → KLM 공식홈 (Standard)", bag: BAG, link: L9A, tags: [["✈️ 왕복 같은 항공사 · 스카이팀", "good"]] },
  { id: "n9-10", group: "9박", rank: 10, pattern: "A", route: R_A, trip: "9/9(목)~9/18(토)",
    out:  { date: "9/9(목)", airline: "루프트한자(LH) / 스위스항공", from: "ICN", dep: "11:15", to: "MAD", arr: "20:10", arrDate: "9/9(목)", via: "뮌헨·취리히", wait: "총 15h55m" },
    back: { date: "9/18(토)", airline: "루프트한자(LH)", from: "BCN", dep: "06:45", to: "ICN", arr: "15:40", arrDate: "9/19(일)", via: "프랑크푸르트", wait: "총 15h55m" },
    total: 7140000, src: "카약 → 루프트한자 공식홈", bag: BAG, link: L9A, tags: [["⭐ 추천 · 유럽 항공사", "good"]] },

  /* ---------- 8박 · 9/10(금) 출발 → 9/18(토) 귀국 (목요일 출발 제외) ---------- */
  { id: "n8-01", group: "8박", rank: 1, pattern: "A", route: R_A, trip: "9/10(금)~9/18(토)",
    out:  { date: "9/10(금)", airline: "중국국제항공(CA)", from: "ICN", dep: "10:50", to: "MAD", arr: "21:00", arrDate: "9/10(금)", via: "베이징", wait: "총 17h10m" },
    back: { date: "9/18(토)", airline: "선전항공·중국국제항공", from: "BCN", dep: "12:30", to: "ICN", arr: "11:35", arrDate: "9/19(일)", via: "베이징", wait: "총 16h05m" },
    total: 5748000, src: "카약 → 투어비스 / 중국국제항공 공식홈", bag: BAG8, link: L8FA, tags: [["💰 8박 최저가", "good"], ["🌙 마드리드 당일 밤 도착", ""]] },
  { id: "n8-02", group: "8박", rank: 2, pattern: "A", route: R_A, trip: "9/10(금)~9/18(토)",
    out:  { date: "9/10(금)", airline: "중국국제항공(CA)", from: "ICN", dep: "13:40", to: "MAD", arr: "21:00", arrDate: "9/10(금)", via: "베이징", wait: "총 14h20m" },
    back: { date: "9/18(토)", airline: "선전항공·중국국제항공", from: "BCN", dep: "12:30", to: "ICN", arr: "11:35", arrDate: "9/19(일)", via: "베이징", wait: "총 16h05m" },
    total: 5748000, src: "카약 → 마이트립 / 중국국제항공 공식홈", bag: BAG8, link: L8FA, tags: [["⚡ 최단 환승 동선", "good"]] },
  { id: "n8-03", group: "8박", rank: 3, pattern: "A", route: R_A, trip: "9/10(금)~9/18(토)",
    out:  { date: "9/10(금)", airline: "중국동방항공(MU)", from: "ICN", dep: "18:25", to: "MAD", arr: "08:40", arrDate: "9/11(토)", via: "상하이 푸둥", wait: "총 21h15m" },
    back: { date: "9/18(토)", airline: "핀에어(AY)", from: "BCN", dep: "10:05", to: "ICN", arr: "11:20", arrDate: "9/19(일)", via: "헬싱키", wait: "총 18h15m" },
    total: 5805000, src: "카약 → 트립닷컴 (수하물 포함형)", bag: BAG8, link: L8FA, tags: [] },
  { id: "n8-04", group: "8박", rank: 4, pattern: "B", route: R_B, trip: "9/10(금)~9/18(토)",
    out:  { date: "9/10(금)", airline: "중국국제항공(CA)", from: "ICN", dep: "10:50", to: "BCN", arr: "20:30", arrDate: "9/10(금)", via: "베이징", wait: "총 16h40m" },
    back: { date: "9/18(토)", airline: "중국국제항공(CA)", from: "MAD", dep: "12:00", to: "ICN", arr: "11:35", arrDate: "9/19(일)", via: "베이징", wait: "총 16h35m" },
    total: 5850000, src: "카약 → 중국국제항공 공식홈", bag: BAG8, link: L8FB, tags: [["✈️ 왕복 같은 항공사 · 공식홈 예매 가능", "good"], ["🌙 바르셀로나 당일 밤 도착", ""]] },
  { id: "n8-05", group: "8박", rank: 5, pattern: "B", route: R_B, trip: "9/10(금)~9/18(토)",
    out:  { date: "9/10(금)", airline: "선전항공·중국국제항공", from: "ICN", dep: "13:40", to: "BCN", arr: "20:30", arrDate: "9/10(금)", via: "베이징", wait: "총 13h50m" },
    back: { date: "9/18(토)", airline: "중국국제항공(CA)", from: "MAD", dep: "12:00", to: "ICN", arr: "11:35", arrDate: "9/19(일)", via: "베이징", wait: "총 16h35m" },
    total: 5850000, src: "카약 → 트립닷컴", bag: BAG8, link: L8FB, tags: [["⚡ 최단 환승 동선", "good"]] },
  { id: "n8-06", group: "8박", rank: 6, pattern: "A", route: R_A, trip: "9/10(금)~9/18(토)",
    out:  { date: "9/10(금)", airline: "캐세이퍼시픽(CX)", from: "ICN", dep: "08:00", to: "MAD", arr: "21:55", arrDate: "9/10(금)", via: "홍콩", wait: "총 20h55m" },
    back: { date: "9/18(토)", airline: "캐세이퍼시픽(CX)", from: "BCN", dep: "13:00", to: "ICN", arr: "12:40", arrDate: "9/19(일)", via: "홍콩", wait: "총 16h40m" },
    total: 6390000, src: "카약 → 캐세이퍼시픽 공식홈", bag: BAG8, link: L8FA, tags: [["✈️ 왕복 같은 항공사 · 공식홈 예매 가능", "good"], ["⭐ 서비스 우수", "good"]] },
  { id: "n8-07", group: "8박", rank: 7, pattern: "A", route: R_A, trip: "9/10(금)~9/18(토)",
    out:  { date: "9/10(금)", airline: "캐세이퍼시픽(CX)", from: "ICN", dep: "08:00", to: "MAD", arr: "21:55", arrDate: "9/10(금)", via: "홍콩", wait: "총 20h55m" },
    back: { date: "9/18(토)", airline: "캐세이퍼시픽(CX)", from: "BCN", dep: "13:00", to: "ICN", arr: "14:05", arrDate: "9/19(일)", via: "홍콩", wait: "총 18h05m" },
    total: 6390000, src: "카약 → 트립닷컴 / 캐세이퍼시픽 공식홈", bag: BAG8, link: L8FA, tags: [["✈️ 왕복 같은 항공사 · 공식홈 예매 가능", "good"]] },
  { id: "n8-08", group: "8박", rank: 8, pattern: "A", route: R_A, trip: "9/10(금)~9/18(토)",
    out:  { date: "9/10(금)", airline: "KLM 네덜란드항공", from: "ICN", dep: "22:25", to: "MAD", arr: "13:45", arrDate: "9/11(토)", via: "암스테르담", wait: "총 22h20m" },
    back: { date: "9/18(토)", airline: "KLM 네덜란드항공", from: "BCN", dep: "06:00", to: "ICN", arr: "16:25", arrDate: "9/19(일)", via: "암스테르담", wait: "총 17h25m" },
    total: 6720000, src: "카약 → KLM 공식홈 (Standard)", bag: BAG8, link: L8FA, tags: [["✈️ 왕복 같은 항공사 · 밤 비행기 출발", "good"]] },
  { id: "n8-09", group: "8박", rank: 9, pattern: "A", route: R_A, trip: "9/10(금)~9/18(토)",
    out:  { date: "9/10(금)", airline: "에어프랑스(AF)", from: "ICN", dep: "09:05", to: "MAD", arr: "19:20", arrDate: "9/10(금)", via: "파리 샤를드골", wait: "총 17h15m" },
    back: { date: "9/18(토)", airline: "에어프랑스(AF)", from: "BCN", dep: "06:10", to: "ICN", arr: "15:55", arrDate: "9/19(일)", via: "파리 샤를드골", wait: "총 16h45m" },
    total: 6930000, src: "카약 → 에어프랑스 공식홈 (Standard)", bag: BAG8, link: L8FA, tags: [["⭐ 추천 · 유럽 항공사", "good"]] },
  { id: "n8-10", group: "8박", rank: 10, pattern: "A", route: R_A, trip: "9/10(금)~9/18(토)",
    out:  { date: "9/10(금)", airline: "루프트한자(LH)", from: "ICN", dep: "11:15", to: "MAD", arr: "20:10", arrDate: "9/10(금)", via: "뮌헨", wait: "총 15h55m" },
    back: { date: "9/18(토)", airline: "루프트한자(LH)", from: "BCN", dep: "06:45", to: "ICN", arr: "15:40", arrDate: "9/19(일)", via: "프랑크푸르트", wait: "총 15h55m" },
    total: 7140000, src: "카약 → 루프트한자 공식홈", bag: BAG8, link: L8FA, tags: [["⭐ 추천 · 유럽 항공사", "good"]] },
];
