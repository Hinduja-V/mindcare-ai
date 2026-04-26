import NavigationButtons from "../components/NavigationButtons";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

export default function ActivitiesPage() {
  const navigate = useNavigate();

  const quotes = [
    "Take a deep breath. It’s just a bad moment, not a bad life.",
    "Healing begins when you choose to pause.",
    "Your mind deserves the same care as your body.",
    "Small steps every day lead to big healing.",
    "Peace starts with one mindful breath.",
    "You are doing better than you think."
  ];

  const [quote, setQuote] = useState(quotes[0]);

  useEffect(() => {
    const interval = setInterval(() => {
      const random = quotes[Math.floor(Math.random() * quotes.length)];
      setQuote(random);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const items = [
    {
      name: "Whiteboard Activities",
      path: "/whiteboard",
      color: "from-blue-100 to-blue-50 text-blue-700",
      desc: "Express your thoughts freely ✍️"
    },
    {
      name: "Breathing Exercise",
      path: "/breathing",
      color: "from-green-100 to-green-50 text-green-700",
      desc: "Inhale calm, exhale stress 🌿"
    },
    {
      name: "Short Meditation",
      path: "/meditation",
      color: "from-purple-100 to-purple-50 text-purple-700",
      desc: "Find peace within yourself 🧘"
    },
    {
      name: "Gratitude Activities",
      path: "/gratitude",
      color: "from-pink-100 to-pink-50 text-pink-700",
      desc: "Gratitude changes everything 💖"
    },
    {
      name: "Sleep",
      path: "/sleep",
      color: "from-indigo-100 to-indigo-50 text-indigo-700",
      desc: "Rest is healing for mind & body 🌙"
    },
    {
      name: "Pomodoro Timer",
      path: "/pomodoro",
      color: "from-orange-100 to-orange-50 text-orange-700",
      desc: "Focus deeply, rest wisely 🍅"
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 p-8">

      {/* TITLE */}
      <h2 className="text-4xl font-bold text-center mb-6 text-slate-800">
        🌿 Wellness Activities
      </h2>

      {/* QUOTE BOX */}
      <div className="max-w-3xl mx-auto mb-10">
        <motion.div
          key={quote}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/60 backdrop-blur-xl border border-white/40 shadow-md rounded-2xl p-5 text-center text-slate-700 italic"
        >
          “{quote}”
        </motion.div>
      </div>

      {/* GRID */}
      <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">

        {items.map((item) => (
          <motion.div
            key={item.name}
            whileHover={{ y: -8, scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => navigate(item.path)}
            className={`rounded-3xl p-6 cursor-pointer shadow-md border border-white/40 backdrop-blur-xl bg-gradient-to-br ${item.color}`}
          >

            <h3 className="text-lg font-semibold">
              {item.name}
            </h3>

            {/* ✅ ONLY CHANGED THIS LINE */}
            <p className="text-sm mt-2 opacity-70 italic">
              “{item.desc}”
            </p>

          </motion.div>
        ))}

      </div>

      {/* NAVIGATION */}
      <div className="mt-14 flex justify-center">
        <NavigationButtons />
      </div>

    </div>
  );
}