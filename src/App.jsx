// src/App.jsx
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./components/Auth/Login";
import TeacherDashboard from "./components/TeacherDashboard/TeacherDashboard";
import StudentDashboard from "./components/StudentDashboard/StudentDashboard";
import MyClasses from "./components/StudentDashboard/MyClasses";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* LOGIN PAGE */}
        <Route path="/" element={<Login />} />

        {/* TEACHER DASHBOARD */}
        <Route path="/teacher-dashboard" element={<TeacherDashboard />} />

        {/* STUDENT DASHBOARD (чи надад явуулсан зурагтай дэлгэц) */}
        <Route path="/student-dashboard" element={<StudentDashboard />} />

        {/* STUDENT MY CLASSES */}
        <Route path="/student/classes" element={<MyClasses />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
