import React, { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import './Insights.css';

// Reads every "tasks-YYYY-M-D" and "journal-YYYY-M-D" entry saved in
// localStorage and derives simple productivity stats from them.
function gatherInsights() {
  let totalTasks = 0;
  let completedTasks = 0;
  let overdueTasks = 0;
  let daysWithTasks = 0;
  let journalEntries = 0;

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // Completion ratio for each of the last 7 days (including today).
  const recentDays = [];
  for (let offset = 6; offset >= 0; offset--) {
    const d = new Date(today);
    d.setDate(today.getDate() - offset);
    recentDays.push({
      label: d.toLocaleDateString('default', { weekday: 'short' }),
      key: `tasks-${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`,
      ratio: 0,
      hasTasks: false,
    });
  }

  for (let i = 0; i < localStorage.length; i++) {
    const storageKey = localStorage.key(i);

    if (storageKey && storageKey.startsWith('tasks-')) {
      let tasks;
      try {
        tasks = JSON.parse(localStorage.getItem(storageKey));
      } catch {
        continue;
      }
      if (!Array.isArray(tasks) || tasks.length === 0) continue;

      daysWithTasks += 1;

      // Parse the date out of the key to detect overdue tasks.
      const [, y, m, day] = storageKey.split('-');
      const taskDate = new Date(Number(y), Number(m) - 1, Number(day));
      taskDate.setHours(0, 0, 0, 0);

      tasks.forEach((task) => {
        totalTasks += 1;
        if (task.completed) {
          completedTasks += 1;
        } else if (taskDate < today) {
          overdueTasks += 1;
        }
      });

      const recent = recentDays.find((rd) => rd.key === storageKey);
      if (recent) {
        recent.hasTasks = true;
        recent.ratio = tasks.filter((t) => t.completed).length / tasks.length;
      }
    } else if (storageKey && storageKey.startsWith('journal-')) {
      const value = localStorage.getItem(storageKey);
      if (value && value.trim() !== '') journalEntries += 1;
    }
  }

  const completionRate =
    totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  return {
    totalTasks,
    completedTasks,
    overdueTasks,
    daysWithTasks,
    journalEntries,
    completionRate,
    recentDays,
  };
}

function Insights() {
  const navigate = useNavigate();
  const stats = useMemo(() => gatherInsights(), []);

  return (
    <div className="insights-wrapper">
      <div className="insights">
        <button className="back-button" onClick={() => navigate('/calendar')}>
          ← Back
        </button>

        <h1>Productivity Insights</h1>

        {stats.totalTasks === 0 ? (
          <p className="insights-empty">
            No tasks yet. Add some tasks on the calendar to see your insights.
          </p>
        ) : (
          <>
            <div className="stat-grid">
              <div className="stat-card">
                <span className="stat-value">{stats.completionRate}%</span>
                <span className="stat-label">Completion Rate</span>
              </div>
              <div className="stat-card">
                <span className="stat-value">{stats.completedTasks}</span>
                <span className="stat-label">Tasks Completed</span>
              </div>
              <div className="stat-card">
                <span className="stat-value">{stats.totalTasks}</span>
                <span className="stat-label">Total Tasks</span>
              </div>
              <div className="stat-card">
                <span className="stat-value overdue">{stats.overdueTasks}</span>
                <span className="stat-label">Overdue</span>
              </div>
              <div className="stat-card">
                <span className="stat-value">{stats.daysWithTasks}</span>
                <span className="stat-label">Active Days</span>
              </div>
              <div className="stat-card">
                <span className="stat-value">{stats.journalEntries}</span>
                <span className="stat-label">Journal Entries</span>
              </div>
            </div>

            <h2>Last 7 Days</h2>
            <div className="recap-chart">
              {stats.recentDays.map((day, i) => (
                <div className="recap-bar-column" key={i}>
                  <div className="recap-bar-track">
                    <div
                      className="recap-bar-fill"
                      style={{ height: `${day.ratio * 100}%` }}
                    ></div>
                  </div>
                  <span className="recap-bar-label">{day.label}</span>
                  <span className="recap-bar-pct">
                    {day.hasTasks ? `${Math.round(day.ratio * 100)}%` : '–'}
                  </span>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      <footer className="footer">
        <p>&copy; 2025 Samuel Capece. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default Insights;
