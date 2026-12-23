
// @ts-nocheck

import { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Plus,
  CalendarDays,
  Clock,
  MapPin,
  Pencil,
  Trash2,
  X,
} from "lucide-react";

const STORAGE_KEY = "lifesync_planner_events";

function loadEvents() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    const parsed = saved ? JSON.parse(saved) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function dateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function formatDate(date) {
  return date.toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function Planner() {
  const [events, setEvents] = useState(loadEvents);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(dateKey(new Date()));
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    title: "",
    time: "09:00",
    category: "Personal",
    location: "",
    description: "",
  });

  function saveEvents(updated) {
    setEvents(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  }

  function changeMonth(amount) {
    setCurrentDate(
      new Date(
        currentDate.getFullYear(),
        currentDate.getMonth() + amount,
        1
      )
    );
  }

  function openAdd() {
    setEditingId(null);
    setForm({
      title: "",
      time: "09:00",
      category: "Personal",
      location: "",
      description: "",
    });
    setShowModal(true);
  }

  function openEdit(eventItem) {
    setEditingId(eventItem.id);
    setForm({
      title: eventItem.title,
      time: eventItem.time,
      category: eventItem.category,
      location: eventItem.location || "",
      description: eventItem.description || "",
    });
    setShowModal(true);
  }

  function handleChange(event) {
    const name = event.target.name;
    const value = event.target.value;

    setForm({
      ...form,
      [name]: value,
    });
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!form.title.trim()) return;

    const item = {
      ...form,
      title: form.title.trim(),
      date: selectedDate,
    };

    if (editingId !== null) {
      const updated = [];

      for (const old of events) {
        updated.push(
          old.id === editingId ? { ...old, ...item } : old
        );
      }

      saveEvents(updated);
    } else {
      saveEvents([
        ...events,
        { ...item, id: Date.now() },
      ]);
    }

    setShowModal(false);
    setEditingId(null);
  }

  function deleteEvent(id) {
    if (!window.confirm("Delete this event?")) return;

    const updated = [];

    for (const item of events) {
      if (item.id !== id) updated.push(item);
    }

    saveEvents(updated);
  }

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const calendarDays = [];

  for (let i = 0; i < firstDay; i++) {
    calendarDays.push(null);
  }

  for (let day = 1; day <= daysInMonth; day++) {
    calendarDays.push(day);
  }

  const selectedEvents = [];

  for (const item of events) {
    if (item.date === selectedDate) {
      selectedEvents.push(item);
    }
  }

  selectedEvents.sort(function (a, b) {
    return a.time.localeCompare(b.time);
  });

  const today = dateKey(new Date());
  const upcomingEvents = [];

  for (const item of events) {
    if (item.date >= today) {
      upcomingEvents.push(item);
    }
  }

  upcomingEvents.sort(function (a, b) {
    if (a.date !== b.date) {
      return a.date.localeCompare(b.date);
    }

    return a.time.localeCompare(b.time);
  });

  const limitedUpcoming = upcomingEvents.slice(0, 5);
  const calendarElements = [];

  for (let index = 0; index < calendarDays.length; index++) {
    const day = calendarDays[index];

    if (day === null) {
      calendarElements.push(
        <div className="planner-day empty" key={`empty-${index}`} />
      );
      continue;
    }

    const date = dateKey(new Date(year, month, day));
    let hasEvent = false;

    for (const item of events) {
      if (item.date === date) {
        hasEvent = true;
        break;
      }
    }

    const isToday = date === today;
    const isSelected = date === selectedDate;

    calendarElements.push(
      <button
        type="button"
        key={date}
        className={[
          "planner-day",
          isToday ? "today" : "",
          isSelected ? "selected" : "",
        ].join(" ")}
        onClick={function () {
          setSelectedDate(date);
        }}
      >
        <span>{day}</span>
        {hasEvent && <i className="planner-dot" />}
      </button>
    );
  }

  const selectedEventElements = [];

  for (const item of selectedEvents) {
    selectedEventElements.push(
      <div className="planner-event" key={item.id}>
        <div className="planner-event-time">
          <Clock size={14} />
          {item.time}
        </div>

        <h3>{item.title}</h3>

        <span className="planner-category">{item.category}</span>

        {item.location && (
          <p className="planner-event-location">
            <MapPin size={13} />
            {item.location}
          </p>
        )}

        {item.description && (
          <p className="planner-description">{item.description}</p>
        )}

        <div className="planner-event-actions">
          <button
            type="button"
            onClick={function () {
              openEdit(item);
            }}
          >
            <Pencil size={14} /> Edit
          </button>

          <button
            type="button"
            onClick={function () {
              deleteEvent(item.id);
            }}
          >
            <Trash2 size={14} /> Delete
          </button>
        </div>
      </div>
    );
  }

  const upcomingElements = [];

  for (const item of limitedUpcoming) {
    upcomingElements.push(
      <button
        type="button"
        className="planner-upcoming-item"
        key={item.id}
        onClick={function () {
          setSelectedDate(item.date);
          setCurrentDate(new Date(item.date + "T00:00:00"));
        }}
      >
        <span className="planner-upcoming-date">
          {new Date(item.date + "T00:00:00").toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
          })}
        </span>

        <span className="planner-upcoming-info">
          <strong>{item.title}</strong>
          <small>{item.time} · {item.category}</small>
        </span>

        <ChevronRight size={17} />
      </button>
    );
  }

  return (
    <section className="planner-page">
      <div className="planner-heading">
        <div>
          <span className="planner-eyebrow">PLAN YOUR DAYS</span>
          <h1>Planner</h1>
          <p>Organize your schedule and upcoming events.</p>
        </div>

        <button className="primary-button" onClick={openAdd}>
          <Plus size={18} />
          Add Event
        </button>
      </div>

      <div className="planner-layout">
        <div className="planner-calendar panel">
          <div className="planner-month-header">
            <div>
              <h2>
                {currentDate.toLocaleDateString("en-IN", {
                  month: "long",
                  year: "numeric",
                })}
              </h2>
              <p>Select a date to view your schedule.</p>
            </div>

            <div className="planner-month-actions">
              <button
                type="button"
                onClick={function () {
                  changeMonth(-1);
                }}
                aria-label="Previous month"
              >
                <ChevronLeft />
              </button>

              <button
                type="button"
                onClick={function () {
                  changeMonth(1);
                }}
                aria-label="Next month"
              >
                <ChevronRight />
              </button>
            </div>
          </div>

          <div className="planner-weekdays">
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(
              function (day) {
                return <span key={day}>{day}</span>;
              }
            )}
          </div>

          <div className="planner-calendar-grid">
            {calendarElements}
          </div>
        </div>

        <div className="planner-side">
          <div className="panel planner-selected-panel">
            <div className="planner-section-title">
              <div>
                <span className="planner-eyebrow">YOUR SCHEDULE</span>
                <h2>Selected Day</h2>
              </div>
              <CalendarDays size={22} />
            </div>

            <p className="planner-selected-date">
              {formatDate(new Date(selectedDate + "T00:00:00"))}
            </p>

            {selectedEventElements.length === 0 ? (
              <div className="planner-empty">
                <CalendarDays size={32} />
                <p>No events planned for this day.</p>
                <button onClick={openAdd}>Create an event</button>
              </div>
            ) : (
              <div className="planner-event-list">
                {selectedEventElements}
              </div>
            )}
          </div>

          <div className="panel planner-upcoming">
            <div className="planner-section-title">
              <div>
                <span className="planner-eyebrow">STAY PREPARED</span>
                <h2>Upcoming Events</h2>
              </div>
              <Clock size={22} />
            </div>

            {upcomingElements.length === 0 ? (
              <p className="planner-upcoming-empty">
                Your upcoming schedule is empty.
              </p>
            ) : (
              upcomingElements
            )}
          </div>
        </div>
      </div>

      {showModal && (
        <div
          className="modal-overlay"
          onClick={function () {
            setShowModal(false);
          }}
        >
          <div
            className="task-modal planner-modal"
            onClick={function (event) {
              event.stopPropagation();
            }}
          >
            <div className="modal-header">
              <div>
                <h2>{editingId !== null ? "Edit Event" : "Add Event"}</h2>
                <p>Plan something important.</p>
              </div>

              <button
                type="button"
                className="icon-button"
                onClick={function () {
                  setShowModal(false);
                }}
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <label>Event title</label>
              <input
                name="title"
                value={form.title}
                onChange={handleChange}
                placeholder="Enter event title"
                required
              />

              <label>Date</label>
              <input
                type="date"
                value={selectedDate}
                onChange={function (event) {
                  setSelectedDate(event.target.value);
                }}
                required
              />

              <label>Time</label>
              <input
                name="time"
                type="time"
                value={form.time}
                onChange={handleChange}
                required
              />

              <label>Category</label>
              <select
                name="category"
                value={form.category}
                onChange={handleChange}
              >
                <option>Personal</option>
                <option>Work</option>
                <option>Study</option>
                <option>Health</option>
                <option>Meeting</option>
                <option>Other</option>
              </select>

              <label>Location</label>
              <input
                name="location"
                value={form.location}
                onChange={handleChange}
                placeholder="Optional location"
              />

              <label>Description</label>
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                placeholder="Add event details..."
                rows="3"
              />

              <div className="modal-actions">
                <button
                  type="button"
                  className="secondary-button"
                  onClick={function () {
                    setShowModal(false);
                  }}
                >
                  Cancel
                </button>

                <button type="submit" className="primary-button">
                  {editingId !== null ? "Save Changes" : "Add Event"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
