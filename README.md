# FlowDate
Personal project, calendar website to showcase simple, satisfying and effective UI and full-stack development. FlowDate is used for task-management, scheduling, journaling, and productivity insights.

# Calendar Website

A simple and customizable calendar website with task management, journaling, and productivity insights.

## Features
- Monthly calendar view with per-day task indicators (color-coded dots / progress bar based on completion and due date).
- Add, complete, and remove tasks for any day.
- Daily journaling.
- Productivity insights page: completion rate, totals, overdue tasks, active days, journal entries, and a last-7-days recap chart.
- Light/Dark theme toggle (remembered between visits).
- All data is saved locally in the browser via `localStorage`.

## Setup

### Frontend (development)
```bash
cd frontend
npm install
npm run dev
```

### Production (serve the built app via the backend)
```bash
cd frontend
npm install
npm run build

cd ../backend
npm install
npm start
```
Then open the printed URL (defaults to http://localhost:3000).

## Technologies
- React + Vite (Frontend)
- React Router (Routing)
- localStorage (Client-side persistence)
- Node.js + Express (Static server / API)
