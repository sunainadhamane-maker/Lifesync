
import {
  LayoutDashboard,
  CheckSquare,
  CalendarDays,
  CloudSun,
  NotebookPen,
  ChartNoAxesCombined,
  Settings,
  Target,
  X
} from "lucide-react";

const navigation = [
  { name: "Overview", icon: LayoutDashboard },
  { name: "My Tasks", icon: CheckSquare },
  { name: "Planner", icon: CalendarDays },
  { name: "Weather", icon: CloudSun },
  { name: "Notes", icon: NotebookPen },
  { name: "Analytics", icon: ChartNoAxesCombined }
];

/**
 * @param {{
 * activePage: string,
 * setActivePage: (page: string) => void,
 * sidebarOpen: boolean,
 * setSidebarOpen: (open: boolean) => void
 * }} props
 */
export default function Sidebar({
  activePage,
  setActivePage,
  sidebarOpen,
  setSidebarOpen
}) {
  /** @param {string} page */
  function navigate(page) {
    setActivePage(page);
    setSidebarOpen(false);
  }

  return (
    <>
      {sidebarOpen && (
        <div
          className="mobile-overlay"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside className={`sidebar ${sidebarOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-icon">
            <Target size={23} />
          </div>

          <span>Life<span>Sync</span></span>

          <button
            className="close-sidebar"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>

        <div className="sidebar-label">MENU</div>

        <nav className="side-navigation">
          {navigation.map(item => {
            const Icon = item.icon;

            return (
              <button
                key={item.name}
                className={`nav-item ${
                  activePage === item.name ? "active" : ""
                }`}
                onClick={() => navigate(item.name)}
              >
                <Icon size={19} />
                <span>{item.name}</span>
              </button>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <button
            className={`nav-item ${
              activePage === "Settings" ? "active" : ""
            }`}
            onClick={() => navigate("Settings")}
          >
            <Settings size={19} />
            <span>Settings</span>
          </button>

          <div className="sidebar-profile">
            <div className="profile-avatar">S</div>

            <div>
              <strong>My Workspace</strong>
              <span>Personal account</span>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
