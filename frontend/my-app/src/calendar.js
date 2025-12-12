import React, { useState, useEffect } from "react";
import "./calendar.css";

export default function Calendar() {
    const today = new Date();

    const [month, setMonth] = useState(today.getMonth());
    const [year, setYear] = useState(today.getFullYear());

    const [tasks, setTasks] = useState([]);
    const [selectedDate, setSelectedDate] = useState(null);
    const [selectedTasks, setSelectedTasks] = useState([]);

    // Fetch tasks from backend
    useEffect(() => {
        fetch("http://127.0.0.1:8000/tasks")
            .then(res => res.json())
            .then(data => setTasks(data))
            .catch(err => console.error(err));
    }, []);

    // Group tasks by date (YYYY-MM-DD)
    const taskMap = tasks.reduce((acc, task) => {
        if (!task.due_date) return acc;

        const date = task.due_date;

        if (!acc[date]) acc[date] = [];
        acc[date].push(task);

        return acc;
    }, {});

    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const startDay = new Date(year, month, 1).getDay();

    const monthNames = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ];

    const goToPreviousMonth = () => {
    // compute new month/year from current state
    let newMonth = month - 1;
    let newYear = year;
    if (newMonth < 0) {
        newMonth = 11;
        newYear = year - 1;
    }
    setMonth(newMonth);
    setYear(newYear);
    };

    // go to next month safely
    const goToNextMonth = () => {
    let newMonth = month + 1;
    let newYear = year;
    if (newMonth > 11) {
        newMonth = 0;
        newYear = year + 1;
    }
    setMonth(newMonth);
    setYear(newYear);
    };

    const blanks = Array(startDay).fill("");
    const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
    const calendarCells = [...blanks, ...days];

    const handleDayClick = (day) => {
        if (!day) return;

        const date = new Date(year, month, day);
        const isoDate = date.toISOString().split("T")[0];

        setSelectedDate(isoDate);
        setSelectedTasks(taskMap[isoDate] || []);
    };

    return (
        <div className="calendar-container">

            <div className="calendar-header">
                <button onClick={goToPreviousMonth} className="cal-nav-btn">‹</button>
                <h2>{monthNames[month]} {year}</h2>
                <button onClick={goToNextMonth} className="cal-nav-btn">›</button>
            </div>

            <div className="calendar-grid">
                {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
                    <div key={d} className="calendar-day-header">{d}</div>
                ))}

                {calendarCells.map((cell, i) => {
                    const date = cell
                        ? new Date(year, month, cell).toISOString().split("T")[0]
                        : null;

                    const tasksForDay = date ? taskMap[date] : null;

                    return (
                        <div
                            key={i}
                            className="calendar-day"
                            onClick={() => handleDayClick(cell)}
                        >
                            <div className="day-number">{cell}</div>

                            {tasksForDay && (
                                <div className="priority-dots">
                                    {tasksForDay.map((task, idx) => (
                                        <span
                                            key={idx}
                                            className={`priority-dot ${task.priority.toLowerCase()}`}
                                        ></span>
                                    ))}
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>

            {/* ─────────────────────────────────────
                    IMPROVED MODAL POPUP BELOW
                ───────────────────────────────────── */}

            {selectedDate && (
                <div className="modal-overlay" onClick={() => setSelectedDate(null)}>
                    <div className="modal" onClick={(e) => e.stopPropagation()}>
                        <h3 className="modal-title">
                            Tasks for {selectedDate}
                        </h3>

                        <div className="modal-task-list">
                            {selectedTasks.length === 0 ? (
                                <p>No tasks for this date.</p>
                            ) : (
                                selectedTasks.map((task, idx) => (
                                    <div key={idx} className="modal-task">
                                        <div className="modal-task-header">
                                            <span className={`priority-tag ${task.priority.toLowerCase()}`}>
                                                {task.priority.toUpperCase()}
                                            </span>
                                            <p className="modal-task-text">{task.text}</p>
                                        </div>

                                        {task.description && (
                                            <p className="modal-task-desc">{task.description}</p>
                                        )}
                                    </div>
                                ))
                            )}
                        </div>

                        <button className="modal-close-btn" onClick={() => setSelectedDate(null)}>
                            Close
                        </button>
                    </div>
                </div>
            )}

        </div>
    );
}
