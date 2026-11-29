// 각 구역 위에 들어가는 제목 묶음입니다. 여러 페이지에서 함께 사용합니다.
function SectionHeader({ num, label, title, desc }) {
    return (
        <div className="sec-header">
      <span className="sec-num">
        {num} — {label}
      </span>
            <h3 className="sec-title">{title}</h3>
            <p className="sec-desc">{desc}</p>
            <div className="sec-bar"></div>
        </div>
    );
}

export default SectionHeader;