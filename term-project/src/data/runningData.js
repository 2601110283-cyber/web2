// STRIDE 사이트에 표시되는 내용(데이터)을 모아 둔 파일입니다.

// 자세 가이드
export const manualItems = [
    {
        title: "상체 각도 및 시선",
        color: "var(--accent-cyan)",
        text: "허리를 곧게 펴고 몸통을 지면에서 5도 정도 앞으로 미세하게 기울입니다. 시선은 전방 20m를 툭 주시하여 목 피로를 차단합니다.",
    },
    {
        title: "L자 팔치기 릴렉스",
        color: "var(--accent-teal)",
        text: "어깨 승모근의 힘을 빼고 주먹은 계란 쥐듯 쥡니다. 팔꿈치 각도를 90도로 고정하고 골반을 스치듯 뒤로 경쾌하게 쳐줍니다.",
    },
    {
        title: "안정적인 미드풋 착지",
        color: "var(--accent-orange)",
        text: "발뒤꿈치 충격 착지가 아닌 발바닥 넓은 면적 중앙으로 딛는 미드풋 착지를 유지합니다. 소리 없이 사뿐하게 디뎌야 합니다.",
    },
];

// 건강 리포트
export const healthItems = [
    {
        emoji: "🧠",
        title: "도파민 & 신경 가소성",
        text: "30분 이상 주행 시 내인성 칸나비노이드가 분비되어 뇌의 스트레스를 초기화하고 해마의 기억 세포를 새로 구축합니다.",
    },
    {
        emoji: "🫀",
        title: "좌심실 박출량 극대화",
        text: "심장 근육 비대를 통해 1회 박동당 산소 공급 효율이 상승하며 온몸의 모세혈관 네트워크가 정화됩니다.",
    },
    {
        emoji: "🦴",
        title: "하체 골밀도 리모델링",
        text: "규칙적인 착지 충격은 조골세포를 자극해 뼈를 강철처럼 단단하게 만들고 아킬레스건의 스프링 탄성을 길러줍니다.",
    },
];

// 러닝 코스 지역
export const spotRegions = ["전체", "서울", "수원", "부산"];

// 러닝 코스
export const spots = [
    {
        id: 1,
        name: "여의도 한강공원 🌉",
        region: "서울",
        text: "멈춤 없이 직선 질주가 가능한 러너들의 본진입니다.",
        tags: ["서울", "직선코스", "평탄", "한강뷰"],
        distance: "10",
        color: "var(--accent-cyan)",
        grad: "rgba(0, 242, 254, 0.12)",
    },
    {
        id: 2,
        name: "성수동 서울숲 🌳",
        region: "서울",
        text: "부드러운 흙길 트랙이 깔린 도심 속 포토존 성지입니다.",
        tags: ["서울", "공원", "흙길트랙", "초보자"],
        distance: "1.5",
        color: "var(--accent-teal)",
        grad: "rgba(16, 185, 129, 0.12)",
    },
    {
        id: 3,
        name: "광교 호수공원 🌃",
        region: "수원",
        text: "수면에 비치는 LED 야경이 환상적인 나이트 런 메카입니다.",
        tags: ["수원", "호수", "야경", "나이트런"],
        distance: "7",
        color: "var(--accent-orange)",
        grad: "rgba(249, 115, 22, 0.12)",
    },
    {
        id: 4,
        name: "해운대 동백섬 🌊",
        region: "부산",
        text: "파도 소리를 들으며 달리는 우레탄 트랙 오션뷰 코스입니다.",
        tags: ["부산", "해변", "우레탄", "일출"],
        distance: "0.9",
        color: "var(--accent-red)",
        grad: "rgba(239, 68, 68, 0.12)",
    },
];

// 처음에 보여 줄 러닝 기록
export const initialRunLogs = [
    { id: 1, date: "06.28", dist: 9.0 },
    { id: 2, date: "06.25", dist: 5.0 },
    { id: 3, date: "06.22", dist: 7.0 },
    { id: 4, date: "06.19", dist: 4.0 },
    { id: 5, date: "06.15", dist: 10.0 },
];