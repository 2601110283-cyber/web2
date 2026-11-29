// warning이 true일 때만 경고 배너를 보여 줍니다.
function WarningBanner({ warning, message }) {
    if (!warning) {
        return null;
    }

    return (
        <div className="warning-banner" role="alert">
            🚨 {message}
        </div>
    );
}

export default WarningBanner;