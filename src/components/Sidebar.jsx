import {
  LayoutDashboard, CheckSquare, CalendarDays, CloudSun,
  NotebookPen, ChartNoAxesCombined, Settings, X
} from "lucide-react";
import "./Shell.css";

const navigation = [
  { name: "Overview", icon: LayoutDashboard },
  { name: "My Tasks", icon: CheckSquare },
  { name: "Planner", icon: CalendarDays },
  { name: "Weather", icon: CloudSun },
  { name: "Notes", icon: NotebookPen },
  { name: "Analytics", icon: ChartNoAxesCombined },
  { name: "Settings", icon: Settings }
];

export default function Sidebar({
  activePage,
  setActivePage,
  sidebarOpen,
  setSidebarOpen
}) {
  return (
    <>
      {sidebarOpen && (
        <div className="sidebar-overlay" onClick={() => setSidebarOpen(false)} />
      )}

      <aside className={`sidebar ${sidebarOpen ? "sidebar-open" : ""}`}>
        <div className="sidebar-brand">
          <div className="brand-logo">L</div>
          <span>LifeSync</span>
          <button className="sidebar-close" onClick={() => setSidebarOpen(false)}>
            <X size={20} />
          </button>
        </div>

        <p className="sidebar-label">MENU</p>

        <nav className="sidebar-navigation">
          {navigation.map(item => {
            const Icon = item.icon;
            return (
              <button
                key={item.name}
                className={`sidebar-link ${activePage === item.name ? "active" : ""}`}
                onClick={() => {
                  setActivePage(item.name);
                  setSidebarOpen(false);
                }}
              >
                <Icon size={19} />
                <span>{item.name}</span>
              </button>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-tip">
            <span>✨ Your daily reminder</span>
            <p>Small steps every day create big results.</p>
          </div>
        </div>
      </aside>
    </>
  );
}
