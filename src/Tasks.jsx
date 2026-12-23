
// @ts-nocheck

import { useState } from "react";
import {
  Plus,
  Search,
  CheckCircle2,
  Circle,
  Pencil,
  Trash2,
  X,
  Clock,
  ListTodo,
  CheckSquare,
  CircleDashed,
} from "lucide-react";

import { useTasks } from "../context/TaskContext";

export default function Tasks() {
  const {
    tasks,
    addTask,
    updateTask,
    deleteTask,
    toggleTask,
  } = useTasks();

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    title: "",
    category: "Personal",
    time: "",
  });

  const completed = tasks.filter(function (item) {
    return item.done;
  }).length;

  const pending = tasks.length - completed;

  const filteredTasks = [];

  for (const item of tasks) {
    const matchesSearch =
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.category.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" ||
      (filter === "Pending" && !item.done) ||
      (filter === "Completed" && item.done);

    if (matchesSearch && matchesFilter) {
      filteredTasks.push(item);
    }
  }

  function openAddModal() {
    setEditingId(null);
    setFormData({
      title: "",
      category: "Personal",
      time: "",
    });
    setShowModal(true);
  }

  function openEditModal(item) {
    setEditingId(item.id);
    setFormData({
      title: item.title,
      category: item.category,
      time: item.time || "",
    });
    setShowModal(true);
  }

  function closeModal() {
    setShowModal(false);
    setEditingId(null);
  }

  function handleInputChange(event) {
    const field = event.target.name;
    const value = event.target.value;

    setFormData(function (current) {
      return {
        ...current,
        [field]: value,
      };
    });
  }

  function handleSubmit(event) {
    event.preventDefault();

    const title = formData.title.trim();

    if (!title) {
      return;
    }

    const taskData = {
      title: title,
      category: formData.category,
      time: formData.time,
    };

    if (editingId !== null) {
      updateTask(editingId, taskData);
    } else {
      addTask(taskData);
    }

    closeModal();
  }

  function handleDelete(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (confirmed) {
      deleteTask(id);
    }
  }

  function getCategoryClass(category) {
    const value = category.toLowerCase();

    if (value === "work") return "work";
    if (value === "study") return "study";
    if (value === "personal") return "personal";
    if (value === "health") return "health";

    return "personal";
  }

  const taskElements = [];

  for (const item of filteredTasks) {
    taskElements.push(
      <div className="task-item" key={item.id}>
        <button
          className="task-check"
          type="button"
          onClick={function () {
            toggleTask(item.id);
          }}
          aria-label={item.done ? "Mark pending" : "Mark completed"}
        >
          {item.done ? (
            <CheckCircle2 size={21} />
          ) : (
            <Circle size={21} />
          )}
        </button>

        <div className="task-details">
          <h3 className={item.done ? "task-title completed" : "task-title"}>
            {item.title}
          </h3>

          <div className="task-meta">
            <span className={"category-badge " + getCategoryClass(item.category)}>
              {item.category}
            </span>

            {item.time && (
              <span className="task-time">
                <Clock size={13} />
                {item.time}
              </span>
            )}
          </div>
        </div>

        <div className="task-actions">
          <button
            type="button"
            className="icon-button"
            onClick={function () {
              openEditModal(item);
            }}
            aria-label="Edit task"
          >
            <Pencil size={16} />
          </button>

          <button
            type="button"
            className="icon-button delete-button"
            onClick={function () {
              handleDelete(item.id);
            }}
            aria-label="Delete task"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>
    );
  }

  return (
    <section className="page-content">
      <div className="page-heading">
        <div>
          <span className="eyebrow">STAY ORGANIZED</span>
          <h1>My Tasks</h1>
          <p>Manage your daily activities and get things done.</p>
        </div>

        <button className="primary-button" onClick={openAddModal}>
          <Plus size={18} />
          Add Task
        </button>
      </div>

      <div className="task-stat-grid">
        <div className="stat-card">
          <div className="stat-icon purple">
            <ListTodo size={21} />
          </div>
          <div>
            <p>Total Tasks</p>
            <h2>{tasks.length}</h2>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon orange">
            <CircleDashed size={21} />
          </div>
          <div>
            <p>Pending</p>
            <h2>{pending}</h2>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon green">
            <CheckSquare size={21} />
          </div>
          <div>
            <p>Completed</p>
            <h2>{completed}</h2>
          </div>
        </div>
      </div>

      <div className="panel tasks-panel">
        <div className="task-toolbar">
          <div className="search-box">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search tasks..."
              value={search}
              onChange={function (event) {
                setSearch(event.target.value);
              }}
            />
          </div>

          <div className="task-filters">
            {["All", "Pending", "Completed"].map(function (name) {
              return (
                <button
                  key={name}
                  type="button"
                  className={filter === name ? "filter-button active" : "filter-button"}
                  onClick={function () {
                    setFilter(name);
                  }}
                >
                  {name}
                </button>
              );
            })}
          </div>
        </div>

        <div className="task-list">
          {taskElements.length > 0 ? (
            taskElements
          ) : (
            <div className="empty-state">
              <CircleDashed size={38} />
              <h3>No tasks found</h3>
              <p>Try another search or add a new task.</p>
            </div>
          )}
        </div>
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={closeModal}>
          <div
            className="task-modal"
            onClick={function (event) {
              event.stopPropagation();
            }}
          >
            <div className="modal-header">
              <div>
                <h2>{editingId !== null ? "Edit Task" : "Add New Task"}</h2>
                <p>Enter your task details below.</p>
              </div>

              <button
                type="button"
                className="icon-button"
                onClick={closeModal}
                aria-label="Close"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <label htmlFor="task-title">Task title</label>
              <input
                id="task-title"
                name="title"
                type="text"
                placeholder="What do you need to do?"
                value={formData.title}
                onChange={handleInputChange}
                required
              />

              <label htmlFor="task-category">Category</label>
              <select
                id="task-category"
                name="category"
                value={formData.category}
                onChange={handleInputChange}
              >
                <option value="Personal">Personal</option>
                <option value="Work">Work</option>
                <option value="Study">Study</option>
                <option value="Health">Health</option>
              </select>

              <label htmlFor="task-time">Time</label>
              <input
                id="task-time"
                name="time"
                type="time"
                value={formData.time}
                onChange={handleInputChange}
              />

              <div className="modal-actions">
                <button
                  type="button"
                  className="secondary-button"
                  onClick={closeModal}
                >
                  Cancel
                </button>

                <button type="submit" className="primary-button">
                  {editingId !== null ? "Save Changes" : "Add Task"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
