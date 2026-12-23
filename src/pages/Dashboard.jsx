
import {
  CheckSquare,
  CheckCircle2,
  Clock,
  TrendingUp,
  ArrowUpRight,
  Target,
  CloudSun,
  Wind,
  Droplets
} from "lucide-react";

import { useTasks } from "../context/TaskContext";

/**
 * @typedef {Object} Task
 * @property {number} id
 * @property {string} title
 * @property {string} category
 * @property {string} time
 * @property {boolean} done
 */

/** @param {Task} task */
function TaskItem({ task }) {
  return (
    <div className={`task-item ${task.done ? "task-completed" : ""}`}>
      <div className="task-check">
        {task.done
          ? <CheckCircle2 size={21} />
          : <Clock size={21} />}
      </div>

      <div className="task-info">
        <h3>{task.title}</h3>
        <div className="task-meta">
          <span className={`category-tag ${task.category.toLowerCase()}`}>
            {task.category}
          </span>
          <span>{task.time}</span>
        </div>
      </div>
    </div>
  );
}

/** @param {{setActivePage: (page: string) => void}} props */
export default function Dashboard({ setActivePage }) {
  const { tasks, completed, pending, progress } = useTasks();

  return (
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
        <section className="panel tasks-panel">
          <div className="panel-heading">
            <div>
              <h2>Recent Tasks</h2>
              <p>Your current task overview.</p>
            </div>
            <button
              className="text-link"
              onClick={() => setActivePage("My Tasks")}
            >
              View all <ArrowUpRight size={15} />
            </button>
          </div>

          <div className="task-list">
            {tasks.length === 0 ? (
              <div className="empty-state">
                <CheckCircle2 size={34} />
                <h3>No tasks yet</h3>
                <p>Your new tasks will appear here.</p>
              </div>
            ) : (
              tasks.slice(0, 5).map(task => (
                <TaskItem key={task.id} task={task} />
              ))
            )}
          </div>
        </section>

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
                <p>Live weather coming soon</p>
              </div>
              <CloudSun size={21} className="weather-heading-icon" />
            </div>

            <div className="weather-main">
              <CloudSun size={52} />
              <div>
                <strong>--°</strong>
                <span>Weather connection pending</span>
              </div>
            </div>

            <div className="weather-details">
              <div><Wind size={16} /><span>Wind</span><strong>--</strong></div>
              <div><Droplets size={16} /><span>Humidity</span><strong>--</strong></div>
            </div>

            <button className="text-link" onClick={() => setActivePage("Weather")}>
              Open Weather <ArrowUpRight size={15} />
            </button>
          </section>
        </div>
      </div>
    </>
  );
}
