import { Search, Bell, Menu, Sun, Moon } from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import "./Shell.css";

export default function Topbar({ activePage, setSidebarOpen }) {
  const { darkMode, toggleTheme } = useTheme();

  return (
    <header className="topbar">
      <div className="topbar-left">
        <button className="topbar-icon mobile-menu" onClick={() => setSidebarOpen(true)}>
          <Menu size={21} />
        </button>
        <div>
          <p className="topbar-eyebrow">YOUR PERSONAL SPACE</p>
          <h1>{activePage}</h1>
        </div>
      </div>

      <div className="topbar-actions">
        <div className="topbar-search">
          <Search size={17} />
          <input type="search" placeholder="Search..." />
        </div>

        <button className="topbar-icon" onClick={toggleTheme} aria-label="Toggle theme">
          {darkMode ? <Sun size={19} /> : <Moon size={19} />}
        </button>

        <button className="topbar-icon" aria-label="Notifications">
          <Bell size={19} />
        </button>

        <div className="topbar-avatar">S</div>
      </div>
    </header>
  );
}
