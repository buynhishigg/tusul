// src/components/TeacherDashboard/KPICards.jsx
import React from "react";

const KPICards = () => {
  return (
    <div className="grid grid-cols-3 gap-4">
      <div className="bg-white p-5 rounded-xl shadow-sm">
        <p className="text-gray-500 text-sm">Нийт сурагч</p>
        <p className="text-2xl font-semibold">34</p>
      </div>
      <div className="bg-white p-5 rounded-xl shadow-sm">
        <p className="text-gray-500 text-sm">Дундаж хоцрогдол</p>
        <p className="text-2xl font-semibold">28%</p>
      </div>
      <div className="bg-white p-5 rounded-xl shadow-sm">
        <p className="text-gray-500 text-sm">Шинээр оношлогдсон</p>
        <p className="text-2xl font-semibold">5</p>
      </div>
    </div>
  );
};

export default KPICards;
