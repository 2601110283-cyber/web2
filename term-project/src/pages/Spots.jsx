import { useState } from "react";
import SectionHeader from "../components/SectionHeader";
import ShortcutCard from "../components/ShortcutCard";
import { spotRegions, spots } from "../data/runningData";

// 러닝 코스 페이지: 대표 러닝 코스를 지역별로 걸러서 보여 줍니다.
function Spots() {
    const [region, setRegion] = useState("전체");

    // 고른 지역의 코스만 남깁니다.
    const filteredSpots = region === "전체" ? spots : spots.filter((spot) => spot.region === region);

    // 지역별 코스 개수를 셉니다.
    const countOf = (name) =>
        name === "전체" ? spots.length : spots.filter((spot) => spot.region === name).length;

    return (
        <>
            <section className="content-section">
                <SectionHeader
                    num="01"
                    label="TOP RUNNING SPOTS"
                    title="대한민국 대표 러닝 코스"
                    desc="전국의 러너들이 선택한 최고의 러닝 코스를 소개합니다."
                />

                {/* 지역 필터 */}
                <div className="region-filter" role="group" aria-label="지역별로 보기">
                    {spotRegions.map((name) => (
                        <button
                            key={name}
                            type="button"
                            className={name === region ? "region-button active" : "region-button"}
                            aria-pressed={name === region}
                            onClick={() => setRegion(name)}
                        >
                            {name}
                            <span className="region-count">{countOf(name)}</span>
                        </button>
                    ))}
                </div>

                <div className="spot-list">
                    {filteredSpots.map((spot, index) => (
                        <div
                            key={spot.id}
                            className="spot-card"
                            style={{ "--spot-color": spot.color, "--spot-grad": spot.grad }}
                        >
                            <div className="spot-num">{String(index + 1).padStart(2, "0")}</div>

                            <div className="spot-info">
                                <h4>{spot.name}</h4>
                                <p>{spot.text}</p>
                                <div className="spot-tags">
                                    {spot.tags.map((tag) => (
                                        <span key={tag}>#{tag}</span>
                                    ))}
                                </div>
                            </div>

                            <div className="spot-dist">
                                <span className="d-val">{spot.distance}</span>
                                <span className="d-unit">km 코스</span>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* 누르면 다른 페이지로 이동하는 창 */}
            <section className="content-section shortcut-section shortcut-section-bottom">
                <div className="shortcut-grid">
                    <ShortcutCard
                        to="/diary"
                        label="RUNNING DIARY"
                        title="달린 뒤에는 기록하기"
                        text="오늘 달린 거리를 다이어리에 남기고 소모 칼로리를 계산해 보세요."
                        color="var(--accent-teal)"
                    />
                </div>
            </section>
        </>
    );
}

export default Spots;