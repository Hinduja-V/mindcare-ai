import NavigationButtons from "../components/NavigationButtons";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function GamesPage() {
  const navigate = useNavigate();

  const pageQuote = "Play, relax, and let your mind breathe 🎮";

  const games = [
    {
      name: "Breathing Bubble Game",
      path: "/games/breathing",
      color: "bg-blue-50",
      text: "text-blue-700",
      quote: "Breathe in calm, breathe out stress 🌿",
    },
    {
      name: "Pop the Stress Ball",
      path: "/games/stress-ball",
      color: "bg-pink-50",
      text: "text-pink-700",
      quote: "Every pop releases a little tension 💗",
    },
    {
      name: "Bubble Wrap Pop Game",
      path: "/games/bubble-wrap",
      color: "bg-yellow-50",
      text: "text-yellow-700",
      quote: "Satisfying pops for instant relief 🎯",
    },
    {
      name: "Zen Color Tap Game",
      path: "/games/zen-color-tap",
      color: "bg-purple-50",
      text: "text-purple-700",
      quote: "Tap colors, find your calm 🎨",
    },
    {
      name: "Zen Garden / Sand Rake",
      path: "/games/zen-garden",
      color: "bg-green-50",
      text: "text-green-700",
      quote: "Create peace one line at a time 🌱",
    },
    {
      name: "Cube Games",
      path: "/games/cube",
      color: "bg-slate-100",
      text: "text-slate-700",
      quote: "Solve, relax, repeat 🧊",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 p-8">

      {/* Title */}
      <h2 className="text-3xl font-bold text-center text-slate-800">
        🎮 Games
      </h2>

      {/* Page Quote */}
      <div className="mt-4 mb-10 flex justify-center">
        <div className="bg-white shadow-sm rounded-xl px-6 py-3 text-center text-slate-600 italic max-w-md">
          “{pageQuote}”
        </div>
      </div>

      {/* Games Grid */}
      <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">

        {games.map((game) => (
          <motion.div
            key={game.name}
            whileHover={{ scale: 1.03 }}
            onClick={() => navigate(game.path)}
            className={`rounded-2xl shadow-md p-6 cursor-pointer ${game.color}`}
          >
            <h3 className={`text-lg font-semibold text-center ${game.text}`}>
              {game.name}
            </h3>

            <p className="mt-4 text-sm italic text-center opacity-80">
              “{game.quote}”
            </p>
          </motion.div>
        ))}

      </div>

      <div className="mt-12 flex justify-center">
        <NavigationButtons />
      </div>

    </div>
  );
}