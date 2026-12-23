/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useState } from "react";

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("lifesync_theme") === "dark";
  });

  useEffect(() => {
    localStorage.setItem("lifesync_theme", darkMode ? "dark" : "light");
    document.documentElement.classList.toggle("dark-mode", darkMode);
  }, [darkMode]);

  function toggleTheme() {
    setDarkMode(current => !current);
  }

  return (
    <ThemeContext.Provider value={{ darkMode, setDarkMode, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme must be used inside ThemeProvider");
  return context;
}
