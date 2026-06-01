import { createContext, useContext, useState } from 'react'
import { SEED_TASKS } from '../data/tasks'

// A shared "single source of truth" for tasks, so every page
// (Tasks, Dashboard, Team) sees the same up-to-date list.
const TasksContext = createContext(null)

export function TasksProvider({ children }) {
  const [tasks, setTasks] = useState(SEED_TASKS)
  const [nextId, setNextId] = useState(SEED_TASKS.length + 1)

  // Move a task to a different column (used by drag-and-drop).
  function moveTask(taskId, newStatus) {
    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, status: newStatus } : t)),
    )
  }

  // Add a brand-new task typed in by the manager.
  function addTask(task) {
    setTasks((prev) => [...prev, { ...task, id: `t${nextId}` }])
    setNextId((n) => n + 1)
  }

  return (
    <TasksContext.Provider value={{ tasks, moveTask, addTask }}>
      {children}
    </TasksContext.Provider>
  )
}

// Small helper so pages can grab the shared tasks easily.
export function useTasks() {
  return useContext(TasksContext)
}
