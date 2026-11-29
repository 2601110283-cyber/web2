import { useState } from "react";
import { initialRunLogs } from "../data/runningData";
import ConfirmDialog from "./ConfirmDialog";

// 최근 러닝 기록을 보여 주고, 기록을 추가하거나 삭제합니다.
function RunLog() {
    const [runLogs, setRunLogs] = useState(initialRunLogs);
    const [input, setInput] = useState("");
    const [deleteTarget, setDeleteTarget] = useState(null); // 삭제하려는 기록

    const addQuickRun = (event) => {
        event.preventDefault();

        const value = parseFloat(input);
        if (!value) return;

        // 오늘 날짜를 "06.28" 형태로 만듭니다.
        const today = new Date();
        const month = String(today.getMonth() + 1).padStart(2, "0");
        const day = String(today.getDate()).padStart(2, "0");

        // 새 기록을 맨 앞에 넣습니다.
        setRunLogs([{ id: Date.now(), date: `${month}.${day}`, dist: value }, ...runLogs]);
        setInput("");
    };

    // 확인 창에서 "삭제"를 누르면 해당 기록만 빼고 다시 저장합니다.
    const deleteRun = () => {
        setRunLogs(runLogs.filter((log) => log.id !== deleteTarget.id));
        setDeleteTarget(null);
    };

    return (
        <div className="cyber-card">
            <h4 className="card-heading card-heading-tight">📋 최근 러닝 기록</h4>

            {runLogs.length === 0 && <p className="log-empty">아직 기록이 없습니다.</p>}

            <ul className="log-list">
                {runLogs.slice(0, 5).map((log) => {
                    // 12km를 가득 찬 막대로 보고 비율을 계산합니다.
                    const percent = Math.min(100, Math.round((log.dist / 12) * 100));

                    return (
                        <li key={log.id} className="log-item">
                            <span className="log-date">{log.date}</span>
                            <div className="log-track">
                                <div className="log-fill" style={{ width: `${percent}%` }}></div>
                            </div>
                            <span className="log-dist">{log.dist.toFixed(1)}KM</span>
                            <button
                                type="button"
                                className="log-delete"
                                aria-label={`${log.date} 기록 삭제`}
                                onClick={() => setDeleteTarget(log)}
                            >
                                ✕
                            </button>
                        </li>
                    );
                })}
            </ul>

            <form className="quick-row" onSubmit={addQuickRun}>
                <input
                    type="number"
                    step="0.1"
                    className="form-input"
                    placeholder="오늘 거리 (km)"
                    aria-label="오늘 달린 거리 (km)"
                    value={input}
                    onChange={(event) => setInput(event.target.value)}
                    required
                />
                <button type="submit" className="btn-add">
                    추가
                </button>
            </form>

            {/* 삭제하려는 기록이 있을 때만 확인 창을 보여 줍니다. */}
            {deleteTarget && (
                <ConfirmDialog
                    title="기록을 삭제할까요?"
                    message={`${deleteTarget.date}에 달린 ${deleteTarget.dist.toFixed(1)}KM 기록이 삭제됩니다.`}
                    onConfirm={deleteRun}
                    onCancel={() => setDeleteTarget(null)}
                />
            )}
        </div>
    );
}

export default RunLog;