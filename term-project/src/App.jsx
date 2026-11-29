import { useCallback, useEffect, useState } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Header from "./components/Header";
import ThemeContext from "./components/ThemeContext";
import Diary from "./pages/Diary";
import Home from "./pages/Home";
import Spots from "./pages/Spots";
import "./App.css";

function App() {
    const { pathname } = useLocation();
    const [showTopButton, setShowTopButton] = useState(false);
    const [theme, setTheme] = useState("dark");

    // 다크 모드와 라이트 모드를 서로 바꿉니다.
    const toggleTheme = useCallback(() => {
        setTheme(theme === "dark" ? "light" : "dark");
    }, [theme]);

    // theme 값이 바뀌면 body의 클래스를 바꿔서 전체 색을 바꿉니다.
    useEffect(() => {
        document.body.className = theme;
    }, [theme]);

    // 다른 페이지로 이동하면 화면을 맨 위로 올립니다.
    useEffect(() => {
        window.scrollTo({ top: 0, behavior: "instant" });
    }, [pathname]);

    // 300px 넘게 내려가면 맨 위로 가는 버튼을 보여 줍니다.
    useEffect(() => {
        const handleScroll = () => setShowTopButton(window.scrollY > 300);

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
            <Header />

            <main>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/diary" element={<Diary />} />
                    <Route path="/spots" element={<Spots />} />
                </Routes>
            </main>

            <footer>
                <p>© 2026 STRIDE : STEP TO MASTER RUNNER.</p>
            </footer>

            <button
                type="button"
                className={showTopButton ? "scroll-top-btn visible" : "scroll-top-btn"}
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                aria-label="맨 위로 이동"
            >
                ▲
            </button>
        </ThemeContext.Provider>
    );
}

export default App;