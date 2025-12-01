import React from "react";

const AIAnalysisModal = ({ isOpen, onClose, analysis }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white p-6 rounded-2xl shadow-lg w-2/3">
        <h2 className="text-xl font-bold mb-4">AI Оношилгоо</h2>
        {analysis.explanations.map((e) => (
          <div key={e.qId} className="mb-2">
            <strong>Асуулт {e.qId}:</strong> {e.text}
          </div>
        ))}
        <button
          onClick={onClose}
          className="mt-4 px-4 py-2 bg-blue-500 text-white rounded"
        >
          Хаах
        </button>
      </div>
    </div>
  );
};

export default AIAnalysisModal;