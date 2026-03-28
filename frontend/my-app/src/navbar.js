import React from 'react'

import "./navbar.css"

export default function Navbar({ currentTab, setCurrentTab }) {
  return (
    <header className="nav-wrap">
      <div className="nav-inner">
        <div className="nav-title">AI To-Do</div>

        <nav className="nav-links">
          <button
            className={`nav-btn ${currentTab === "todo" ? "active" : ""}`}
            onClick={() => setCurrentTab("todo")}
          >
            Tasks
          </button>

          <button
            className={`nav-btn ${currentTab === "calendar" ? "active" : ""}`}
            onClick={() => setCurrentTab("calendar")}
          >
            Calendar
          </button>
        </nav>
      </div>
    </header>
  );
}