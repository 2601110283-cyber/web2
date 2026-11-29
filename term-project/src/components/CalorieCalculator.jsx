import { useState } from "react";

// 체중, 거리, 페이스로 소모 칼로리를 계산합니다.
function CalorieCalculator() {
    const [weight, setWeight] = useState("");
    const [dist, setDist] = useState("");
    const [pace, setPace] = useState("70");
    const [result, setResult] = useState(null);

    const calculateCalorie = () => {
        // 입력하지 않으면 체중 65kg, 거리 5km로 계산합니다.
        const w = parseFloat(weight) || 65;
        const d = parseFloat(dist) || 5;
        const p = parseFloat(pace);

        setResult(Math.round(w * d * (p / 70) * 1.036));
    };

    return (
        <div className="cyber-card">
            <h4 className="card-heading">🔥 칼로리 계산기</h4>

            <div className="form-group">
                <label htmlFor="calc-weight">체중 (KG)</label>
                <input
                    id="calc-weight"
                    type="number"
                    className="form-input"
                    placeholder="예: 65"
                    value={weight}
                    onChange={(event) => setWeight(event.target.value)}
                />
            </div>

            <div className="form-group">
                <label htmlFor="calc-dist">거리 (KM)</label>
                <input
                    id="calc-dist"
                    type="number"
                    step="0.1"
                    className="form-input"
                    placeholder="예: 5"
                    value={dist}
                    onChange={(event) => setDist(event.target.value)}
                />
            </div>

            <div className="form-group">
                <label htmlFor="calc-pace">페이스</label>
                <select
                    id="calc-pace"
                    className="form-input"
                    value={pace}
                    onChange={(event) => setPace(event.target.value)}
                >
                    <option value="65">가볍게 (7~8 min/km)</option>
                    <option value="70">보통 (6~7 min/km)</option>
                    <option value="80">빠르게 (4~5 min/km)</option>
                </select>
            </div>

            <button type="button" className="btn-action" onClick={calculateCalorie}>
                칼로리 계산하기
            </button>

            {result !== null && <div className="cal-result">예상 소모량 : 약 {result} kcal</div>}
        </div>
    );
}

export default CalorieCalculator;