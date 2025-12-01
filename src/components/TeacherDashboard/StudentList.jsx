// src/components/TeacherDashboard/StudentList.jsx
import React from "react";

const students = [
  { name: "Бат-Эрдэнэ", className: "7A", topic: "Жигд хөдөлгөөн", percent: 62 },
  { name: "Сэргэлэн", className: "7A", topic: "Даралт", percent: 28 },
  { name: "Номин", className: "6B", topic: "Хөшүүрэг", percent: 15 },
];

const StudentList = () => {
  return (
    <div className="bg-white p-5 rounded-xl shadow-sm">
      <h3 className="font-semibold mb-4">
        Сурагчийн жагсаалт — Хоцрогдол өндөр
      </h3>

      {students.map((s, idx) => (
        <div
          key={idx}
          className="flex items-center justify-between p-4 border rounded-xl mb-3"
        >
          <div>
            <p className="font-medium">{s.name}</p>
            <p className="text-sm text-gray-500">
              {s.className} · Сонгосон сэдэв: {s.topic}
            </p>
          </div>
          <p className="font-semibold text-gray-700">{s.percent}%</p>
          <button className="px-4 py-2 border rounded-lg">Оношилгоо</button>
        </div>
      ))}
    </div>
  );
};

export default StudentList;
