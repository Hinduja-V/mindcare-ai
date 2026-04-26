import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function AIMotivation() {

  const navigate = useNavigate();

  const quotes = [
    "You are stronger than you think 💪",
    "Small steps every day create big change 🌱",
    "Your future depends on your today 🌟",
    "Stay consistent, success will follow 🚀",
    "Discipline beats motivation 🎯",
    "Peace begins with a calm mind 🌿",
    "You are doing better than you think 💙",
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 px-6 py-10 flex flex-col items-center">

      {/* HEADER */}
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-slate-800">
          🤖 AI Motivation Space
        </h1>
        <p className="text-slate-500 mt-2">
          Build calmness, confidence & positivity 🌿
        </p>
      </div>

      {/* MAIN CARD */}
      <div className="w-full max-w-3xl bg-white/70 backdrop-blur-xl border border-white/40 shadow-lg rounded-3xl p-8">

        {/* TITLE */}
        <h2 className="text-xl font-semibold text-center text-slate-700 mb-6">
          🌟 Daily Motivation Quotes
        </h2>

        {/* QUOTES */}
        <div className="grid md:grid-cols-2 gap-5">

          {quotes.map((q, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="bg-white shadow-sm border border-gray-100 rounded-2xl p-5 text-center text-slate-700 italic"
            >
              “{q}”
            </motion.div>
          ))}

        </div>

        {/* INFO TEXT */}
        <p className="text-center text-sm text-gray-500 mt-6">
          💡 Read one quote daily to stay mentally strong
        </p>

      </div>

      {/* BACK BUTTON ONLY */}
      <div className="mt-10">
        <button
          onClick={() => navigate(-1)}
          className="px-6 py-2 bg-gray-200 hover:bg-gray-300 rounded-xl shadow-sm transition"
        >
          ⬅ Back
        </button>
      </div>

    </div>
  );
}