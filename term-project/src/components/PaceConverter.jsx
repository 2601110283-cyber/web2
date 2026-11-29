import { useState } from "react";

const unitNames = {
    pace: "페이스 (1km당 분)",
    speed: "속도 (시속 km)",
};

// 페이스와 속도는 60을 나누면 서로 바뀝니다. (6분/km ↔ 시속 10km)
function convert(value) {
    const input = parseFloat(value);
    if (Number.isNaN(input) || input <= 0) {
        return "";
    }

    const output = 60 / input;
    return (Math.round(output * 100) / 100).toString();
}

// 입력창 하나를 담당하는 컴포넌트입니다. 값은 부모(PaceConverter)가 관리합니다.
function PaceInput({ unit, value, onValueChange }) {
    return (
        <div className="form-group">
            <label htmlFor={`pace-${unit}`}>{unitNames[unit]}</label>
            <input
                id={`pace-${unit}`}
                type="number"
                step="0.1"
                min="0"
                className="form-input"
                placeholder={unit === "pace" ? "예: 6" : "예: 10"}
                value={value}
                onChange={(event) => onValueChange(event.target.value)}
            />
        </div>
    );
}

// 페이스를 넣으면 속도가, 속도를 넣으면 페이스가 자동으로 계산됩니다.
function PaceConverter() {
    const [value, setValue] = useState("");
    const [unit, setUnit] = useState("pace"); // 마지막으로 입력한 쪽

    const handlePaceChange = (newValue) => {
        setValue(newValue);
        setUnit("pace");
    };

    const handleSpeedChange = (newValue) => {
        setValue(newValue);
        setUnit("speed");
    };

    const pace = unit === "speed" ? convert(value) : value;
    const speed = unit === "pace" ? convert(value) : value;

    // 페이스에 따라 러닝 강도를 알려 줍니다.
    const paceNumber = parseFloat(pace);
    let verdict = "";
    if (paceNumber > 0) {
        if (paceNumber < 5) verdict = "빠르게 달리는 페이스입니다.";
        else if (paceNumber <= 7) verdict = "보통 페이스입니다.";
        else verdict = "가볍게 달리는 페이스입니다.";
    }

    return (
        <div className="cyber-card">
            <h4 className="card-heading">⏱ 페이스 변환기</h4>

            <PaceInput unit="pace" value={pace} onValueChange={handlePaceChange} />
            <PaceInput unit="speed" value={speed} onValueChange={handleSpeedChange} />

            {verdict !== "" && <div className="cal-result">{verdict}</div>}
        </div>
    );
}

export default PaceConverter;