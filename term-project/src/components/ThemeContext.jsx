import { createContext } from "react";

// 다크·라이트 모드 정보를 모든 컴포넌트에 전달하는 Context입니다.
const ThemeContext = createContext();
ThemeContext.displayName = "ThemeContext";

export default ThemeContext;