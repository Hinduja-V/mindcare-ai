import React, { useState } from "react";
import { motion } from "framer-motion";

export default function CubeGame() {
  const [score, setScore] = useState(0);
  const [rotating, setRotating] = useState(true);

  const handleTap = () => {
    setScore((prev) => prev + 1);
  };

  const resetGame = () => {
    setScore(0);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-50 p-6">

      {/* TITLE */}
      <h1 className="text-3xl font-bold text-slate-700 mb-2">
        🧊 Cube Calm Game
      </h1>

      <p className="text-gray-500 text-center mb-6">
        Tap the cube slowly to relax your mind
      </p>

      {/* SCORE CARD */}
      <div className="mb-6 bg-white shadow px-6 py-2 rounded-xl text-slate-700 font-semibold">
        Calm Score: {score}
      </div>

      {/* CUBE */}
      <motion.div
        onClick={handleTap}
        animate={
          rotating
            ? {
                rotateX: [0, 180, 360],
                rotateY: [0, 180, 360],
              }
            : {}
        }
        transition={{
          repeat: Infinity,
          duration: 6,
          ease: "linear",
        }}
        className="w-36 h-36 bg-gradient-to-br from-blue-300 to-indigo-500 shadow-2xl rounded-3xl cursor-pointer flex items-center justify-center text-white font-bold text-lg select-none"
      >
        🧊 TAP
      </motion.div>

      {/* CONTROLS */}
      <div className="flex gap-4 mt-8">

        <button
          onClick={() => setRotating(!rotating)}
          className="bg-blue-600 text-white px-5 py-2 rounded-xl hover:bg-blue-700 transition"
        >
          {rotating ? "Pause" : "Start"}
        </button>

        <button
          onClick={resetGame}
          className="bg-slate-600 text-white px-5 py-2 rounded-xl hover:bg-slate-700 transition"
        >
          Reset
        </button>

      </div>

      {/* FOOT NOTE */}
      <p className="text-xs text-gray-400 mt-4 text-center">
        Slow interaction = calm mind 🧘
      </p>

    </div>
  );
}