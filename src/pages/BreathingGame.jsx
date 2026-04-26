import { useState, useEffect } from "react";

export default function BreathingGame() {
  const [size, setSize] = useState(140);
  const [isInhaling, setIsInhaling] = useState(true);
  const [phase, setPhase] = useState("Inhale 🌿");

  useEffect(() => {
    const interval = setInterval(() => {
      setSize((prev) => {
        let newSize = prev;

        if (isInhaling) {
          newSize += 10;
        } else {
          newSize -= 10;
        }

        if (newSize >= 220) {
          setIsInhaling(false);
          setPhase("Exhale 😌");
        }

        if (newSize <= 140) {
          setIsInhaling(true);
          setPhase("Inhale 🌿");
        }

        return newSize;
      });
    }, 400);

    return () => clearInterval(interval);
  }, [isInhaling]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 via-sky-50 to-white">

      {/* TITLE */}
      <h2 className="text-3xl font-bold text-blue-600 mb-2">
        🌬️ Breathing Flow Game
      </h2>

      <p className="text-gray-500 mb-6">
        Follow the circle and relax your mind 🧘
      </p>

      {/* PHASE TEXT */}
      <div className="mb-6 text-blue-600 text-xl font-semibold">
        {phase}
      </div>

      {/* BREATHING CIRCLE */}
      <div
        className="rounded-full bg-gradient-to-br from-blue-400 to-sky-500 shadow-xl transition-all duration-300"
        style={{
          width: size,
          height: size,
        }}
      />

      {/* FOOT NOTE */}
      <p className="text-xs text-gray-400 mt-6">
        1 minute breathing reduces stress 🌿
      </p>

    </div>
  );
}