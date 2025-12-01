import React from "react";
import "./TeacherDashboard.css";
import { useNavigate } from "react-router-dom";

const TeacherDashboard = () => {
  const navigate = useNavigate();

  const handleBack = () => {
    navigate("/");
  };

  return (
    <div className="td-page">
      {/* Header */}
      <header className="td-header">
        {/* LEFT SIDE */}
        <div className="td-header-left">
          <button className="td-back-btn" onClick={handleBack}>
            ← Буцах
          </button>

          <div>
            <h1 className="td-title">AI Tutor — Багшийн самбар</h1>
            <p className="td-subtitle">
              Сурагчдын хоцрогдолын оношлогоо, төлөвлөгөө гаргах
            </p>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="td-header-right">
          <div className="td-search">
            <input
              type="text"
              placeholder="Сурагч хайх..."
              className="td-search-input"
            />
          </div>
          <button className="td-btn td-btn-primary">Шалгах</button>
        </div>
      </header>

      <main className="td-layout">
        {/* LEFT COLUMN */}
        <section className="td-left-col">
          {/* Angiud */}
          <div className="td-card">
            <h2 className="td-card-title">Ангиуд</h2>
            <div className="td-list">
              <button className="td-pill td-pill-active">6-р анги</button>
              <button className="td-pill">7-р анги</button>
              <button className="td-pill">8-р анги</button>
            </div>
          </div>

          {/* Хурцадмал байдал */}
          <div className="td-card">
            <h3 className="td-card-title-sm">Хоцрогдлын хурцадмал байдал</h3>
            <div className="td-two-stats">
              <div className="td-small-stat td-small-stat-danger">
                <span className="td-small-stat-label">Хамгийн их</span>
                <span className="td-small-stat-value">3</span>
              </div>
              <div className="td-small-stat td-small-stat-neutral">
                <span className="td-small-stat-label">Дунд</span>
                <span className="td-small-stat-value">7</span>
              </div>
            </div>
          </div>
        </section>

        {/* CENTER COLUMN */}
        <section className="td-center-col">
          {/* Top stats */}
          <div className="td-stat-row">
            <div className="td-card td-stat-card">
              <span className="td-stat-label">Нийт сурагч</span>
              <span className="td-stat-main">34</span>
            </div>
            <div className="td-card td-stat-card">
              <span className="td-stat-label">Дундаж хоцрогдол</span>
              <span className="td-stat-main">28%</span>
            </div>
            <div className="td-card td-stat-card">
              <span className="td-stat-label">Шинээр оношлогдсон</span>
              <span className="td-stat-main">5</span>
            </div>
          </div>

          {/* Matrix */}
          <div className="td-card td-matrix-card">
            <div className="td-card-header">
              <div>
                <h2 className="td-card-title">
                  Хоцрогдлын матриц (үйлдлийн хурдца)
                </h2>
                <p className="td-card-caption">
                  Бүлэг–сэдвээр хэт хальсан газрын зураг (preview)
                </p>
              </div>
            </div>

            <div className="td-matrix-grid">
              <div className="td-matrix-item">
                <div className="td-matrix-label">Жигд хөдөлгөөн</div>
                <div className="td-matrix-percent">62%</div>
                <div className="td-matrix-sub">Хоцрогдлын хувь</div>
              </div>
              <div className="td-matrix-item">
                <div className="td-matrix-label">Хэвтүүрэг</div>
                <div className="td-matrix-percent">45%</div>
                <div className="td-matrix-sub">Хоцрогдлын хувь</div>
              </div>
              <div className="td-matrix-item">
                <div className="td-matrix-label">Даралт</div>
                <div className="td-matrix-percent">28%</div>
                <div className="td-matrix-sub">Хоцрогдлын хувь</div>
              </div>
              <div className="td-matrix-item">
                <div className="td-matrix-label">График уншилт</div>
                <div className="td-matrix-percent">14%</div>
                <div className="td-matrix-sub">Хоцрогдлын хувь</div>
              </div>
            </div>
          </div>

          {/* Student list */}
          <div className="td-card td-student-card">
            <div className="td-card-header">
              <h2 className="td-card-title">
                Сурагчийн жагсаалт — Хоцрогдол өндөр
              </h2>
            </div>

            <div className="td-student-list">
              {/* Student item */}
              <div className="td-student-item">
                <div className="td-student-info">
                  <div className="td-student-name">Бат-Эрдэнэ</div>
                  <div className="td-student-meta">
                    7A · Сонгосон сэдэв: Жигд хөдөлгөөн
                  </div>
                </div>
                <div className="td-student-right">
                  <span className="td-student-score">62%</span>
                  <button className="td-btn td-btn-ghost">Оношилгоо</button>
                </div>
              </div>

              <div className="td-divider" />

              <div className="td-student-item">
                <div className="td-student-info">
                  <div className="td-student-name">Сэргэлэн</div>
                  <div className="td-student-meta">
                    7A · Сонгосон сэдэв: Даралт
                  </div>
                </div>
                <div className="td-student-right">
                  <span className="td-student-score">28%</span>
                  <button className="td-btn td-btn-ghost">Оношилгоо</button>
                </div>
              </div>

              <div className="td-divider" />

              <div className="td-student-item">
                <div className="td-student-info">
                  <div className="td-student-name">Номин</div>
                  <div className="td-student-meta">
                    6B · Сонгосон сэдэв: Хэвтүүрэг
                  </div>
                </div>
                <div className="td-student-right">
                  <span className="td-student-score">15%</span>
                  <button className="td-btn td-btn-ghost">Оношилгоо</button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* RIGHT COLUMN */}
        <section className="td-right-col">
          {/* Selected student */}
          <div className="td-card">
            <h2 className="td-card-title">Сонгогдсон сурагч</h2>
            <p className="td-muted-text">
              Сурагч сонгогоод оношилгоо харах
            </p>
          </div>

          {/* Schedule */}
          <div className="td-card">
            <h2 className="td-card-title">Дахин шалгалт хуваарь</h2>
            <ul className="td-schedule-list">
              <li>
                3 хоногийн дараа — <span className="td-bold">Quick recall</span>
              </li>
              <li>
                7 хоногийн дараа — <span className="td-bold">Practice test</span>
              </li>
              <li>
                14 хоногийн дараа —{" "}
                <span className="td-bold">Mastery check</span>
              </li>
            </ul>
          </div>

          {/* Bottom actions */}
          <div className="td-actions">
            <button className="td-btn td-btn-outline">Экспорт PDF</button>
            <button className="td-btn td-btn-primary">Тайлан илгээх</button>
          </div>
        </section>
      </main>
    </div>
  );
};

export default TeacherDashboard;
