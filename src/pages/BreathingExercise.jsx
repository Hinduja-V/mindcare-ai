import React, { useEffect, useRef, useState } from "react";

const BreathingExercise = () => {
  const [active, setActive] = useState(false);
  const [phase, setPhase] = useState("Ready");
  const timerRef = useRef(null);

  useEffect(() => {
    if (!active) return;

    const steps = [
      { name: "Inhale 🌬️", time: 4000 },
      { name: "Hold ✋", time: 3000 },
      { name: "Exhale 😌", time: 4000 },
    ];

    let index = 0;

    const run = () => {
      setPhase(steps[index].name);

      timerRef.current = setTimeout(() => {
        index = (index + 1) % steps.length;
        run();
      }, steps[index].time);
    };

    run();

    return () => clearTimeout(timerRef.current);
  }, [active]);

  const stopExercise = () => {
    setActive(false);
    setPhase("Stopped");
    clearTimeout(timerRef.current);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-green-50 relative overflow-hidden">

      {/* 🌿 SOFT GREEN GLOW */}
      <div className="absolute w-[400px] h-[400px] bg-green-200 blur-[120px] opacity-40 rounded-full top-10 left-10"></div>
      <div className="absolute w-[400px] h-[400px] bg-emerald-200 blur-[120px] opacity-30 rounded-full bottom-10 right-10"></div>

      {/* MAIN CARD */}
      <div className="backdrop-blur-xl bg-white/70 border border-green-100 shadow-2xl rounded-3xl p-8 flex flex-col items-center w-[340px]">

        {/* TITLE */}
        <h1 className="text-2xl font-bold text-green-600">
          🌿 Breathing Flow
        </h1>

        <p className="text-gray-500 text-sm mt-1 mb-6 text-center">
          Follow the rhythm and relax your mind
        </p>

        {/* PHASE */}
        <div className="text-center mb-6">
          <p className="text-3xl font-semibold text-green-600 transition-all duration-500">
            {active ? phase : "Ready"}
          </p>
        </div>

        {/* TRIANGLE AREA */}
        <div className="relative w-64 h-64 flex items-center justify-center">

          {/* pulse ring */}
          <div className={`absolute w-52 h-52 rounded-full border-2 border-green-200 ${active ? "animate-pulse" : ""}`}></div>

          <svg width="220" height="220" viewBox="0 0 200 200">

            {/* TRIANGLE */}
            <path
              d="M100 20 L180 170 L20 170 Z"
              fill="none"
              stroke="#86efac"
              strokeWidth="3"
              strokeLinejoin="round"
            />

            {/* MOVING DOT */}
            {active && (
              <circle r="7" fill="#16a34a">
                <animateMotion
                  dur="11s"
                  repeatCount="indefinite"
                  rotate="auto"
                >
                  <mpath href="#trianglePath" />
                </animateMotion>
              </circle>
            )}

            <path
              id="trianglePath"
              d="M100 20 L180 170 L20 170 Z"
              fill="none"
            />
          </svg>
        </div>

        {/* BUTTONS */}
        <div className="flex gap-3 mt-6">
          {!active ? (
            <button
              onClick={() => setActive(true)}
              className="bg-green-600 text-white px-6 py-2 rounded-xl shadow-md hover:bg-green-700 transition"
            >
              Start
            </button>
          ) : (
            <button
              onClick={stopExercise}
              className="bg-red-500 text-white px-6 py-2 rounded-xl shadow-md hover:bg-red-600 transition"
            >
              Stop
            </button>
          )}
        </div>

        {/* FOOT NOTE */}
        <p className="text-xs text-gray-400 mt-4">
          3–4 cycles recommended for calm focus
        </p>

      </div>
    </div>
  );
};

export default BreathingExercise;