import { useState } from "react";

export default function StressBallGame() {
  const [count, setCount] = useState(0);

  const resetGame = () => {
    setCount(0);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-pink-50 via-rose-50 to-white p-6">

      {/* TITLE */}
      <h2 className="text-3xl font-bold text-pink-600 mb-2">
        💗 Stress Ball Therapy
      </h2>

      <p className="text-gray-500 mb-6 text-center">
        Tap slowly… release your stress 💆‍♀️
      </p>

      {/* SCORE CARD */}
      <div className="bg-white shadow-md px-6 py-2 rounded-xl mb-6 text-pink-600 font-semibold">
        Pops: {count}
      </div>

      {/* BALL */}
      <div
        onClick={() => setCount(count + 1)}
        className="w-44 h-44 bg-gradient-to-br from-pink-400 to-rose-500 rounded-full flex items-center justify-center text-white text-xl cursor-pointer active:scale-90 transition shadow-xl relative overflow-hidden"
      >

        {/* pulse effect */}
        <div className="absolute w-full h-full bg-white opacity-10 rounded-full animate-ping"></div>

        <span className="z-10 font-bold tracking-wide">
          POP 💥
        </span>
      </div>

      {/* RESET */}
      <button
        onClick={resetGame}
        className="mt-8 bg-pink-600 text-white px-6 py-2 rounded-xl hover:bg-pink-700 transition"
      >
        Reset
      </button>

      {/* FOOT NOTE */}
      <p className="text-xs text-gray-400 mt-4 text-center">
        Each tap releases emotional tension 🌿
      </p>

    </div>
  );
}