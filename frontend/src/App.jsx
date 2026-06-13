import React from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import Login from './components/Login'; // Import Login component
import Calendar from './components/Calendar'; // Import Calendar component
import DayView from './components/DayView';
import Insights from './components/Insights';
import ThemeToggle from './components/ThemeToggle';
import './index.css'; // Global styles

function HomePage() {
  const navigate = useNavigate(); // Hook to navigate to other pages

  const handleLoginClick = () => {
    navigate('/login'); // Navigate to the Login page
  };

  return (
    <div className="app">
      <header className="header">
        <h1>FlowDate</h1>
      </header>
      <main className="main-content">
        <button className="login-button" onClick={handleLoginClick}>
          Login
        </button>
      </main>
      <footer className="footer">
        <p>&copy; 2025 Samuel Capece. All rights reserved.</p>
      </footer>
    </div>
  );
}

function App() {
  return (
    <Router>
      <ThemeToggle />
      <Routes>
        <Route path="/" element={<HomePage />} /> {/* Home Page */}
        <Route path="/login" element={<Login />} /> {/* Login Page */}
        <Route path="/calendar" element={<Calendar />} /> {/* Calendar Page */}
        <Route path="/day/:year/:month/:day" element={<DayView />} /> {/* Dynamic day route */}
        <Route path="/insights" element={<Insights />} /> {/* Productivity insights */}
      </Routes>
    </Router>
  );
}

export default App;
