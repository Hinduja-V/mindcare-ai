import NavigationButtons from "../components/NavigationButtons";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function RelaxingPage() {
  const navigate = useNavigate();

  const items = [
    {
      name: "Calm Music",
      path: "/calm-music",
      color: "bg-blue-100 text-blue-700",
      emoji: "🎧",
      quote: "“Let the music calm your mind”",
    },
    {
      name: "AI Videos",
      path: "/ai-videos",
      color: "bg-purple-100 text-purple-700",
      emoji: "🎥",
      quote: "“Watch peace flow through visuals”",
    },
    {
      name: "AI Motivation",
      path: "/ai-motivation",
      color: "bg-green-100 text-green-700",
      emoji: "🤖",
      quote: "“Small motivation, big mindset shift”",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 p-8 pb-28">

      {/* TOP QUOTE */}
      <div className="flex justify-center mb-8">
        <div className="bg-white px-6 py-3 rounded-xl shadow text-gray-600 italic">
          “Relax, refresh, and recharge your mind 🌿”
        </div>
      </div>

      {/* TITLE */}
      <h2 className="text-4xl font-bold text-center mb-3 text-slate-800">
        🌿 Relaxing Zone
      </h2>

      <p className="text-center text-slate-500 mb-10">
        Choose what helps you feel calm and peaceful
      </p>

      {/* GRID */}
      <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">

        {items.map((item) => (
          <motion.div
            key={item.name}
            whileHover={{ y: -8, scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => navigate(item.path)}
            className={`rounded-3xl p-6 cursor-pointer shadow-md border border-white/40 
            backdrop-blur-lg transition ${item.color}`}
          >
            {/* EMOJI */}
            <div className="text-3xl mb-3">{item.emoji}</div>

            <h3 className="text-xl font-semibold">
              {item.name}
            </h3>

            {/* QUOTE */}
            <p className="text-sm mt-3 italic opacity-80">
              {item.quote}
            </p>

            <p className="text-xs mt-4 opacity-60">
              Tap to relax →
            </p>
          </motion.div>
        ))}

      </div>

      {/* NAVIGATION */}
      <div className="mt-12 flex justify-center">
        <NavigationButtons />
      </div>

    </div>
  );
}