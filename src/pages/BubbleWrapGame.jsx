import React, { useState } from "react";
import { motion } from "framer-motion";

export default function BubbleWrapGame() {
  const [bubbles, setBubbles] = useState(
    Array.from({ length: 30 }, (_, i) => ({
      id: i,
      popped: false,
    }))
  );

  const [score, setScore] = useState(0);

  const popBubble = (id) => {
    setBubbles((prev) =>
      prev.map((b) =>
        b.id === id && !b.popped
          ? { ...b, popped: true }
          : b
      )
    );
    setScore((s) => s + 1);
  };

  const resetGame = () => {
    setBubbles(
      Array.from({ length: 30 }, (_, i) => ({
        id: i,
        popped: false,
      }))
    );
    setScore(0);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 p-6 flex flex-col items-center">

      {/* TITLE */}
      <h1 className="text-3xl font-bold text-amber-700 mb-2">
        🎯 Bubble Wrap Pop Game
      </h1>

      <p className="text-gray-600 mb-4 text-center">
        Click bubbles to release stress and relax your mind 🧘
      </p>

      {/* SCORE */}
      <div className="mb-6 bg-white shadow px-6 py-2 rounded-xl text-amber-700 font-semibold">
        Score: {score}
      </div>

      {/* GRID */}
      <div className="grid grid-cols-6 gap-3 max-w-md">

        {bubbles.map((bubble) => (
          <motion.div
            key={bubble.id}
            onClick={() => popBubble(bubble.id)}
            whileTap={{ scale: 0.8 }}
            className={`
              w-12 h-12 rounded-full cursor-pointer flex items-center justify-center
              transition-all duration-300 shadow-md
              ${
                bubble.popped
                  ? "bg-transparent border border-gray-200"
                  : "bg-amber-200 hover:bg-amber-300"
              }
            `}
          >
            {!bubble.popped && "🫧"}
          </motion.div>
        ))}

      </div>

      {/* RESET BUTTON */}
      <button
        onClick={resetGame}
        className="mt-8 bg-amber-600 text-white px-6 py-2 rounded-xl hover:bg-amber-700 transition"
      >
        Reset Game
      </button>

      {/* FOOT NOTE */}
      <p className="text-xs text-gray-500 mt-4">
        Pop all bubbles to feel calm and refreshed 🌿
      </p>

    </div>
  );
}