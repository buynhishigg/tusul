// src/components/StudentDashboard/StudentDashboard.jsx
import React from "react";
import "./StudentDashboard.css";
import { useNavigate } from "react-router-dom";

const StudentDashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="sd-container">
      {/* LEFT SIDEBAR */}
      <aside className="sc-sidebar">
        <div className="sc-logo">Smart</div>

        <nav className="sc-nav">
          {/* Dashboard товч – энэ дэлгэц рүү аваачина */}
          <button
            className="sc-nav-item sc-nav-item-active"
            onClick={() => navigate("/student-dashboard")}
          >
            📊 Dashboard
          </button>

          {/* My classes товч – хичээлүүдийн хуудсыг нээнэ */}
          <button
            className="sc-nav-item"
            onClick={() => navigate("/student/classes")}
          >
            📚 My classes
          </button>

          <button className="sc-nav-item">👨‍🏫 Teachers</button>
          <button className="sc-nav-item">📅 Schedule</button>
          <button className="sc-nav-item">🙋‍♂️ My profile</button>
          <button className="sc-nav-item">⚙️ Settings</button>
        </nav>

        <button className="sc-back-btn" onClick={() => navigate("/")}>
          ← Back
        </button>
      </aside>

      {/* MAIN CONTENT */}
      <main className="sd-main">
        {/* HEADER */}
        <div className="sd-header">
          <h2>Hello, Alex!</h2>

          <div className="sd-header-right">
            <input className="sd-search" placeholder="Search..." />
            <div className="sd-profile">...</div>
          </div>
        </div>

        {/* PROGRESS CARDS */}
        <div className="sd-progress-grid">
          <div className="sd-progress-card">
            <h4>Attendance</h4>
            <p className="sd-progress-value">18/20</p>
            <span>You are doing well!</span>
          </div>

          <div className="sd-progress-card">
            <h4>Homework</h4>
            <p className="sd-progress-value">9/15</p>
            <span>Keep your progress!</span>
          </div>

          <div className="sd-progress-card">
            <h4>Rating</h4>
            <p className="sd-progress-value">70%</p>
            <span>Nice to go forward!</span>
          </div>

          <div className="sd-progress-card">
            <h4>Classes completed</h4>
            <p className="sd-progress-value">2/6</p>
            <span>Great start!</span>
          </div>
        </div>

        {/* SCHEDULE */}
        <div className="sd-schedule-wrapper">
          <div className="sd-calendar">
            <h4>June 2023</h4>

            <div className="sd-calendar-grid">
              {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => (
                <span className="sd-cal-dayname" key={d}>
                  {d}
                </span>
              ))}

              {[...Array(30)].map((_, i) => {
                const day = i + 1;
                return (
                  <span
                    key={day}
                    className={`sd-cal-day ${day === 7 ? "active" : ""}`}
                  >
                    {day}
                  </span>
                );
              })}
            </div>
          </div>

          <div className="sd-upcoming">
            <h4>Upcoming Events</h4>

            <div className="sd-event-card">
              <h5>Python Programming</h5>
              <p>07 June – 10:00 AM</p>
            </div>

            <div className="sd-event-card">
              <h5>Data Science</h5>
              <p>12 June – 14:00 PM</p>
            </div>

            <div className="sd-event-card">
              <h5>AI & Machine Learning</h5>
              <p>14 June – 10:00 AM</p>
            </div>
          </div>
        </div>

        {/* TEACHERS */}
        <div className="sd-teachers">
          <h3>Teachers</h3>

          <div className="sd-teacher-card">
            <img src="https://i.pravatar.cc/50?img=12" alt="" />
            <div>
              <h4>Adam Potter</h4>
              <p>Python Programming</p>
            </div>
          </div>

          <div className="sd-teacher-card">
            <img src="https://i.pravatar.cc/50?img=32" alt="" />
            <div>
              <h4>Brian Green</h4>
              <p>Data Science</p>
            </div>
          </div>

          <div className="sd-teacher-card">
            <img src="https://i.pravatar.cc/50?img=44" alt="" />
            <div>
              <h4>Peter Nelson</h4>
              <p>AI & Machine Learning</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default StudentDashboard;
