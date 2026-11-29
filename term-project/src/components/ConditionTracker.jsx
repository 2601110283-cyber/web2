import { useState } from "react";
import WarningBanner from "./WarningBanner";

const feelings = ["😴", "😕", "😐", "😊", "🔥"];

// 슬라이더 항목: key는 state 이름, label은 입력 쪽 이름, outLabel은 결과 쪽 이름입니다.
const gauges = [
    { key: "energy", label: "체력", outLabel: "체력 (Energy)", color: "var(--accent-cyan)" },
    { key: "sleep", label: "수면의 질", outLabel: "수면 (Sleep)", color: "#3B82F6" },
    { key: "muscle", label: "근육 피로도", outLabel: "근육 피로 (Muscle)", color: "var(--accent-orange)" },
    { key: "mental", label: "정신적 에너지", outLabel: "멘탈 (Mental)", color: "var(--accent-purple)" },
    { key: "weather", label: "날씨 체감", outLabel: "날씨 적합도 (Weather)", color: "var(--accent-red)" },
];

// 오늘의 컨디션을 입력하면 막대 그래프와 추천 러닝 강도를 보여 줍니다.
function ConditionTracker() {
    const [feel, setFeel] = useState("😊");
    const [values, setValues] = useState({
        energy: 100,
        sleep: 0,
        muscle: 100,
        mental: 23,
        weather: 34,
    });
    const [saved, setSaved] = useState(false);

    const changeValue = (key, value) => {
        setValues({ ...values, [key]: Number(value) });
        setSaved(false);
    };

    // 다섯 항목의 평균으로 추천 강도를 정합니다.
    const average =
        (values.energy + values.sleep + values.muscle + values.mental + values.weather) / 5;

    let recommend = { text: "🔥 고강도 인터벌 러닝 최적기!", color: "var(--accent-teal)" };
    if (average < 40) {
        recommend = { text: "😴 오늘은 휴식 권장", color: "var(--accent-red)" };
    } else if (average < 75) {
        recommend = { text: "🏃 가벼운 존2 조깅 추천", color: "var(--accent-cyan)" };
    }

    return (
        <div className="stack-grid">
            {/* 평균이 40 미만이면 경고 배너가 나타납니다. */}
            <WarningBanner
                warning={average < 40}
                message="컨디션이 좋지 않습니다. 오늘은 무리하지 말고 쉬어 가세요."
            />

            {/* 입력 */}
            <div className="cyber-card">
                <h4 className="card-heading card-heading-mid">오늘 컨디션 입력</h4>
                <p className="card-question">전반적인 몸 상태는?</p>

                <div className="emoji-picker">
                    {feelings.map((emoji) => (
                        <button
                            key={emoji}
                            type="button"
                            className={emoji === feel ? "emoji-option selected" : "emoji-option"}
                            aria-pressed={emoji === feel}
                            onClick={() => {
                                setFeel(emoji);
                                setSaved(false);
                            }}
                        >
                            {emoji}
                        </button>
                    ))}
                </div>

                {gauges.map((gauge) => (
                    <div key={gauge.key}>
                        <div className="slider-row">
                            <label htmlFor={`slider-${gauge.key}`}>{gauge.label}</label>
                            <span className="mono">{values[gauge.key]}</span>
                        </div>
                        <input
                            id={`slider-${gauge.key}`}
                            type="range"
                            className="range-slider"
                            min="0"
                            max="100"
                            value={values[gauge.key]}
                            onChange={(event) => changeValue(gauge.key, event.target.value)}
                        />
                    </div>
                ))}

                <button type="button" className="btn-action btn-save" onClick={() => setSaved(true)}>
                    오늘 컨디션 저장 ✓
                </button>
                {saved && (
                    <p className="save-message">
                        {feel} 오늘의 컨디션 지표가 업데이트되었습니다.
                    </p>
                )}
            </div>

            {/* 결과 */}
            <div className="cyber-card">
                {gauges.map((gauge) => {
                    const value = values[gauge.key];
                    // 값이 0이면 숫자를 회색으로 표시합니다.
                    const textColor = value > 0 ? gauge.color : "#4B5563";

                    return (
                        <div key={gauge.key} className="stat-bar-box">
                            <div className="slider-row slider-row-top">
                                <span className="muted">{gauge.outLabel}</span>
                                <span style={{ color: textColor }}>{value}%</span>
                            </div>
                            <div className="stat-bar-track">
                                <div
                                    className="stat-bar-fill"
                                    style={{ width: `${value}%`, background: gauge.color }}
                                ></div>
                            </div>
                        </div>
                    );
                })}

                <div className="recommend-box">
                    <span className="recommend-label">오늘의 러닝 추천 강도</span>
                    <div className="recommend-text" style={{ color: recommend.color }}>
                        {recommend.text}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ConditionTracker;