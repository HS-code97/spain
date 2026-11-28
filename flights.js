/* =========================================================
   항공일정 후보 — 인천 ⇄ 스페인 오픈조 (성인 3인 기준)
   정기 자동 조사: Google Flights 기준 (카약 봇 차단 시 대체 조회)
   조건: 직항 또는 1회 경유 · 중동 경유 제외 · 인천 도착 2027-09-19(일) 17:00 이전
   정렬: 9박 = 최저가순 / 8박 = 금(9/10) 출발만, 최저가순
   필드: out/back.via 가 null 이면 직항 · wait = 총 소요 · total = 성인 3인(한 가족) 합계
         (원, 세금·유류할증료 포함) · src = 조회 플랫폼 → 예매처 · link = 카약 검색 바로가기
   ========================================================= */
const FLIGHT_META = {
  updated: "2026-11-28", // 조사 날짜 (화면에 "11/28 조회"로 표시)
  sources: ["Google Flights", "Kayak"],
};

const R_A = "A · 마드리드 IN / 바르셀로나 OUT", R_B = "B · 바르셀로나 IN / 마드리드 OUT";
const KAYAK = (o, r) => `https://www.kayak.co.kr/flights/${o}/${r}/3adults?sort=price_a&fs=stops%3D0%2C1;layoverdur%3D-360`;
const L9A = KAYAK("ICN-MAD/2027-09-09", "BCN-ICN/2027-09-18"), L9B = KAYAK("ICN-BCN/2027-09-09", "MAD-ICN/2027-09-18");
const L8FA = KAYAK("ICN-MAD/2027-09-10", "BCN-ICN/2027-09-18"), L8FB = KAYAK("ICN-BCN/2027-09-10", "MAD-ICN/2027-09-18");
const BAG = "Light 운임(기내 1개 무료 · 위탁 23kg 유료) 기준 · Standard 업그레이드 시 3인 왕복 약 +60~66만원";
const BAG8 = "Light 운임(기내 1개 무료 · 위탁 23kg 유료) 기준 · Standard 업그레이드 시 3인 왕복 약 +60~66만원";

const FLIGHTS = [
  /* ---------- 9박 · 9/9(목) 출발 → 9/18(토) 귀국 ---------- */
  { id: "n9-01", group: "9박", rank: 1, pattern: "B", route: R_B, trip: "9/9(목)~9/18(토)",
    out:  { date: "9/9(목)", airline: "KLM 네덜란드항공", from: "ICN", dep: "22:25", to: "BCN", arr: "08:45", arrDate: "9/10(금)", via: "암스테르담", wait: "총 17h20m" },
    back: { date: "9/18(토)", airline: "KLM 네덜란드항공", from: "MAD", dep: "17:20", to: "ICN", arr: "16:25", arrDate: "9/19(일)", via: "암스테르담", wait: "총 16h05m" },
    total: 6478800, src: "Google Flights → 항공사 공식홈 (Light 기준 · 위탁수하물 유료)", bag: BAG, link: L9B, tags: [["💰 9박 최저가 (Light)", "good"], ["✈️ 왕복 동일 항공사 · 공식홈 예매", "good"], ["🌙 퇴근 후 출발 가능", "good"]] },
  { id: "n9-02", group: "9박", rank: 2, pattern: "B", route: R_B, trip: "9/9(목)~9/18(토)",
    out:  { date: "9/9(목)", airline: "에어프랑스(AF)·대한항공(KE)", from: "ICN", dep: "11:40", to: "BCN", arr: "22:40", arrDate: "9/9(목)", via: "파리 샤를드골", wait: "총 18h00m" },
    back: { date: "9/18(토)", airline: "KLM 네덜란드항공", from: "MAD", dep: "17:20", to: "ICN", arr: "16:25", arrDate: "9/19(일)", via: "암스테르담", wait: "총 16h05m" },
    total: 6479700, src: "Google Flights → 항공사 공식홈 (Light 기준 · 위탁수하물 유료)", bag: BAG, link: L9B, tags: [["✈️ 스카이팀 공동운항", "good"], ["🌙 당일 밤 현지 도착", ""]] },
  { id: "n9-03", group: "9박", rank: 3, pattern: "A", route: R_A, trip: "9/9(목)~9/18(토)",
    out:  { date: "9/9(목)", airline: "KLM 네덜란드항공", from: "ICN", dep: "22:25", to: "MAD", arr: "09:30", arrDate: "9/10(금)", via: "암스테르담", wait: "총 18h05m" },
    back: { date: "9/18(토)", airline: "KLM 네덜란드항공", from: "BCN", dep: "17:20", to: "ICN", arr: "16:25", arrDate: "9/19(일)", via: "암스테르담", wait: "총 16h05m" },
    total: 6814500, src: "Google Flights → 항공사 공식홈 (Light 기준 · 위탁수하물 유료)", bag: BAG, link: L9A, tags: [["✈️ 왕복 동일 항공사 · 공식홈 예매", "good"], ["🌙 퇴근 후 출발 가능", "good"]] },
  { id: "n9-04", group: "9박", rank: 4, pattern: "B", route: R_B, trip: "9/9(목)~9/18(토)",
    out:  { date: "9/9(목)", airline: "KLM 네덜란드항공", from: "ICN", dep: "22:25", to: "BCN", arr: "08:45", arrDate: "9/10(금)", via: "암스테르담", wait: "총 17h20m" },
    back: { date: "9/18(토)", airline: "에어프랑스(AF)", from: "MAD", dep: "10:00", to: "ICN", arr: "09:35", arrDate: "9/19(일)", via: "파리 샤를드골", wait: "총 16h35m" },
    total: 6936300, src: "Google Flights → 항공사 공식홈 (Light 기준 · 위탁수하물 유료)", bag: BAG, link: L9B, tags: [["🌙 퇴근 후 출발 가능", "good"]] },
  { id: "n9-05", group: "9박", rank: 5, pattern: "B", route: R_B, trip: "9/9(목)~9/18(토)",
    out:  { date: "9/9(목)", airline: "에어프랑스(AF)·대한항공(KE)", from: "ICN", dep: "11:40", to: "BCN", arr: "22:40", arrDate: "9/9(목)", via: "파리 샤를드골", wait: "총 18h00m" },
    back: { date: "9/18(토)", airline: "에어프랑스(AF)", from: "MAD", dep: "10:00", to: "ICN", arr: "09:35", arrDate: "9/19(일)", via: "파리", wait: "총 16h35m" },
    total: 6937500, src: "Google Flights → 항공사 공식홈 (Light 기준 · 위탁수하물 유료)", bag: BAG, link: L9B, tags: [["✈️ 스카이팀 공동운항", "good"], ["🌙 당일 밤 현지 도착", ""]] },
  { id: "n9-06", group: "9박", rank: 6, pattern: "A", route: R_A, trip: "9/9(목)~9/18(토)",
    out:  { date: "9/9(목)", airline: "KLM 네덜란드항공", from: "ICN", dep: "22:25", to: "MAD", arr: "09:30", arrDate: "9/10(금)", via: "암스테르담", wait: "총 18h05m" },
    back: { date: "9/18(토)", airline: "에어프랑스(AF)", from: "BCN", dep: "10:05", to: "ICN", arr: "09:35", arrDate: "9/19(일)", via: "파리", wait: "총 16h30m" },
    total: 7259400, src: "Google Flights → 항공사 공식홈 (Light 기준 · 위탁수하물 유료)", bag: BAG, link: L9A, tags: [["🌙 퇴근 후 출발 가능", "good"]] },
  { id: "n9-07", group: "9박", rank: 7, pattern: "A", route: R_A, trip: "9/9(목)~9/18(토)",
    out:  { date: "9/9(목)", airline: "대한항공(KE)·에어프랑스(AF)", from: "ICN", dep: "11:20", to: "MAD", arr: "23:15", arrDate: "9/9(목)", via: "파리", wait: "총 18h55m" },
    back: { date: "9/18(토)", airline: "KLM 네덜란드항공", from: "BCN", dep: "17:20", to: "ICN", arr: "16:25", arrDate: "9/19(일)", via: "암스테르담", wait: "총 16h05m" },
    total: 7272300, src: "Google Flights → 항공사 공식홈 (Light 기준 · 위탁수하물 유료)", bag: BAG, link: L9A, tags: [["✈️ 스카이팀 공동운항", "good"], ["🌙 당일 밤 현지 도착", ""]] },
  { id: "n9-08", group: "9박", rank: 8, pattern: "A", route: R_A, trip: "9/9(목)~9/18(토)",
    out:  { date: "9/9(목)", airline: "에어프랑스(AF)", from: "ICN", dep: "11:40", to: "MAD", arr: "23:15", arrDate: "9/9(목)", via: "파리", wait: "총 18h35m" },
    back: { date: "9/18(토)", airline: "KLM 네덜란드항공", from: "BCN", dep: "17:20", to: "ICN", arr: "16:25", arrDate: "9/19(일)", via: "암스테르담", wait: "총 16h05m" },
    total: 7272300, src: "Google Flights → 항공사 공식홈 (Light 기준 · 위탁수하물 유료)", bag: BAG, link: L9A, tags: [["🌙 당일 밤 현지 도착", ""]] },
  { id: "n9-09", group: "9박", rank: 9, pattern: "A", route: R_A, trip: "9/9(목)~9/18(토)",
    out:  { date: "9/9(목)", airline: "루프트한자(LH)", from: "ICN", dep: "12:20", to: "MAD", arr: "23:40", arrDate: "9/9(목)", via: "프랑크푸르트", wait: "총 18h20m" },
    back: { date: "9/18(토)", airline: "루프트한자(LH)", from: "BCN", dep: "07:55", to: "ICN", arr: "09:55", arrDate: "9/19(일)", via: "뮌헨", wait: "총 19h00m" },
    total: 7341000, src: "Google Flights → 항공사 공식홈 (Light 기준 · 위탁수하물 유료)", bag: BAG, link: L9A, tags: [["✈️ 왕복 동일 항공사 · 공식홈 예매", "good"], ["🌙 당일 밤 현지 도착", ""]] },
  { id: "n9-10", group: "9박", rank: 10, pattern: "B", route: R_B, trip: "9/9(목)~9/18(토)",
    out:  { date: "9/9(목)", airline: "KLM 네덜란드항공", from: "ICN", dep: "22:25", to: "BCN", arr: "08:45", arrDate: "9/10(금)", via: "암스테르담", wait: "총 17h20m" },
    back: { date: "9/18(토)", airline: "에어프랑스(AF)·대한항공(KE)", from: "MAD", dep: "12:20", to: "ICN", arr: "15:50", arrDate: "9/19(일)", via: "파리 샤를드골", wait: "총 20h30m" },
    total: 7580100, src: "Google Flights → 항공사 공식홈 (Light 기준 · 위탁수하물 유료)", bag: BAG, link: L9B, tags: [["✈️ 스카이팀 공동운항", "good"], ["🌙 퇴근 후 출발 가능", "good"]] },

  /* ---------- 8박 · 9/10(금) 출발 → 9/18(토) 귀국 (목요일 출발 제외) ---------- */
  { id: "n8-01", group: "8박", rank: 1, pattern: "A", route: R_A, trip: "9/10(금)~9/18(토)",
    out:  { date: "9/10(금)", airline: "루프트한자(LH)", from: "ICN", dep: "11:40", to: "MAD", arr: "23:00", arrDate: "9/10(금)", via: "뮌헨", wait: "총 18h20m" },
    back: { date: "9/18(토)", airline: "루프트한자(LH)", from: "BCN", dep: "07:55", to: "ICN", arr: "09:55", arrDate: "9/19(일)", via: "뮌헨", wait: "총 19h00m" },
    total: 7304700, src: "Google Flights → 항공사 공식홈 (Light 기준 · 위탁수하물 유료)", bag: BAG8, link: L8FA, tags: [["💰 8박 최저가 (Light)", "good"], ["✈️ 왕복 동일 항공사 · 공식홈 예매", "good"], ["🌙 당일 밤 현지 도착", ""]] },
  { id: "n8-02", group: "8박", rank: 2, pattern: "A", route: R_A, trip: "9/10(금)~9/18(토)",
    out:  { date: "9/10(금)", airline: "루프트한자(LH)", from: "ICN", dep: "12:20", to: "MAD", arr: "23:40", arrDate: "9/10(금)", via: "프랑크푸르트", wait: "총 18h20m" },
    back: { date: "9/18(토)", airline: "루프트한자(LH)", from: "BCN", dep: "07:55", to: "ICN", arr: "09:55", arrDate: "9/19(일)", via: "뮌헨", wait: "총 19h00m" },
    total: 7846800, src: "Google Flights → 항공사 공식홈 (Light 기준 · 위탁수하물 유료)", bag: BAG8, link: L8FA, tags: [["✈️ 왕복 동일 항공사 · 공식홈 예매", "good"], ["🌙 당일 밤 현지 도착", ""]] },
  { id: "n8-03", group: "8박", rank: 3, pattern: "B", route: R_B, trip: "9/10(금)~9/18(토)",
    out:  { date: "9/10(금)", airline: "루프트한자(LH)", from: "ICN", dep: "11:40", to: "BCN", arr: "22:25", arrDate: "9/10(금)", via: "뮌헨", wait: "총 17h45m" },
    back: { date: "9/18(토)", airline: "루프트한자(LH)", from: "MAD", dep: "11:50", to: "ICN", arr: "09:55", arrDate: "9/19(일)", via: "뮌헨", wait: "총 15h05m" },
    total: 7865100, src: "Google Flights → 항공사 공식홈 (Light 기준 · 위탁수하물 유료)", bag: BAG8, link: L8FB, tags: [["✈️ 왕복 동일 항공사 · 공식홈 예매", "good"], ["🌙 당일 밤 현지 도착", ""]] },
  { id: "n8-04", group: "8박", rank: 4, pattern: "A", route: R_A, trip: "9/10(금)~9/18(토)",
    out:  { date: "9/10(금)", airline: "루프트한자(LH)", from: "ICN", dep: "11:40", to: "MAD", arr: "23:00", arrDate: "9/10(금)", via: "뮌헨", wait: "총 18h20m" },
    back: { date: "9/18(토)", airline: "루프트한자(LH)", from: "BCN", dep: "11:50", to: "ICN", arr: "09:55", arrDate: "9/19(일)", via: "뮌헨", wait: "총 15h05m" },
    total: 7887300, src: "Google Flights → 항공사 공식홈 (Light 기준 · 위탁수하물 유료)", bag: BAG8, link: L8FA, tags: [["✈️ 왕복 동일 항공사 · 공식홈 예매", "good"], ["🌙 당일 밤 현지 도착", ""]] },
  { id: "n8-05", group: "8박", rank: 5, pattern: "B", route: R_B, trip: "9/10(금)~9/18(토)",
    out:  { date: "9/10(금)", airline: "대한항공(KE)·에어프랑스(AF)", from: "ICN", dep: "11:20", to: "BCN", arr: "22:40", arrDate: "9/10(금)", via: "파리", wait: "총 18h20m" },
    back: { date: "9/18(토)", airline: "KLM 네덜란드항공", from: "MAD", dep: "17:20", to: "ICN", arr: "16:25", arrDate: "9/19(일)", via: "암스테르담", wait: "총 16h05m" },
    total: 7891500, src: "Google Flights → 항공사 공식홈 (Light 기준 · 위탁수하물 유료)", bag: BAG8, link: L8FB, tags: [["✈️ 스카이팀 공동운항", "good"], ["🌙 당일 밤 현지 도착", ""]] },
  { id: "n8-06", group: "8박", rank: 6, pattern: "B", route: R_B, trip: "9/10(금)~9/18(토)",
    out:  { date: "9/10(금)", airline: "에어프랑스(AF)", from: "ICN", dep: "11:40", to: "BCN", arr: "22:40", arrDate: "9/10(금)", via: "파리", wait: "총 18h00m" },
    back: { date: "9/18(토)", airline: "KLM 네덜란드항공", from: "MAD", dep: "17:20", to: "ICN", arr: "16:25", arrDate: "9/19(일)", via: "암스테르담", wait: "총 16h05m" },
    total: 7891500, src: "Google Flights → 항공사 공식홈 (Light 기준 · 위탁수하물 유료)", bag: BAG8, link: L8FB, tags: [["🌙 당일 밤 현지 도착", ""]] },
  { id: "n8-07", group: "8박", rank: 7, pattern: "B", route: R_B, trip: "9/10(금)~9/18(토)",
    out:  { date: "9/10(금)", airline: "루프트한자(LH)", from: "ICN", dep: "12:20", to: "BCN", arr: "23:05", arrDate: "9/10(금)", via: "프랑크푸르트", wait: "총 17h45m" },
    back: { date: "9/18(토)", airline: "루프트한자(LH)", from: "MAD", dep: "11:50", to: "ICN", arr: "09:55", arrDate: "9/19(일)", via: "뮌헨", wait: "총 15h05m" },
    total: 7901400, src: "Google Flights → 항공사 공식홈 (Light 기준 · 위탁수하물 유료)", bag: BAG8, link: L8FB, tags: [["✈️ 왕복 동일 항공사 · 공식홈 예매", "good"], ["🌙 당일 밤 현지 도착", ""]] },
  { id: "n8-08", group: "8박", rank: 8, pattern: "B", route: R_B, trip: "9/10(금)~9/18(토)",
    out:  { date: "9/10(금)", airline: "대한항공(KE)·에어프랑스(AF)", from: "ICN", dep: "11:20", to: "BCN", arr: "22:40", arrDate: "9/10(금)", via: "파리", wait: "총 18h20m" },
    back: { date: "9/18(토)", airline: "에어프랑스(AF)", from: "MAD", dep: "10:00", to: "ICN", arr: "09:35", arrDate: "9/19(일)", via: "파리", wait: "총 16h35m" },
    total: 8349300, src: "Google Flights → 항공사 공식홈 (Light 기준 · 위탁수하물 유료)", bag: BAG8, link: L8FB, tags: [["✈️ 스카이팀 공동운항", "good"], ["🌙 당일 밤 현지 도착", ""]] },
  { id: "n8-09", group: "8박", rank: 9, pattern: "B", route: R_B, trip: "9/10(금)~9/18(토)",
    out:  { date: "9/10(금)", airline: "에어프랑스(AF)", from: "ICN", dep: "11:40", to: "BCN", arr: "22:40", arrDate: "9/10(금)", via: "파리", wait: "총 18h00m" },
    back: { date: "9/18(토)", airline: "에어프랑스(AF)", from: "MAD", dep: "10:00", to: "ICN", arr: "09:35", arrDate: "9/19(일)", via: "파리", wait: "총 16h35m" },
    total: 8349300, src: "Google Flights → 항공사 공식홈 (Light 기준 · 위탁수하물 유료)", bag: BAG8, link: L8FB, tags: [["✈️ 왕복 동일 항공사 · 공식홈 예매", "good"], ["🌙 당일 밤 현지 도착", ""]] },
  { id: "n8-10", group: "8박", rank: 10, pattern: "A", route: R_A, trip: "9/10(금)~9/18(토)",
    out:  { date: "9/10(금)", airline: "루프트한자(LH)", from: "ICN", dep: "12:20", to: "MAD", arr: "23:40", arrDate: "9/10(금)", via: "프랑크푸르트", wait: "총 18h20m" },
    back: { date: "9/18(토)", airline: "루프트한자(LH)", from: "BCN", dep: "11:50", to: "ICN", arr: "09:55", arrDate: "9/19(일)", via: "뮌헨", wait: "총 15h05m" },
    total: 8429700, src: "Google Flights → 항공사 공식홈 (Light 기준 · 위탁수하물 유료)", bag: BAG8, link: L8FA, tags: [["✈️ 왕복 동일 항공사 · 공식홈 예매", "good"], ["🌙 당일 밤 현지 도착", ""]] },
];
