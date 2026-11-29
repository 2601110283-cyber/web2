import { Link } from "react-router-dom";

// 누르면 다른 페이지로 이동하는 바로가기 창입니다.
function ShortcutCard({ to, label, title, text, color }) {
    return (
        <Link to={to} className="shortcut-card" style={{ "--shortcut-color": color }}>
            <span className="shortcut-label">{label}</span>
            <span className="shortcut-title">{title}</span>
            <span className="shortcut-text">{text}</span>
            <span className="shortcut-go">페이지로 이동 ▶</span>
        </Link>
    );
}

export default ShortcutCard;