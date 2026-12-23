
import { useEffect, useState } from "react";
import {
  LayoutDashboard, CheckSquare, CalendarDays, CloudSun,
  NotebookPen, ChartNoAxesCombined, Settings, Bell, Search,
  Plus, Menu, Sun, Moon, ArrowUpRight, Clock,
  CheckCircle2, Circle, Pencil, Trash2, X,
  Target, TrendingUp, Cloud, Wind, Droplets
} from "lucide-react";
import "./App.css";

/**
 * @typedef {Object} Task
 * @property {number} id
 * @property {string} title
 * @property {string} category
 * @property {string} time
 * @property {boolean} done
 */

/** @type {Task[]} */
const initialTasks = [
  { id: 1, title: "Complete project documentation", category: "Work", time: "10:30 AM", done: false },
  { id: 2, title: "Review JavaScript concepts", category: "Study", time: "12:00 PM", done: true },
  { id: 3, title: "Prepare weekly schedule", category: "Personal", time: "02:00 PM", done: false },
  { id: 4, title: "Update project dashboard", category: "Work", time: "04:30 PM", done: false }
];

const navigation = [
  { name: "Overview", icon: LayoutDashboard },
  { name: "My Tasks", icon: CheckSquare },
  { name: "Planner", icon: CalendarDays },
  { name: "Weather", icon: CloudSun },
  { name: "Notes", icon: NotebookPen },
  { name: "Analytics", icon: ChartNoAxesCombined }
];

/** @returns {Task[]} */
function loadTasks() {
  try {
    const saved = localStorage.getItem("lifesync_tasks");
    if (saved) {
      /** @type {unknown} */
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) return /** @type {Task[]} */ (parsed);
    }
  } catch {
    return initialTasks;
  }
  return initialTasks;
}

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [activePage, setActivePage] = useState("Overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(/** @type {number | null} */ (null));
  const [formTitle, setFormTitle] = useState("");
  const [formCategory, setFormCategory] = useState("Work");
  const [formTime, setFormTime] = useState("");

  /** @type {[Task[], import("react").Dispatch<import("react").SetStateAction<Task[]>>]} */
  const [tasks, setTasks] = useState(loadTasks);

  useEffect(() => {
    localStorage.setItem("lifesync_tasks", JSON.stringify(tasks));
  }, [tasks]);

  let completed = 0;
  for (const task of tasks) {
    if (task.done) completed++;
  }

  const pending = tasks.length - completed;
  const progress = tasks.length
    ? Math.round((completed / tasks.length) * 100)
    : 0;

  /** @type {Task[]} */
  const filteredTasks = [];

  for (const task of tasks) {
    const matchesSearch = task.title.toLowerCase().includes(search.toLowerCase());
    const matchesFilter =
      filter === "All" ||
      (filter === "Pending" && !task.done) ||
      (filter === "Completed" && task.done);

    if (matchesSearch && matchesFilter) {
      filteredTasks.push(task);
    }
  }

  function openAddModal() {
    setEditingId(null);
    setFormTitle("");
    setFormCategory("Work");
    setFormTime("");
    setModalOpen(true);
  }

  /** @param {Task} task */
  function openEditModal(task) {
    setEditingId(task.id);
    setFormTitle(task.title);
    setFormCategory(task.category);
    setFormTime(task.time);
    setModalOpen(true);
  }

  /** @param {number} id */
  function toggleTask(id) {
    /** @type {Task[]} */
    const updatedTasks = [];

    for (const task of tasks) {
      if (task.id === id) {
        updatedTasks.push({ ...task, done: !task.done });
      } else {
        updatedTasks.push(task);
      }
    }

    setTasks(updatedTasks);
  }

  /** @param {number} id */
  function deleteTask(id) {
    if (!window.confirm("Are you sure you want to delete this task?")) return;

    /** @type {Task[]} */
    const updatedTasks = [];

    for (const task of tasks) {
      if (task.id !== id) updatedTasks.push(task);
    }

    setTasks(updatedTasks);
  }

  /** @param {import("react").FormEvent<HTMLFormElement>} event */
  function saveTask(event) {
    event.preventDefault();

    if (!formTitle.trim()) return;

    if (editingId !== null) {
      /** @type {Task[]} */
      const updatedTasks = [];

      for (const task of tasks) {
        if (task.id === editingId) {
          updatedTasks.push({
            ...task,
            title: formTitle.trim(),
            category: formCategory,
            time: formTime || "No time set"
          });
        } else {
          updatedTasks.push(task);
        }
      }

      setTasks(updatedTasks);
    } else {
      const newTask = {
        id: Date.now(),
        title: formTitle.trim(),
        category: formCategory,
        time: formTime || "No time set",
        done: false
      };

      setTasks([...tasks, newTask]);
    }

    setModalOpen(false);
    setEditingId(null);
  }

  /** @param {import("react").ChangeEvent<HTMLInputElement>} event */
  function handleSearchChange(event) {
    setSearch(event.target.value);
  }

  /** @param {import("react").ChangeEvent<HTMLInputElement>} event */
  function handleTitleChange(event) {
    setFormTitle(event.target.value);
  }

  /** @param {import("react").ChangeEvent<HTMLSelectElement>} event */
  function handleCategoryChange(event) {
    setFormCategory(event.target.value);
  }

  /** @param {import("react").ChangeEvent<HTMLInputElement>} event */
  function handleTimeChange(event) {
    setFormTime(event.target.value);
  }

  /** @param {import("react").MouseEvent<HTMLDivElement>} event */
  function handleModalContentClick(event) {
    event.stopPropagation();
  }

  function renderTasks() {
    return (
      <section className="panel tasks-panel">
        <div className="panel-heading">
          <div>
            <h2>My Tasks</h2>
            <p>Keep track of what you need to do.</p>
          </div>

          <button className="primary-btn add-task-btn" onClick={openAddModal}>
            <Plus size={17} /> Add Task
          </button>
        </div>

        <div className="task-toolbar">
          <div className="task-filters">
            {["All", "Pending", "Completed"].map(option => (
              <button
                key={option}
                className={`filter-btn ${filter === option ? "active" : ""}`}
                onClick={() => setFilter(option)}
              >
                {option}
              </button>
            ))}
          </div>

          <div className="task-search">
            <Search size={16} />
            <input
              type="search"
              placeholder="Search tasks..."
              value={search}
              onChange={handleSearchChange}
            />
          </div>
        </div>

        <div className="task-list">
          {filteredTasks.length === 0 ? (
            <div className="empty-state">
              <CheckCircle2 size={34} />
              <h3>No tasks found</h3>
              <p>Add a task or change your search and filter.</p>
            </div>
          ) : (
            filteredTasks.map(task => (
              <div
                className={`task-item ${task.done ? "task-completed" : ""}`}
                key={task.id}
              >
                <button
                  className="task-check"
                  onClick={() => toggleTask(task.id)}
                  aria-label={task.done ? "Mark as pending" : "Mark as completed"}
                >
                  {task.done
                    ? <CheckCircle2 size={21} />
                    : <Circle size={21} />}
                </button>

                <div className="task-info">
                  <h3>{task.title}</h3>
                  <div className="task-meta">
                    <span className={`category-tag ${task.category.toLowerCase()}`}>
                      {task.category}
                    </span>
                    <span><Clock size={13} /> {task.time}</span>
                  </div>
                </div>

                <div className="task-actions">
                  <button
                    className="icon-btn edit-btn"
                    onClick={() => openEditModal(task)}
                    aria-label="Edit task"
                  >
                    <Pencil size={16} />
                  </button>
                  <button
                    className="icon-btn delete-btn"
                    onClick={() => deleteTask(task.id)}
                    aria-label="Delete task"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </section>
    );
  }

  return (
    <div className={`app-shell ${darkMode ? "dark-mode" : ""}`}>
      {sidebarOpen && (
        <div
          className="mobile-overlay"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside className={`sidebar ${sidebarOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-icon"><Target size={23} /></div>
          <span>Life<span>Sync</span></span>
          <button
            className="close-sidebar"
            onClick={() => setSidebarOpen(false)}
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
                className={`nav-item ${activePage === item.name ? "active" : ""}`}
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
          <button
            className={`nav-item ${activePage === "Settings" ? "active" : ""}`}
            onClick={() => {
              setActivePage("Settings");
              setSidebarOpen(false);
            }}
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

      <main className="main-content">
        <header className="topbar">
          <div className="topbar-left">
            <button
              className="mobile-menu icon-btn"
              onClick={() => setSidebarOpen(true)}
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
              onClick={() => setDarkMode(!darkMode)}
              aria-label="Toggle theme"
            >
              {darkMode ? <Sun size={19} /> : <Moon size={19} />}
            </button>

            <button className="top-icon-btn notification-btn" aria-label="Notifications">
              <Bell size={19} />
              <span />
            </button>

            <div className="top-avatar">S</div>
          </div>
        </header>

        {activePage === "Overview" && (
          <>
            <section className="welcome-banner">
              <div>
                <span className="banner-eyebrow">YOUR PERSONAL SPACE</span>
                <h2>Make today count.</h2>
                <p>Stay focused, stay organized, and make progress every day.</p>
              </div>

              <div className="banner-art">
                <div className="banner-orbit orbit-one" />
                <div className="banner-orbit orbit-two" />
                <Target size={72} strokeWidth={1.3} />
              </div>
            </section>

            <section className="stats-grid">
              <div className="stat-card">
                <div className="stat-icon purple"><CheckSquare size={21} /></div>
                <span className="stat-label">Total Tasks</span>
                <strong>{tasks.length}</strong>
                <small><ArrowUpRight size={14} /> Your task list</small>
              </div>

              <div className="stat-card">
                <div className="stat-icon green"><CheckCircle2 size={21} /></div>
                <span className="stat-label">Completed</span>
                <strong>{completed}</strong>
                <small>Tasks finished</small>
              </div>

              <div className="stat-card">
                <div className="stat-icon orange"><Clock size={21} /></div>
                <span className="stat-label">Pending</span>
                <strong>{pending}</strong>
                <small>Still to do</small>
              </div>

              <div className="stat-card">
                <div className="stat-icon blue"><TrendingUp size={21} /></div>
                <span className="stat-label">Productivity</span>
                <strong>{progress}%</strong>
                <small>Completion rate</small>
              </div>
            </section>

            <div className="dashboard-grid">
              {renderTasks()}

              <div className="right-column">
                <section className="panel progress-panel">
                  <div className="panel-heading">
                    <div>
                      <h2>Daily Progress</h2>
                      <p>Your task completion</p>
                    </div>
                    <TrendingUp size={20} className="muted-icon" />
                  </div>

                  <div className="progress-circle" style={{ "--progress": `${progress}%` }}>
                    <div className="progress-inner">
                      <strong>{progress}%</strong>
                      <span>Completed</span>
                    </div>
                  </div>

                  <div className="progress-summary">
                    <span><i className="legend-dot purple-dot" /> Completed</span>
                    <strong>{completed}</strong>
                  </div>

                  <div className="progress-summary">
                    <span><i className="legend-dot gray-dot" /> Remaining</span>
                    <strong>{pending}</strong>
                  </div>
                </section>

                <section className="panel weather-panel">
                  <div className="panel-heading">
                    <div>
                      <h2>Weather Overview</h2>
                      <p>Weather preview</p>
                    </div>
                    <CloudSun size={21} className="weather-heading-icon" />
                  </div>

                  <div className="weather-main">
                    <CloudSun size={52} />
                    <div>
                      <strong>--°</strong>
                      <span>Connect weather API</span>
                    </div>
                  </div>

                  <div className="weather-details">
                    <div><Wind size={16} /><span>Wind</span><strong>--</strong></div>
                    <div><Droplets size={16} /><span>Humidity</span><strong>--</strong></div>
                  </div>

                  <button
                    className="text-link"
                    onClick={() => setActivePage("Weather")}
                  >
                    Open Weather <ArrowUpRight size={15} />
                  </button>
                </section>
              </div>
            </div>
          </>
        )}

        {activePage === "My Tasks" && renderTasks()}

        {activePage !== "Overview" && activePage !== "My Tasks" && (
          <section className="panel placeholder-panel">
            <div className="placeholder-icon">
              {activePage === "Planner" && <CalendarDays size={34} />}
              {activePage === "Weather" && <Cloud size={34} />}
              {activePage === "Notes" && <NotebookPen size={34} />}
              {activePage === "Analytics" && <ChartNoAxesCombined size={34} />}
              {activePage === "Settings" && <Settings size={34} />}
            </div>

            <h2>{activePage}</h2>
            <p>This section is ready for its next feature upgrade.</p>

            {activePage === "Settings" && (
              <button
                className="primary-btn"
                onClick={() => setDarkMode(!darkMode)}
              >
                {darkMode ? <Sun size={17} /> : <Moon size={17} />}
                Switch to {darkMode ? "Light" : "Dark"} Mode
              </button>
            )}
          </section>
        )}

        <footer className="footer">
          <span>© 2026 LifeSync. Stay organized, live better.</span>
          <span>Made with care <span className="footer-heart">♥</span></span>
        </footer>
      </main>

      {modalOpen && (
        <div className="modal-overlay" onClick={() => setModalOpen(false)}>
          <div className="task-modal" onClick={handleModalContentClick}>
            <div className="modal-heading">
              <div>
                <h2>{editingId !== null ? "Edit Task" : "Create New Task"}</h2>
                <p>Fill in the details below.</p>
              </div>

              <button
                className="icon-btn modal-close"
                onClick={() => setModalOpen(false)}
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={saveTask}>
              <label htmlFor="task-title">Task name</label>
              <input
                id="task-title"
                type="text"
                placeholder="What do you need to do?"
                value={formTitle}
                onChange={handleTitleChange}
                required
                autoFocus
              />

              <label htmlFor="task-category">Category</label>
              <select
                id="task-category"
                value={formCategory}
                onChange={handleCategoryChange}
              >
                <option>Work</option>
                <option>Study</option>
                <option>Personal</option>
              </select>

              <label htmlFor="task-time">Time</label>
              <input
                id="task-time"
                type="text"
                placeholder="Example: 10:30 AM"
                value={formTime}
                onChange={handleTimeChange}
              />

              <div className="modal-actions">
                <button
                  type="button"
                  className="secondary-btn"
                  onClick={() => setModalOpen(false)}
                >
                  Cancel
                </button>

                <button type="submit" className="primary-btn">
                  {editingId !== null ? "Save Changes" : "Add Task"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
