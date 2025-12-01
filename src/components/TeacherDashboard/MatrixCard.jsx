// src/components/TeacherDashboard/MatrixCard.jsx
import React from "react";

const data = [
  { label: "Жигд хөдөлгөөн", value: "62%" },
  { label: "Хөшүүрэг", value: "45%" },
  { label: "Даралт", value: "28%" },
  { label: "График уншилт", value: "14%" },
];

const MatrixCard = () => {
  return (
    <div className="bg-white p-5 rounded-xl shadow-sm">
      <h3 className="font-semibold mb-2">
        Хоцрогдлын матриц (үйлдлийн хурдац)
      </h3>
      <p className="text-gray-400 text-sm mb-4">
        Булэг-сэдвээр хэт хялсан газрын зураг (preview)
      </p>

      <div className="grid grid-cols-4 gap-4">
        {data.map((item, idx) => (
          <div
            key={idx}
            className="p-4 border rounded-xl text-center bg-gray-50"
          >
            <p className="text-gray-600 text-sm">{item.label}</p>
            <p className="text-2xl font-semibold">{item.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MatrixCard;
