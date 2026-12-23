import { useState } from "react";
import { Plus, Search, Trash2, CheckCircle2, Circle } from "lucide-react";
import { useTasks } from "../context/TaskContext";
import "./Tasks.css";

export default function Tasks() {
  const { tasks, addTask, toggleTask, deleteTask } = useTasks();
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Personal");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  function handleAdd(event) {
    event.preventDefault();
    if (!title.trim()) return;

    addTask({
      title: title.trim(),
      category,
      time: "Today",
      priority: "Medium"
    });

    setTitle("");
  }

  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.title.toLowerCase().includes(search.toLowerCase());
    const matchesFilter =
      filter === "All" ||
      (filter === "Completed" && task.done) ||
      (filter === "Pending" && !task.done);

    return matchesSearch && matchesFilter;
  });

  return (
    <section className="tasks-page">
      <div className="tasks-heading">
        <div>
          <h2>Manage your tasks</h2>
          <p>Keep track of everything you need to accomplish.</p>
        </div>
        <span className="task-count">{tasks.length} tasks</span>
      </div>

      <form className="task-add-form" onSubmit={handleAdd}>
        <input
          value={title}
          onChange={event => setTitle(event.target.value)}
          placeholder="What needs to be done?"
          aria-label="Task title"
        />

        <select value={category} onChange={event => setCategory(event.target.value)}>
          <option>Personal</option>
          <option>Work</option>
          <option>Study</option>
          <option>Health</option>
        </select>

        <button type="submit">
          <Plus size={18} /> Add task
        </button>
      </form>

      <div className="tasks-toolbar">
        <div className="tasks-search">
          <Search size={17} />
          <input
            value={search}
            onChange={event => setSearch(event.target.value)}
            placeholder="Search tasks..."
          />
        </div>

        <div className="tasks-filters">
          {["All", "Pending", "Completed"].map(item => (
            <button
              key={item}
              className={filter === item ? "selected" : ""}
              onClick={() => setFilter(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="tasks-list">
        {filteredTasks.length === 0 ? (
          <div className="tasks-empty">No tasks found. Add a new task to get started.</div>
        ) : filteredTasks.map(task => (
          <div className={`task-row ${task.done ? "task-completed" : ""}`} key={task.id}>
            <button className="task-check" onClick={() => toggleTask(task.id)}>
              {task.done ? <CheckCircle2 size={21} /> : <Circle size={21} />}
            </button>

            <div className="task-row-content">
              <strong>{task.title}</strong>
              <span>{task.category} · {task.time}</span>
            </div>

            <span className={`task-status ${task.done ? "done" : "pending"}`}>
              {task.done ? "Completed" : "Pending"}
            </span>

            <button className="task-delete" onClick={() => deleteTask(task.id)} aria-label="Delete task">
              <Trash2 size={18} />
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
