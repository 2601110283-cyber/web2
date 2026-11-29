# STRIDE : Step to Master (React Term Project)

1학기에 만든 STRIDE 러닝 사이트를 React 함수형 컴포넌트로 옮긴 프로젝트입니다.

## 실행 방법

1. `cd term-project`
2. `npm install`
3. `npm run dev`

## 페이지 (3개)

| 주소 | 파일 | 내용 |
|---|---|---|
| `/` | `pages/Home.jsx` | 배너, 바로가기 창, 자세 가이드, 건강 리포트 |
| `/diary` | `pages/Diary.jsx` | 칼로리 계산기, 페이스 변환기, 러닝 기록, 컨디션 게이지 |
| `/spots` | `pages/Spots.jsx` | 대표 러닝 코스 |

## 추가 기능 (5가지)

| 기능 | 파일 | 활용한 수업 내용 |
|---|---|---|
| 다크·라이트 모드 | `ThemeContext.jsx`, `App.jsx`, `Header.jsx` | 14주차 Context |
| 기록 삭제 확인 창 | `ConfirmDialog.jsx`, `RunLog.jsx` | 4주차 ConfirmDialog, 13주차 Dialog |
| 코스 지역 필터 | `Spots.jsx` | 10주차 map, filter |
| 컨디션 경고 배너 | `WarningBanner.jsx`, `ConditionTracker.jsx` | 9주차 조건부 렌더링 |
| 페이스 변환기 | `PaceConverter.jsx` | 12주차 state 끌어올리기 |

