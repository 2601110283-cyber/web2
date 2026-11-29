// 한 번 더 확인을 받는 창입니다. 제목, 내용, 버튼을 눌렀을 때 할 일을 props로 받습니다.
function ConfirmDialog({ title, message, onConfirm, onCancel }) {
    return (
        <div className="dialog-backdrop" onClick={onCancel}>
            <div
                className="dialog-box"
                role="dialog"
                aria-modal="true"
                aria-label={title}
                onClick={(event) => event.stopPropagation()}
            >
                <h4 className="dialog-title">{title}</h4>
                <p className="dialog-message">{message}</p>

                <div className="dialog-buttons">
                    <button type="button" className="dialog-cancel" onClick={onCancel} autoFocus>
                        취소
                    </button>
                    <button type="button" className="dialog-confirm" onClick={onConfirm}>
                        삭제
                    </button>
                </div>
            </div>
        </div>
    );
}

export default ConfirmDialog;