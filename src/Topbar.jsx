import {
  Bell,
  Menu,
  Moon,
  Sun
} from "lucide-react";

import { useTheme } from "../context/ThemeContext";

export default function Topbar({ activePage, setSidebarOpen }) {
  const { darkMode, toggleTheme } = useTheme();

  return (
    <header className="topbar">
      <div className="topbar-left">
        <button
          className="mobile-menu icon-btn"
          onClick={() => setSidebarOpen(true)}
          aria-label="Open menu"
        >
          <Menu size={21} />
        </button>

        <div>
          <p className="welcome-text">Welcome back!</p>
          <h1>{activePage}</h1>
        </div>
      </div>

      <div className="topbar-actions">
        <button
          className="top-icon-btn"
          onClick={toggleTheme}
          aria-label="Toggle theme"
        >
          {darkMode ? <Sun size={19} /> : <Moon size={19} />}
        </button>

        <button
          className="top-icon-btn notification-btn"
          aria-label="Notifications"
        >
          <Bell size={19} />
          <span />
        </button>

        <div className="top-avatar">S</div>
      </div>
    </header>
  );
}