import React, { useEffect, useState, useRef } from "react";

const PomodoroTimer = () => {
  const WORK_TIME = 25 * 60;
  const BREAK_TIME = 5 * 60;

  const [isRunning, setIsRunning] = useState(false);
  const [isWork, setIsWork] = useState(true);
  const [timeLeft, setTimeLeft] = useState(WORK_TIME);

  const timerRef = useRef(null);

  useEffect(() => {
    if (!isRunning) return;

    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev === 0) {
          const next = !isWork;
          setIsWork(next);
          return next ? WORK_TIME : BREAK_TIME;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timerRef.current);
  }, [isRunning, isWork]);

  const formatTime = (sec) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m.toString().padStart(2, "0")}:${s
      .toString()
      .padStart(2, "0")}`;
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-red-50 relative overflow-hidden">

      {/* soft background glow */}
      <div className="absolute w-[350px] h-[350px] bg-red-200 blur-[120px] opacity-40 rounded-full top-10 left-10"></div>
      <div className="absolute w-[350px] h-[350px] bg-pink-200 blur-[120px] opacity-30 rounded-full bottom-10 right-10"></div>

      {/* MAIN CARD */}
      <div className="backdrop-blur-xl bg-white/70 border border-red-100 shadow-2xl rounded-3xl p-8 w-[360px] text-center">

        {/* TITLE */}
        <h1 className="text-2xl font-bold text-red-500">
          🍅 Pomodoro Focus
        </h1>

        <p className="text-gray-500 text-sm mb-6">
          Stay focused • Take breaks • Boost productivity
        </p>

        {/* MODE */}
        <div className={`text-md font-semibold mb-3 ${
          isWork ? "text-red-500" : "text-green-500"
        }`}>
          {isWork ? "🔥 Work Session" : "🌿 Break Time"}
        </div>

        {/* TIMER */}
        <div className="text-5xl font-bold text-red-500 mb-6 tracking-wide">
          {formatTime(timeLeft)}
        </div>

        {/* BUTTONS */}
        <div className="flex justify-center gap-3">

          <button
            onClick={() => setIsRunning(!isRunning)}
            className="bg-red-500 text-white px-5 py-2 rounded-xl font-semibold shadow-md hover:bg-red-600 transition"
          >
            {isRunning ? "Pause" : "Start"}
          </button>

          <button
            onClick={() => {
              setIsRunning(false);
              setIsWork(true);
              setTimeLeft(WORK_TIME);
            }}
            className="bg-white border border-red-300 text-red-500 px-5 py-2 rounded-xl font-semibold hover:bg-red-50 transition"
          >
            Reset
          </button>

        </div>

        {/* FOOT NOTE */}
        <p className="text-xs text-gray-400 mt-5">
          25 min focus • 5 min break cycle
        </p>

      </div>
    </div>
  );
};

export default PomodoroTimer;