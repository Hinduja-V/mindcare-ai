import { useState } from "react";
import { motion } from "framer-motion";
import NavigationButtons from "../components/NavigationButtons";

export default function MoodSongsPage() {
  const [mood, setMood] = useState("");

  const moodVideos = {
    happy: "ZbZSe6N_BXs",
    sad: "hoNb6HuNmU0",
    calm: "2OEL4P1Rz04",
    focus: "lFcSrYw-ARY",
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 p-8">

      {/* TITLE */}
      <h2 className="text-3xl font-bold text-center mb-6 text-slate-800">
        🎧 Mood Songs
      </h2>

      <p className="text-center text-slate-500 mb-8">
        Select your mood and let music heal your mind
      </p>

      {/* SELECT BOX */}
      <div className="flex justify-center">
        <select
          onChange={(e) => setMood(e.target.value)}
          className="bg-white/70 backdrop-blur-xl border border-white/40 rounded-2xl px-5 py-3 shadow-md focus:ring-2 focus:ring-blue-300 outline-none text-slate-700"
        >
          <option value="">Select Mood 😊</option>
          <option value="happy">😊 Happy</option>
          <option value="sad">😔 Sad</option>
          <option value="calm">🌿 Calm</option>
          <option value="focus">🎯 Focus</option>
        </select>
      </div>

      {/* VIDEO */}
      {mood && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-10 max-w-3xl mx-auto bg-white/60 backdrop-blur-xl border border-white/40 p-5 rounded-3xl shadow-lg"
        >
          <h3 className="text-lg font-semibold mb-4 text-center capitalize text-slate-700">
            {mood} Mood Music 🎶
          </h3>

          <iframe
            className="w-full h-64 rounded-2xl"
            src={`https://www.youtube.com/embed/${moodVideos[mood]}`}
            title="Mood Music"
            allowFullScreen
          />
        </motion.div>
      )}

      {/* NAVIGATION */}
      <div className="mt-12 flex justify-center">
        <NavigationButtons />
      </div>

    </div>
  );
}