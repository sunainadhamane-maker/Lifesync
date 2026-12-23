import { useState } from "react";
import "./App.css";

import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";

import Dashboard from "./pages/Dashboard";
import Tasks from "./pages/Tasks";
import LifeSyncPages from "./pages/LifeSyncPages";

import { useTheme } from "./context/ThemeContext";

function App() {
  const [activePage, setActivePage] = useState("Overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const { darkMode } = useTheme();

  function renderPage() {
    switch (activePage) {
      case "Overview":
        return <Dashboard setActivePage={setActivePage} />;

      case "My Tasks":
        return <Tasks />;

      case "Planner":
      case "Weather":
      case "Notes":
      case "Analytics":
      case "Settings":
        return <LifeSyncPages page={activePage} />;

      default:
        return <Dashboard setActivePage={setActivePage} />;
    }
  }

  return (
    <div className={`app-shell ${darkMode ? "dark-mode" : ""}`}>
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />

      <main className="main-content">
        <Topbar
          activePage={activePage}
          setSidebarOpen={setSidebarOpen}
        />

        {renderPage()}

        <footer className="footer">
          <span>© 2026 LifeSync. Stay organized, live better.</span>
          <span>
            Made with care <span className="footer-heart">♥</span>
          </span>
        </footer>
      </main>
    </div>
  );
}

export default App;