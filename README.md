# Task Management App (Phase 1 — Prototype)

A simple Kanban-style task manager built with React + Vite, Tailwind CSS, Recharts, and React Router.

## Pages
- **Dashboard** — overview cards (total, in progress, overdue, completion rate) + tasks-by-status chart + team workload chart.
- **Tasks** — Kanban board (To Do / In Progress / Done / Overdue) with drag-and-drop, filters, and an inline "Add New Task" form (with photo and voice note).
- **Team** — cards for 12 members showing task count, completion rate, and a performance score.

> Phase 1 uses dummy data only. Photos and voice notes are kept in the browser's memory and reset on refresh. Phase 2 will add a backend, login, and a real database.

## Run locally
```bash
npm install
npm run dev
```
Then open http://localhost:5173

## Build for production
```bash
npm run build
```
