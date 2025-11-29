import React from "react";
import { FaQuoteLeft } from "react-icons/fa";

const ReviewCard = ({ review }) => {
  const {userName,review:testimonial,user_photoURL} = review;
  return (
    <div className="max-w-md bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
      <FaQuoteLeft className="text-teal-400 text-2xl mb-4" />

      <p className="text-gray-600 leading-relaxed">
        {testimonial}
      </p>

      <div className="border-t border-dashed border-gray-300 my-5"></div>

      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-teal-700 rounded-full"><img src={user_photoURL} alt="" /></div>
        <div>
          <h3 className="font-semibold text-gray-800">{userName}</h3>
          <p className="text-sm text-gray-500">Senior Product Designer</p>
        </div>
      </div>
    </div>
  );
};

export default ReviewCard;
