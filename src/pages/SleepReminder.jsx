import React, { useEffect, useRef, useState } from "react";

const SleepReminder = () => {
  const [time, setTime] = useState("");
  const [active, setActive] = useState(false);
  const [message, setMessage] = useState("");
  const [soundEnabled, setSoundEnabled] = useState(false);

  const audioRef = useRef(null);
  const intervalRef = useRef(null);

  // 🔔 Notification permission
  useEffect(() => {
    if ("Notification" in window && Notification.permission !== "granted") {
      Notification.requestPermission();
    }
  }, []);

  // 🎧 preload audio
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.load();
    }
  }, []);

  // ⏰ TIMER
  useEffect(() => {
    if (!active || !time) return;

    intervalRef.current = setInterval(() => {
      const now = new Date();

      const currentIST = now.toLocaleTimeString("en-GB", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      });

      if (currentIST === time) {
        triggerSleep();
        stopTimer();
      }
    }, 1000);

    return () => clearInterval(intervalRef.current);
  }, [active, time]);

  // 🔔 notification
  const showNotification = () => {
    if (Notification.permission === "granted") {
      new Notification("🌙 MindCare Sleep", {
        body: "Relax & sleep peacefully 💤",
      });
    }
  };

  // 🎧 PLAY SOUND (FIXED)
  const playAudio = async () => {
    if (!audioRef.current || !soundEnabled) return;

    try {
      audioRef.current.volume = 0.5;
      audioRef.current.currentTime = 0;

      const playPromise = audioRef.current.play();
      if (playPromise !== undefined) {
        await playPromise;
      }
    } catch (err) {
      console.log("Audio blocked:", err);
    }
  };

  // 🌙 TRIGGER
  const triggerSleep = () => {
    setMessage("🌙 Time to sleep peacefully... Good Night!");

    showNotification();
    playAudio();
  };

  // ▶ START
  const startTimer = () => {
    if (!time) {
      alert("⏰ Please select sleep time first");
      return;
    }

    setActive(true);
    setMessage("⏳ Sleep timer started...");
  };

  // ⏸ STOP
  const stopTimer = () => {
    setActive(false);

    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }

    setMessage("⏸ Sleep timer stopped");
  };

  // 🔄 RESET
  const resetTimer = () => {
    stopTimer();
    setTime("");
    setMessage("🔄 Sleep timer reset");

    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  };

  // 🔊 ENABLE SOUND (FIXED)
  const unlockAudio = async () => {
    if (!audioRef.current) return;

    try {
      audioRef.current.volume = 0.01;

      await audioRef.current.play();
      audioRef.current.pause();
      audioRef.current.currentTime = 0;

      setSoundEnabled(true);
      setMessage("🔊 Sound enabled successfully");
    } catch (err) {
      console.log("Unlock failed:", err);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-[#0b1a3a] via-[#0c1445] to-[#020617]">

      {/* 🌌 Stars */}
      <div className="stars"></div>

      {/* 🌙 Moon */}
      <div className="moon"></div>

      {/* 🧠 CARD */}
      <div className="relative z-10 w-full max-w-md bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 text-center text-white shadow-2xl">

        <h1 className="text-3xl font-bold">🌙 Sleep System</h1>
        <p className="text-sm text-gray-300 mt-2 mb-6">
          Smart Sleep + Wellness Mode (IST)
        </p>

        {/* ⏰ INPUT */}
        <input
          type="time"
          value={time}
          onChange={(e) => setTime(e.target.value)}
          className="w-full p-3 rounded-lg bg-white text-black mb-4 outline-none"
        />

        {/* ▶ START */}
        <button
          onClick={startTimer}
          className="w-full bg-indigo-500 hover:bg-indigo-600 py-3 rounded-lg font-bold"
        >
          Start Sleep Timer
        </button>

        {/* ⏸ STOP */}
        <button
          onClick={stopTimer}
          className="w-full mt-2 bg-yellow-500 hover:bg-yellow-600 py-2 rounded-lg font-bold"
        >
          Stop Timer
        </button>

        {/* 🔄 RESET */}
        <button
          onClick={resetTimer}
          className="w-full mt-2 bg-red-500 hover:bg-red-600 py-2 rounded-lg font-bold"
        >
          Reset Timer
        </button>

        {/* 🔊 SOUND */}
        <button
          onClick={unlockAudio}
          className="w-full mt-3 bg-white/10 border border-white/30 py-2 rounded-lg text-sm"
        >
          🔊 Enable Sound
        </button>

        <p className="text-xs text-gray-300 mt-2">
          👉 Click Enable Sound once before sleep trigger
        </p>

        {/* MESSAGE */}
        {message && (
          <p className="mt-4 text-green-300 font-semibold">{message}</p>
        )}

        {/* 🎧 AUDIO */}
        <audio ref={audioRef} loop preload="auto">
          <source
            src="https://cdn.pixabay.com/download/audio/2022/03/15/audio_c8b3d1d7c3.mp3?filename=rain-and-thunder-ambient-ambient-sound-11001.mp3"
            type="audio/mpeg"
          />
        </audio>

        <p className="text-xs text-gray-400 mt-4">
          🎧 Rain + thunder sleep sound
        </p>
      </div>

      {/* 🌌 ANIMATION */}
      <style>{`
        .stars {
          position: absolute;
          width: 100%;
          height: 100%;
          background: radial-gradient(white 1px, transparent 1px);
          background-size: 50px 50px;
          opacity: 0.25;
          animation: moveStars 80s linear infinite;
        }

        @keyframes moveStars {
          from { transform: translateY(0); }
          to { transform: translateY(-200px); }
        }

        .moon {
          position: absolute;
          top: 80px;
          right: 80px;
          width: 110px;
          height: 110px;
          background: #fefce8;
          border-radius: 50%;
          box-shadow: 0 0 80px rgba(255,255,255,0.5);
        }
      `}</style>
    </div>
  );
};

export default SleepReminder;