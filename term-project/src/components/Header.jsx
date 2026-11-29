import { useContext, useEffect, useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import ThemeContext from "./ThemeContext";

// 머리글입니다. 아래로 스크롤하면 숨고, 위로 올리면 다시 나타납니다.
function Header() {
    const { theme, toggleTheme } = useContext(ThemeContext);
    const [hidden, setHidden] = useState(false);
    const lastScrollY = useRef(0); // 직전 스크롤 위치를 기억합니다.

    useEffect(() => {
        const handleScroll = () => {
            const currentScrollY = window.scrollY;

            if (currentScrollY <= 0) {
                setHidden(false); // 맨 위에서는 항상 표시
            } else if (currentScrollY > lastScrollY.current && currentScrollY > 80) {
                setHidden(true); // 아래로 내려가는 중이면 숨김
            } else {
                setHidden(false); // 위로 올라가는 중이면 표시
            }

            lastScrollY.current = currentScrollY;
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const linkClass = ({ isActive }) => (isActive ? "active" : "");

    return (
        <header className={hidden ? "hide-header" : ""}>
            <div className="header-container">
                <Link to="/">
                    <h1>STRIDE</h1>
                </Link>

                <div className="header-right">
                    <nav>
                        <ul>
                            <li>
                                <NavLink to="/" end className={linkClass}>
                                    HOME
                                </NavLink>
                            </li>
                            <li>
                                <NavLink to="/diary" className={linkClass}>
                                    DIARY
                                </NavLink>
                            </li>
                            <li>
                                <NavLink to="/spots" className={linkClass}>
                                    SPOTS
                                </NavLink>
                            </li>
                        </ul>
                    </nav>

                    {/* 다크·라이트 모드 전환 버튼 */}
                    <button type="button" className="theme-toggle" onClick={toggleTheme}>
                        {theme === "dark" ? "☀ LIGHT" : "🌙 DARK"}
                    </button>
                </div>
            </div>
        </header>
    );
}

export default Header;