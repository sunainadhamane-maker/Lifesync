// @ts-nocheck
import { useEffect, useMemo, useState } from "react";
import {
  CalendarDays, ChevronLeft, ChevronRight, Plus, Trash2,
  Pencil, Pin, Search, CloudSun, Cloud, Sun, CloudRain,
  Wind, Droplets, RefreshCw, CheckCircle2, Clock,
  Target, TrendingUp, Settings, Save, X
} from "lucide-react";
import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis,
  CartesianGrid, Tooltip, PieChart, Pie, Cell
} from "recharts";
import { useTheme } from "../context/ThemeContext";
import "./LifeSyncPages.css";

const COLORS = ["#7464e8", "#35b6a6", "#f2a65a", "#ed718b"];

function readStorage(key, fallback) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return value ?? fallback;
  } catch {
    return fallback;
  }
}

function saveStorage(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function PageHeading({ title, description, action }) {
  return (
    <div className="ls-heading">
      <div>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      {action}
    </div>
  );
}

function PlannerPage() {
  const [events, setEvents] = useState(() =>
    readStorage("lifesync_planner_events", [])
  );
  const [date, setDate] = useState(new Date());
  const [selected, setSelected] = useState(new Date());
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    title: "",
    time: "09:00",
    category: "Personal"
  });

  useEffect(() => {
    saveStorage("lifesync_planner_events", events);
  }, [events]);

  const key = (d) =>
    `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

  const firstDay = new Date(date.getFullYear(), date.getMonth(), 1);
  const daysInMonth = new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  const offset = firstDay.getDay();

  const calendarDays = [
    ...Array(offset).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1)
  ];

  const selectedKey = key(selected);
  const selectedEvents = events.filter((e) => e.date === selectedKey);

  function addEvent(e) {
    e.preventDefault();
    if (!form.title.trim()) return;

    setEvents((old) => [
      ...old,
      {
        id: Date.now(),
        title: form.title.trim(),
        time: form.time,
        category: form.category,
        date: selectedKey
      }
    ]);

    setForm({ title: "", time: "09:00", category: "Personal" });
    setShowForm(false);
  }

  function removeEvent(id) {
    setEvents((old) => old.filter((e) => e.id !== id));
  }

  return (
    <section className="ls-page">
      <PageHeading
        title="Planner"
        description="Organize your schedule and keep track of important dates."
        action={
          <button className="ls-primary" onClick={() => setShowForm(true)}>
            <Plus size={17} /> Add event
          </button>
        }
      />

      <div className="ls-planner-grid">
        <div className="ls-card">
          <div className="ls-calendar-head">
            <button className="ls-icon-btn" onClick={() =>
              setDate(new Date(date.getFullYear(), date.getMonth() - 1, 1))
            }>
              <ChevronLeft />
            </button>
            <h2>{date.toLocaleDateString("en-US", {
              month: "long", year: "numeric"
            })}</h2>
            <button className="ls-icon-btn" onClick={() =>
              setDate(new Date(date.getFullYear(), date.getMonth() + 1, 1))
            }>
              <ChevronRight />
            </button>
          </div>

          <div className="ls-calendar">
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
              <div className="ls-weekday" key={d}>{d}</div>
            ))}

            {calendarDays.map((day, i) => {
              if (!day) return <div key={`empty-${i}`} />;

              const current = new Date(date.getFullYear(), date.getMonth(), day);
              const dayKey = key(current);
              const hasEvent = events.some((e) => e.date === dayKey);
              const isSelected = dayKey === selectedKey;
              const isToday = dayKey === key(new Date());

              return (
                <button
                  key={day}
                  className={`ls-day ${isSelected ? "selected" : ""} ${isToday ? "today" : ""}`}
                  onClick={() => setSelected(current)}
                >
                  {day}
                  {hasEvent && <span className="ls-event-dot" />}
                </button>
              );
            })}
          </div>
        </div>

        <div className="ls-card">
          <h2 className="ls-card-title">
            {selected.toLocaleDateString("en-US", {
              weekday: "long", month: "long", day: "numeric"
            })}
          </h2>
          <p className="ls-muted">Your schedule for this day</p>

          {selectedEvents.length === 0 ? (
            <div className="ls-empty">
              <CalendarDays size={34} />
              <p>No events scheduled.</p>
              <button className="ls-text-btn" onClick={() => setShowForm(true)}>
                Add your first event
              </button>
            </div>
          ) : (
            <div className="ls-event-list">
              {selectedEvents.map((event) => (
                <div className="ls-event-row" key={event.id}>
                  <div className="ls-event-marker" />
                  <div className="ls-event-info">
                    <strong>{event.title}</strong>
                    <span>{event.time} · {event.category}</span>
                  </div>
                  <button className="ls-icon-btn danger" onClick={() => removeEvent(event.id)}>
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {showForm && (
        <div className="ls-modal-backdrop">
          <form className="ls-modal" onSubmit={addEvent}>
            <div className="ls-modal-head">
              <h2>Add event</h2>
              <button type="button" className="ls-icon-btn" onClick={() => setShowForm(false)}>
                <X />
              </button>
            </div>
            <label>Event name</label>
            <input
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="Enter event name"
            />
            <label>Date</label>
            <input
              type="date"
              value={selectedKey}
              onChange={(e) => {
                if (e.target.value) setSelected(new Date(`${e.target.value}T12:00:00`));
              }}
            />
            <label>Time</label>
            <input
              type="time"
              value={form.time}
              onChange={(e) => setForm({ ...form, time: e.target.value })}
            />
            <label>Category</label>
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
            >
              <option>Personal</option>
              <option>Work</option>
              <option>Study</option>
              <option>Health</option>
            </select>
            <button className="ls-primary" type="submit">Save event</button>
          </form>
        </div>
      )}
    </section>
  );
}

function WeatherPage() {
  const [city, setCity] = useState("Dhule");
  const [query, setQuery] = useState("Dhule");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function loadWeather(place = query) {
    if (!place.trim()) return;

    setLoading(true);
    setError("");

    try {
      const geoResponse = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(place)}&count=1&language=en&format=json`
      );
      if (!geoResponse.ok) throw new Error("Location search failed.");

      const geo = await geoResponse.json();
      if (!geo.results?.length) throw new Error("City not found. Try another name.");

      const location = geo.results[0];

      const response = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto`
      );

      if (!response.ok) throw new Error("Weather service is unavailable.");

      const data = await response.json();
      setWeather({ ...data, location });
      setCity(location.name);
    } catch (err) {
      setError(err.message || "Could not load weather.");
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => {
    const timer = setTimeout(() => { loadWeather("Dhule"); }, 0);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function weatherDescription(code) {
    if (code === 0) return "Clear sky";
    if ([1, 2, 3].includes(code)) return "Partly cloudy";
    if ([45, 48].includes(code)) return "Foggy";
    if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(code)) return "Rain";
    if ([71, 73, 75, 85, 86].includes(code)) return "Snow";
    if ([95, 96, 99].includes(code)) return "Thunderstorm";
    return "Cloudy";
  }

  const current = weather?.current;
  const daily = weather?.daily;

  return (
    <section className="ls-page">
      <PageHeading
        title="Weather"
        description="Check current conditions and the upcoming forecast."
      />

      <form className="ls-weather-search" onSubmit={(e) => {
        e.preventDefault();
        loadWeather();
      }}>
        <Search size={19} />
        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search city..." />
        <button className="ls-primary" type="submit">
          {loading ? "Loading..." : "Search"}
        </button>
      </form>

      {error && <div className="ls-error">{error}</div>}

      {current && (
        <>
          <div className="ls-weather-hero">
            <div>
              <p className="ls-weather-location">{city}, {weather.location?.country}</p>
              <h2>{Math.round(current.temperature_2m)}°</h2>
              <p>{weatherDescription(current.weather_code)}</p>
              <span>Feels like {Math.round(current.apparent_temperature)}°</span>
            </div>
            <div className="ls-weather-icon">
              {current.weather_code === 0 ? <Sun size={76} /> :
                [61, 63, 65, 80, 81, 82].includes(current.weather_code) ?
                  <CloudRain size={76} /> : <CloudSun size={76} />}
            </div>
          </div>

          <div className="ls-weather-stats">
            <div className="ls-card ls-weather-stat">
              <Droplets />
              <span>Humidity</span>
              <strong>{current.relative_humidity_2m}%</strong>
            </div>
            <div className="ls-card ls-weather-stat">
              <Wind />
              <span>Wind speed</span>
              <strong>{current.wind_speed_10m} km/h</strong>
            </div>
            <div className="ls-card ls-weather-stat">
              <Cloud />
              <span>Precipitation</span>
              <strong>{current.precipitation} mm</strong>
            </div>
          </div>

          <div className="ls-card">
            <h2 className="ls-card-title">7-day forecast</h2>
            <div className="ls-forecast">
              {daily?.time?.map((day, i) => (
                <div className="ls-forecast-day" key={day}>
                  <strong>{new Date(`${day}T12:00:00`).toLocaleDateString("en-US", {
                    weekday: "short"
                  })}</strong>
                  <CloudSun size={25} />
                  <span>{Math.round(daily.temperature_2m_max[i])}° / {Math.round(daily.temperature_2m_min[i])}°</span>
                </div>
              ))}
            </div>
          </div>

          <button className="ls-refresh" onClick={() => loadWeather(city)}>
            <RefreshCw size={16} /> Refresh weather
          </button>
          <p className="ls-muted">Weather data provided by Open-Meteo.</p>
        </>
      )}
    </section>
  );
}

function NotesPage() {
  const [notes, setNotes] = useState(() =>
    readStorage("lifesync_notes", [])
  );
  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState(null);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("Personal");

  useEffect(() => {
    saveStorage("lifesync_notes", notes);
  }, [notes]);

  function openNote(note = null) {
    setEditing(note?.id ?? "new");
    setTitle(note?.title ?? "");
    setContent(note?.content ?? "");
    setCategory(note?.category ?? "Personal");
  }

  function saveNote(e) {
    e.preventDefault();
    if (!title.trim() && !content.trim()) return;

    if (editing === "new") {
      setNotes((old) => [{
        id: Date.now(),
        title: title.trim() || "Untitled note",
        content,
        category,
        pinned: false,
        updated: new Date().toISOString()
      }, ...old]);
    } else {
      setNotes((old) => old.map((note) =>
        note.id === editing
          ? { ...note, title: title.trim() || "Untitled note", content, category, updated: new Date().toISOString() }
          : note
      ));
    }

    setEditing(null);
  }

  function deleteNote(id) {
    setNotes((old) => old.filter((note) => note.id !== id));
  }

  function togglePin(id) {
    setNotes((old) => old.map((note) =>
      note.id === id ? { ...note, pinned: !note.pinned } : note
    ));
  }

  const filtered = useMemo(() =>
    notes
      .filter((note) =>
        `${note.title} ${note.content} ${note.category}`
          .toLowerCase().includes(search.toLowerCase())
      )
      .sort((a, b) => Number(b.pinned) - Number(a.pinned)),
    [notes, search]
  );

  return (
    <section className="ls-page">
      <PageHeading
        title="Notes"
        description="Capture ideas, save important information and stay organized."
        action={
          <button className="ls-primary" onClick={() => openNote()}>
            <Plus size={17} /> New note
          </button>
        }
      />

      <div className="ls-search-box">
        <Search size={18} />
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search your notes..." />
      </div>

      {filtered.length === 0 ? (
        <div className="ls-card ls-empty">
          <Pencil size={35} />
          <h3>No notes found</h3>
          <p>Create a note or try another search.</p>
        </div>
      ) : (
        <div className="ls-notes-grid">
          {filtered.map((note) => (
            <article className="ls-note-card" key={note.id}>
              <div className="ls-note-top">
                <span className="ls-category">{note.category}</span>
                <button className="ls-icon-btn" onClick={() => togglePin(note.id)}>
                  <Pin size={17} fill={note.pinned ? "currentColor" : "none"} />
                </button>
              </div>
              <h3>{note.title}</h3>
              <p>{note.content}</p>
              <div className="ls-note-footer">
                <span>{new Date(note.updated).toLocaleDateString()}</span>
                <div>
                  <button className="ls-icon-btn" onClick={() => openNote(note)}><Pencil size={16} /></button>
                  <button className="ls-icon-btn danger" onClick={() => deleteNote(note.id)}><Trash2 size={16} /></button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {editing !== null && (
        <div className="ls-modal-backdrop">
          <form className="ls-modal" onSubmit={saveNote}>
            <div className="ls-modal-head">
              <h2>{editing === "new" ? "Create note" : "Edit note"}</h2>
              <button type="button" className="ls-icon-btn" onClick={() => setEditing(null)}>
                <X />
              </button>
            </div>
            <label>Title</label>
            <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Note title" />
            <label>Category</label>
            <select value={category} onChange={(e) => setCategory(e.target.value)}>
              <option>Personal</option>
              <option>Work</option>
              <option>Study</option>
              <option>Ideas</option>
            </select>
            <label>Content</label>
            <textarea rows="7" value={content} onChange={(e) => setContent(e.target.value)} placeholder="Write your note..." />
            <button className="ls-primary" type="submit"><Save size={16} /> Save note</button>
          </form>
        </div>
      )}
    </section>
  );
}

function AnalyticsPage() {
  const [events] = useState(() => readStorage("lifesync_planner_events", []));
  const [notes] = useState(() => readStorage("lifesync_notes", []));

  const taskCandidates = [
    "lifesync_tasks",
    "tasks",
    "lifesyncTasks"
  ];

  let tasks = [];
  for (const key of taskCandidates) {
    const value = readStorage(key, null);
    if (Array.isArray(value)) {
      tasks = value;
      break;
    }
  }

  const completed = tasks.filter((task) =>
    task.done === true || task.completed === true
  ).length;

  const pending = Math.max(0, tasks.length - completed);
  const completionRate = tasks.length
    ? Math.round((completed / tasks.length) * 100)
    : 0;

  const chartData = [
    { name: "Completed", value: completed },
    { name: "Pending", value: pending }
  ];

  const categoryData = ["Work", "Study", "Personal", "Other"].map((name) => ({
    name,
    value: tasks.filter((task) => task.category === name).length
  }));

  return (
    <section className="ls-page">
      <PageHeading
        title="Analytics"
        description="Understand your activity and track your productivity."
      />

      <div className="ls-stats-grid">
        <div className="ls-card ls-stat-card">
          <div className="ls-stat-icon purple"><Target /></div>
          <span>Total tasks found</span>
          <strong>{tasks.length}</strong>
        </div>
        <div className="ls-card ls-stat-card">
          <div className="ls-stat-icon green"><CheckCircle2 /></div>
          <span>Completed tasks</span>
          <strong>{completed}</strong>
        </div>
        <div className="ls-card ls-stat-card">
          <div className="ls-stat-icon orange"><Clock /></div>
          <span>Pending tasks</span>
          <strong>{pending}</strong>
        </div>
        <div className="ls-card ls-stat-card">
          <div className="ls-stat-icon pink"><Pencil /></div>
          <span>Saved notes</span>
          <strong>{notes.length}</strong>
        </div>
      </div>

      <div className="ls-chart-grid">
        <div className="ls-card">
          <h2 className="ls-card-title">Task completion</h2>
          <div className="ls-chart">
            {tasks.length === 0 ? (
              <div className="ls-empty">
                <TrendingUp size={32} />
                <p>Add tasks to see your productivity chart.</p>
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={chartData} dataKey="value" nameKey="name" outerRadius={100} label>
                    {chartData.map((entry, index) => (
                      <Cell key={entry.name} fill={COLORS[index]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            )}
          </div>
          <p className="ls-muted">Completion rate: {completionRate}%</p>
        </div>

        <div className="ls-card">
          <h2 className="ls-card-title">Tasks by category</h2>
          <div className="ls-chart">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categoryData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="value" fill="#7464e8" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="ls-card ls-progress-card">
        <div>
          <h2 className="ls-card-title">Your overall progress</h2>
          <p className="ls-muted">Based on tasks available in your browser storage.</p>
        </div>
        <strong>{completionRate}%</strong>
        <div className="ls-progress-track">
          <div style={{ width: `${completionRate}%` }} />
        </div>
        <p className="ls-muted">
          {completed} completed out of {tasks.length} tasks · {events.length} planner events · {notes.length} notes
        </p>
      </div>
    </section>
  );
}

function SettingsPage() {
  const { darkMode } = useTheme();
  const [profile, setProfile] = useState(() =>
    readStorage("lifesync_profile", {
      name: "LifeSync User",
      email: "",
      goal: "Stay organized and productive"
    })
  );
  const [saved, setSaved] = useState(false);

  function saveProfile(e) {
    e.preventDefault();
    saveStorage("lifesync_profile", profile);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  }

  return (
    <section className="ls-page">
      <PageHeading
        title="Settings"
        description="Manage your profile and application preferences."
      />

      <form className="ls-card ls-settings-card" onSubmit={saveProfile}>
        <div className="ls-settings-heading">
          <div className="ls-settings-icon"><Settings /></div>
          <div>
            <h2>Profile settings</h2>
            <p className="ls-muted">Your personal LifeSync information.</p>
          </div>
        </div>

        <label>Your name</label>
        <input
          value={profile.name}
          onChange={(e) => setProfile({ ...profile, name: e.target.value })}
          placeholder="Enter your name"
        />

        <label>Email address</label>
        <input
          type="email"
          value={profile.email}
          onChange={(e) => setProfile({ ...profile, email: e.target.value })}
          placeholder="Enter your email"
        />

        <label>Personal goal</label>
        <textarea
          rows="3"
          value={profile.goal}
          onChange={(e) => setProfile({ ...profile, goal: e.target.value })}
          placeholder="What do you want to achieve?"
        />

        <button className="ls-primary" type="submit">
          <Save size={17} /> Save settings
        </button>
        {saved && <p className="ls-success">Settings saved successfully.</p>}
      </form>

      <div className="ls-card ls-settings-card">
        <h2 className="ls-card-title">Appearance</h2>
        <div className="ls-setting-row">
          <div>
            <strong>Current theme</strong>
            <p className="ls-muted">Your current application appearance.</p>
          </div>
          <span className="ls-category">{darkMode ? "Dark mode" : "Light mode"}</span>
        </div>
        <p className="ls-muted">
          Use the theme control in your existing dashboard to change appearance.
        </p>
      </div>

      <div className="ls-card ls-settings-card">
        <h2 className="ls-card-title">About LifeSync</h2>
        <p className="ls-muted">
          LifeSync is your personal productivity dashboard for tasks,
          scheduling, weather, notes and productivity insights.
        </p>
        <p className="ls-version">LifeSync · Version 1.0.0 · 2026</p>
      </div>
    </section>
  );
}

export default function LifeSyncPages({ page }) {
  switch (page) {
    case "Planner":
      return <PlannerPage />;
    case "Weather":
      return <WeatherPage />;
    case "Notes":
      return <NotesPage />;
    case "Analytics":
      return <AnalyticsPage />;
    case "Settings":
      return <SettingsPage />;
    default:
      return <PlannerPage />;
  }
}