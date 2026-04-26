import { motion } from "framer-motion";
import NavigationButtons from "../components/NavigationButtons";
import { useNavigate } from "react-router-dom"; // ✅ ADD

export default function SelfHelpSuggestions() {
  const navigate = useNavigate(); // ✅ ADD

  const tips = [
    {
      title: "🌬️ 1. Deep Breathing",
      desc: "Take 4-7-8 breaths: inhale 4s, hold 7s, exhale 8s. It instantly calms stress."
    },
    {
      title: "🚶 2. Daily Walk",
      desc: "Walk for 15–20 minutes daily. Fresh air improves mood and reduces anxiety."
    },
    {
      title: "📝 3. Write Your Thoughts",
      desc: "Write what you feel. Don’t judge it. This reduces emotional pressure."
    },
    {
      title: "🎧 4. Calm Music",
      desc: "Listen to soft instrumental or nature sounds to relax your mind."
    },
    {
      title: "📵 5. Reduce Screen Time",
      desc: "Avoid overuse of mobile before sleep. It helps your brain rest better."
    },
    {
      title: "💤 6. Proper Sleep",
      desc: "Sleep 7–8 hours daily. A tired brain increases stress and negative thoughts."
    },
    {
      title: "🥗 7. Healthy Food",
      desc: "Eat fruits, vegetables, and drink enough water. Body health affects mental health."
    },
    {
      title: "🧘 8. Meditation Practice",
      desc: "Even 5 minutes of meditation daily can reduce anxiety and improve focus."
    },
    {
      title: "🤝 9. Talk to Someone",
      desc: "Share your feelings with friends, family, or counsellors. Don’t stay alone."
    },
    {
      title: "❤️ 10. Self Acceptance",
      desc: "Be kind to yourself. You are doing your best, and that is enough."
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-sky-50 to-purple-50 p-6">

      {/* TITLE */}
      <h1 className="text-3xl font-bold text-center text-slate-800 mb-2">
        🌿 Self Help Suggestions
      </h1>

      <p className="text-center text-slate-500 mb-8">
        Simple daily habits to manage stress & depression 💙
      </p>

      {/* CARDS */}
      <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">

        {tips.map((item, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.03 }}
            className="bg-white/60 backdrop-blur-xl border border-white/40 shadow-md rounded-2xl p-5"
          >
            <h2 className="text-lg font-semibold text-blue-700 mb-2">
              {item.title}
            </h2>

            <p className="text-sm text-gray-600">
              {item.desc}
            </p>
          </motion.div>
        ))}

      </div>

      {/* FOOT MESSAGE */}
      <div className="mt-10 text-center text-sm text-gray-500 max-w-xl mx-auto">
        💡 Remember: Small steps every day lead to big mental health improvement.
      </div>

      {/* NAVIGATION BUTTONS */}
      <div className="mt-10 flex justify-center gap-4">

        <button
          onClick={() => navigate("/mental-health")}
          className="px-5 py-2 rounded-xl bg-gray-200 hover:bg-gray-300"
        >
         ← Back 
        </button>

        <button
          onClick={() => navigate("/counsellor")}
          className="px-5 py-2 rounded-xl bg-green-500 text-white hover:bg-green-600"
        >
          Next →
        </button>

      </div>

    </div>
  );
}