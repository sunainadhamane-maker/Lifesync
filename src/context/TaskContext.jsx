/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useState } from "react";

const TaskContext = createContext(null);

const initialTasks = [
  { id: 1, title: "Complete project documentation", category: "Work", time: "10:30 AM", done: false, priority: "High" },
  { id: 2, title: "Review JavaScript concepts", category: "Study", time: "12:00 PM", done: true, priority: "Medium" },
  { id: 3, title: "Prepare weekly schedule", category: "Personal", time: "02:00 PM", done: false, priority: "Low" }
];

export function TaskProvider({ children }) {
  const [tasks, setTasks] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("lifesync_tasks")) || initialTasks;
    } catch {
      return initialTasks;
    }
  });

  useEffect(() => {
    localStorage.setItem("lifesync_tasks", JSON.stringify(tasks));
  }, [tasks]);

  function addTask(task) {
    setTasks(current => [
      ...current,
      { ...task, id: Date.now(), done: false }
    ]);
  }

  function updateTask(id, updates) {
    setTasks(current =>
      current.map(task => task.id === id ? { ...task, ...updates } : task)
    );
  }

  function deleteTask(id) {
    setTasks(current => current.filter(task => task.id !== id));
  }

  function toggleTask(id) {
    setTasks(current =>
      current.map(task =>
        task.id === id ? { ...task, done: !task.done } : task
      )
    );
  }

  const completed = tasks.filter(task => task.done).length;
  const pending = tasks.length - completed;
  const progress = tasks.length
    ? Math.round((completed / tasks.length) * 100)
    : 0;

  return (
    <TaskContext.Provider value={{
      tasks, completed, pending, progress,
      addTask, updateTask, deleteTask, toggleTask, setTasks
    }}>
      {children}
    </TaskContext.Provider>
  );
}

export function useTasks() {
  const context = useContext(TaskContext);
  if (!context) throw new Error("useTasks must be used inside TaskProvider");
  return context;
}
