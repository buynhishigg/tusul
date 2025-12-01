import React from "react";
import "./MyClasses.css";
import { useNavigate } from "react-router-dom";

const MyClasses = () => {
  const navigate = useNavigate();

  const handleBack = () => {
    navigate("/login"); // login route-оо энд тааруулж солиорой (хэрвээ "/" бол "/")
  };

  // Хичээлүүдээ эндээс удирдаж болно
  const classes = [
    {
      name: "Математик",
      teacher: "Бат-Эрдэнэ",
      room: "303",
      time: "Даваа, Пүрэв 10:00 – 10:45",
      color: "#4f46e5",
    },
    {
      name: "Монгол хэл",
      teacher: "Саруул",
      room: "204",
      time: "Мягмар, Баасан 09:00 – 09:45",
      color: "#16a34a",
    },
    {
      name: "Физик",
      teacher: "Эрдэнэтулга",
      room: "305",
      time: "Лхагва 11:00 – 11:45",
      color: "#ea580c",
    },
    {
      name: "Англи хэл",
      teacher: "John Smith",
      room: "201",
      time: "Даваа, Лхагва 13:00 – 13:45",
      color: "#0ea5e9",
    },
    {
      name: "Монгол бичиг",
      teacher: "Цэлмэг",
      room: "107",
      time: "Баасан 14:00 – 14:45",
      color: "#a855f7",
    },
    {
      name: "Хими",
      teacher: "Золбоо",
      room: "304",
      time: "Пүрэв 09:00 – 09:45",
      color: "#dc2626",
    },
    {
      name: "Биологи",
      teacher: "Мөнх-Оргил",
      room: "206",
      time: "Мягмар 11:00 – 11:45",
      color: "#0f766e",
    },
  ];

  return (
    <div className="sc-page">
      {/* Sidebar */}
      <aside className="sc-sidebar">
        <div className="sc-logo">Smart</div>

        <nav className="sc-nav">
          <button
            className="sc-nav-item"
            onClick={() => navigate("/student/dashboard")}
          >
            📊 Dashboard
          </button>
          <button className="sc-nav-item sc-nav-item-active">
            📚 My classes
          </button>
          <button className="sc-nav-item">👨‍🏫 Teachers</button>
          <button className="sc-nav-item">📅 Schedule</button>
          <button className="sc-nav-item">🙋‍♂️ My profile</button>
          <button className="sc-nav-item">⚙️ Settings</button>
        </nav>

        <button className="sc-back-btn" onClick={handleBack}>
          ← Back
        </button>
      </aside>

      {/* Main content */}
      <main className="sc-main">
        {/* Top bar */}
        <header className="sc-topbar">
          <div>
            <h1 className="sc-title">My classes</h1>
            <p className="sc-subtitle">
              Танай хуваарьт байгаа бүх хичээлүүд
            </p>
          </div>

          <div className="sc-search-box">
            <input
              type="text"
              placeholder="Хичээл хайх..."
              className="sc-search-input"
            />
          </div>
        </header>

        {/* Classes grid */}
        <section className="sc-classes-section">
          <h2 className="sc-section-title">Хичээлүүд</h2>

          <div className="sc-classes-grid">
            {classes.map((c, idx) => (
              <div className="sc-class-card" key={idx}>
                <div
                  className="sc-class-badge"
                  style={{ backgroundColor: c.color }}
                />
                <div className="sc-class-main">
                  <h3 className="sc-class-name">{c.name}</h3>
                  <p className="sc-class-teacher">{c.teacher}</p>
                </div>
                <div className="sc-class-meta">
                  <span className="sc-class-room">{c.room} танхим</span>
                  <span className="sc-class-time">{c.time}</span>
                </div>
                <button className="sc-class-btn">Хичээл рүү орох</button>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

export default MyClasses;
