
import React from "react";
import illustration from "./assets/image.png"; // Replace with your illustration path

export default function ThankYou({ onDone }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div
        className="bg-white rounded-lg"
        style={{
          width: "305.62px",
          height: "434px",
          borderRadius: "8px",
          paddingTop: "24px",
          paddingRight: "32px",
          paddingBottom: "24px",
          paddingLeft: "32px",
          gap: "16px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          boxShadow: "0px 4px 6px rgba(0,0,0,0.1)",
        }}
      >
        {/* Illustration */}
        <img
          src={illustration}
          alt="Thank You"
          className="w-40 h-40 object-contain mt-4"
        />

        {/* Thank You Text */}
        <h1
          className="text-center"
          style={{
            fontFamily: "Source Sans Pro, sans-serif",
            fontWeight: 700,
            fontSize: "28px",
            lineHeight: "100%",
            letterSpacing: 0,
            textAlign: "center",
            color: "#F38221",
          }}
        >
          Thank You!
        </h1>

        {/* Success Message */}
        <div
          style={{
            width: "260px",
            height: "46px",
            textAlign: "center",
            fontSize: "16px",
            fontWeight: 500,
            color: "#000",
          }}
        >
          You have successfully completed the feedback
        </div>

        {/* Done Button */}
        <button
          onClick={onDone}
          className="w-full py-3 rounded-lg text-white font-semibold"
          style={{ backgroundColor: "#F38221" }}
        >
          Done
        </button>
      </div>
    </div>
  );
}
