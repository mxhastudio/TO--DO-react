import { useState, useEffect } from "react";
import logo from "../assets/react.svg";

export default function Header() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "gTwo"  // saved theme ya default
  });

  useEffect(() => {
    document.documentElement.removeAttribute("class");
    document.documentElement.classList.add(theme);
    localStorage.setItem("theme", theme);  // har change pe save
  }, [theme]);  // [theme] dependency bhi add karo!

  return (
    <>
      <header>
        <div className="logo">
          <img src={logo} alt="" />
          <span>TaskApp</span>
        </div>
        <div className="themeSelector">
          <span className={theme === "light" ? "light activeTheme" : "light"} onClick={() => setTheme("light")}></span>
          <span className={theme === "medium" ? "medium activeTheme" : "medium"} onClick={() => setTheme("medium")}></span>
          <span className={theme === "dark" ? "dark activeTheme" : "dark"} onClick={() => setTheme("dark")}></span>
          <span className={theme === "gOne" ? "gOne activeTheme" : "gOne"} onClick={() => setTheme("gOne")}></span>
          <span className={theme === "gTwo" ? "gTwo activeTheme" : "gTwo"} onClick={() => setTheme("gTwo")}></span>
          <span className={theme === "gThree" ? "gThree activeTheme" : "gThree"} onClick={() => setTheme("gThree")}></span>
        </div>
      </header>
    </>
  );
}