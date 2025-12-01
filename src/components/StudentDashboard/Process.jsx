import React from "react";

const Progress = ({ completed, total }) => {
  const percent = Math.round((completed / total) * 100);
  return (
    <div className="bg-white p-4 rounded-xl shadow-md mb-4">
      <h3 className="font-bold mb-2">Сургалтын явц</h3>
      <div className="w-full bg-gray-200 h-4 rounded">
        <div
          className="bg-green-500 h-4 rounded"
          style={{ width: `${percent}%` }}
        ></div>
      </div>
      <p className="mt-2">{percent}% дууссан</p>
    </div>
  );
};

export default Progress;
