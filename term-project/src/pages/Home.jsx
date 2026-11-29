import SectionHeader from "../components/SectionHeader";
import ShortcutCard from "../components/ShortcutCard";
import { healthItems, manualItems } from "../data/runningData";

// 홈 페이지: 배너, 바로가기 창, 자세 가이드, 건강 리포트를 보여 줍니다.
function Home() {
    return (
        <>
            <section className="hero-section">
                <div className="hero-bg-slider">
                    <div className="hero-slide hero-slide-1"></div>
                    <div className="hero-slide hero-slide-2"></div>
                    <div className="hero-slide hero-slide-3"></div>
                </div>
                <div className="hero-content">
                    <h2>STEP TO MASTER RUNNER</h2>
                    <p>한계를 돌파하는 데이터 드리븐 러닝 솔루션</p>
                </div>
            </section>

            {/* 누르면 다른 페이지로 이동하는 창 */}
            <section className="content-section shortcut-section">
                <div className="shortcut-grid">
                    <ShortcutCard
                        to="/diary"
                        label="RUNNING DIARY"
                        title="러닝 다이어리"
                        text="완주 기록과 소모 칼로리, 오늘의 컨디션을 기록해 보세요."
                        color="var(--accent-teal)"
                    />
                    <ShortcutCard
                        to="/spots"
                        label="TOP RUNNING SPOTS"
                        title="대표 러닝 코스"
                        text="전국의 러너들이 선택한 최고의 러닝 코스를 확인해 보세요."
                        color="var(--accent-orange)"
                    />
                </div>
            </section>

            <section className="content-section">
                <SectionHeader
                    num="01"
                    label="RUNNING MANUAL"
                    title="올바른 러닝 자세 가이드"
                    desc="부상 없이 더 멀리 달리기 위한 가장 기초적이고 핵심적인 메커니즘입니다."
                />

                <div className="manual-box">
                    {manualItems.map((item) => (
                        <div
                            key={item.title}
                            className="manual-item"
                            style={{ borderLeft: `4px solid ${item.color}` }}
                        >
                            <h4 style={{ color: item.color }}>{item.title}</h4>
                            <p>{item.text}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section className="content-section">
                <SectionHeader
                    num="02"
                    label="HEALTH REPORT"
                    title="러닝 건강 리포트"
                    desc="달릴 때 내 몸속에서 일어나는 신비로운 생물학적 업그레이드 과정입니다."
                />

                <div className="cyber-grid">
                    {healthItems.map((item) => (
                        <div key={item.title} className="cyber-card">
                            <div className="health-emoji">{item.emoji}</div>
                            <h4 className="health-title">{item.title}</h4>
                            <p className="health-text">{item.text}</p>
                        </div>
                    ))}
                </div>
            </section>
        </>
    );
}

export default Home;