import React, { useState } from "react";
import feedbackIcon from "./assets/Group.png"; // Update path if needed
import ThankYou from "./thankyou.jsx"; // Import the ThankYou component


export default function FeedbackForm() {
  const [feedback, setFeedback] = useState("");
  const [rating, setRating] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true); // Show ThankYou component after submission
  };

  const handleDone = () => {
    // Reset form or navigate elsewhere
    setSubmitted(false);
    setFeedback("");
    setRating("");
  };

  // Show ThankYou page if submitted
  if (submitted) {
    return <ThankYou onDone={handleDone} />;
  }

  return (
    <div className="min-h-screen flex items-start justify-center bg-gray-100 p-4">
      {/* Feedback Popup */}
      <div className="bg-white w-[605px] mt-[35px] border border-gray-300 rounded-[8px] shadow-lg overflow-hidden">
        {/* Header */}
        <div className="relative bg-gradient-to-r from-[#F36F56] to-[#FFC444] text-white flex items-center justify-between px-6 h-[136px]">
          <div className="flex items-center gap-4">
            <img
              src={feedbackIcon}
              alt="Feedback Icon"
              className="w-16 h-16 object-contain"
            />
            <div>
              <h2 className="text-lg md:text-xl font-semibold leading-tight">
                How was your learning experience?
              </h2>
              <p className="text-sm opacity-90">
                Share your feedback to help us enhance your chapter journey!
              </p>
            </div>
          </div>

          <button
            className="text-white text-3xl font-bold hover:scale-110 transition-transform absolute top-2 right-4 cursor-pointer"
            onClick={() => alert("Closed")}
          >
            ×
          </button>
        </div>

        {/* Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6 overflow-y-auto">
          {/* Question 1 */}
          <div>
            <p className="font-medium text-gray-800">
              1. How was the content shared in the lecture?{" "}
              <span className="text-red-500">*</span>
            </p>
            <div className="mt-2 space-y-2">
              {["Excellent","Very Good","Good","Satisfactory","Somewhat Satisfactory"].map(
                (option) => (
                  <label
                    key={option}
                    className="flex items-center gap-2 cursor-pointer hover:bg-gray-100 p-2 rounded-md transition-colors"
                  >
                    <input
                      type="radio"
                      name="rating"
                      value={option}
                      onChange={(e) => setRating(e.target.value)}
                      className="text-orange-500 focus:ring-orange-400"
                      required
                    />
                    {option}
                  </label>
                )
              )}
            </div>
          </div>

          {/* Question 2 */}
          <div>
            <p className="font-medium text-gray-800">
              2. How was your experience with our faculty?
            </p>
            <textarea
              rows="4"
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              placeholder="Write your feedback here..."
              className="w-full border border-gray-300 rounded-lg px-3 py-2 mt-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
            />
          </div>

          <hr className="border-t border-gray-300 my-4" />

          <div className="flex justify-end">
            <button
              type="submit"
              className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2 px-6 rounded-lg transition-all"
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

