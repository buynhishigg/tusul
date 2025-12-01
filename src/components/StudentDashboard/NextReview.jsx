import React from "react";

const NextReview = ({ nextReviewDate }) => {
  return (
    <div className="bg-white p-4 rounded-xl shadow-md mb-4">
      <h3 className="font-bold mb-2">Дараагийн давтлага</h3>
      <p>Дараагийн review: {nextReviewDate}</p>
    </div>
  );
};

export default NextReview;
