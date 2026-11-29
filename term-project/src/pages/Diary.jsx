import CalorieCalculator from "../components/CalorieCalculator";
import ConditionTracker from "../components/ConditionTracker";
import PaceConverter from "../components/PaceConverter";
import RunLog from "../components/RunLog";
import SectionHeader from "../components/SectionHeader";
import ShortcutCard from "../components/ShortcutCard";

// 다이어리 페이지: 칼로리 계산기, 페이스 변환기, 러닝 기록, 컨디션 게이지를 보여 줍니다.
function Diary() {
    return (
        <>
            <section className="content-section">
                <SectionHeader
                    num="01"
                    label="RUNNING DIARY"
                    title="러닝 다이어리"
                    desc="완주 기록을 쌓고, 소모 칼로리를 계산해 나만의 러닝 히스토리를 만들어보세요."
                />

                <div className="cyber-grid">
                    <CalorieCalculator />
                    <PaceConverter />
                    <RunLog />
                </div>
            </section>

            <section className="content-section">
                <SectionHeader
                    num="02"
                    label="CONDITION TRACKER"
                    title="러닝 컨디션 게이지"
                    desc="오늘의 컨디션을 기록하고, 신체 상태 변화를 추적하여 최적의 러닝 타이밍을 찾아보세요."
                />

                <ConditionTracker />
            </section>

            {/* 누르면 다른 페이지로 이동하는 창 */}
            <section className="content-section shortcut-section shortcut-section-bottom">
                <div className="shortcut-grid">
                    <ShortcutCard
                        to="/spots"
                        label="TOP RUNNING SPOTS"
                        title="오늘 달릴 코스 찾기"
                        text="컨디션을 확인했다면 대표 러닝 코스를 골라 보세요."
                        color="var(--accent-orange)"
                    />
                    <ShortcutCard
                        to="/"
                        label="RUNNING MANUAL"
                        title="자세 가이드 다시 보기"
                        text="달리기 전에 올바른 러닝 자세를 한 번 더 확인하세요."
                        color="var(--accent-cyan)"
                    />
                </div>
            </section>
        </>
    );
}

export default Diary;