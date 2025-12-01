import React from "react";

const MyAssessments = ({ assessments, onStart }) => {
  return (
    <div className="bg-white p-4 rounded-xl shadow-md mb-4">
      <h3 className="font-bold mb-2">Миний шалгалтууд</h3>
      <ul>
        {assessments.map((a) => (
          <li key={a.id} className="flex justify-between p-2 border-b">
            <span>{a.title}</span>
            <button
              className="px-2 py-1 bg-blue-500 text-white rounded"
              onClick={() => onStart(a.id)}
            >
              Эхлэх
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default MyAssessments;
