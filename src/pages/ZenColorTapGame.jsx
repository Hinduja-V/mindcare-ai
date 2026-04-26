import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function ZenColorTapGame() {
  const colors = [
    "#c4b5fd", // violet
    "#a5b4fc", // indigo
    "#93c5fd", // blue
    "#f9a8d4", // pink
    "#86efac", // green
    "#fde68a", // yellow
  ];

  const [targetColor, setTargetColor] = useState("");
  const [score, setScore] = useState(0);
  const [message, setMessage] = useState("Tap the matching color 🧘");

  // 🎯 change target color every 2 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      const random = colors[Math.floor(Math.random() * colors.length)];
      setTargetColor(random);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const handleTap = (color) => {
    if (color === targetColor) {
      setScore((s) => s + 1);
      setMessage("Correct! Stay calm 🌿");
    } else {
      setMessage("Breathe... try again 😌");
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-gradient-to-br from-violet-100 via-purple-50 to-white">

      {/* TITLE */}
      <h1 className="text-3xl font-bold text-purple-700 mb-2">
        🎨 Zen Color Tap
      </h1>

      <p className="text-gray-500 mb-4">
        Match the glowing color and stay mindful
      </p>

      {/* SCORE */}
      <div className="bg-white shadow px-6 py-2 rounded-xl mb-4 text-purple-700 font-semibold">
        Score: {score}
      </div>

      {/* TARGET COLOR */}
      <motion.div
        key={targetColor}
        animate={{ scale: [0.8, 1] }}
        transition={{ duration: 0.3 }}
        className="w-28 h-28 rounded-2xl shadow-lg mb-6"
        style={{ backgroundColor: targetColor }}
      />

      {/* MESSAGE */}
      <p className="mb-6 text-gray-600 italic">{message}</p>

      {/* COLOR OPTIONS */}
      <div className="grid grid-cols-3 gap-4">

        {colors.map((color, i) => (
          <motion.div
            key={i}
            whileTap={{ scale: 0.9 }}
            onClick={() => handleTap(color)}
            className="w-16 h-16 rounded-xl shadow-md cursor-pointer"
            style={{ backgroundColor: color }}
          />
        ))}

      </div>

      {/* FOOT NOTE */}
      <p className="text-xs text-gray-400 mt-6">
        Focus, breathe, and tap mindfully 🧠
      </p>

    </div>
  );
}