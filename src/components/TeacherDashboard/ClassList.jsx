
// src/components/TeacherDashboard/ClassList.jsx
import React from "react";

const ClassList = () => {
  return (
    <div className="bg-white p-4 rounded-xl shadow-sm">
      <h2 className="font-semibold mb-3">Ангиуд</h2>

      <div className="space-y-2 text-gray-700">
        <p>6-р анги</p>
        <p>7-р анги</p>
        <p>8-р анги</p>
      </div>

      <div className="mt-4">
        <p className="text-sm text-gray-500 mb-2">
          Хоцрогдлын хураангуй байдал
        </p>
        <div className="grid grid-cols-2 gap-2">
          <div className="bg-red-50 p-3 rounded-lg text-center">
            <p className="text-xl font-semibold">3</p>
            <p className="text-xs text-gray-500">Хамгийн их</p>
          </div>
          <div className="bg-yellow-50 p-3 rounded-lg text-center">
            <p className="text-xl font-semibold">7</p>
            <p className="text-xs text-gray-500">Дунд</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClassList;
