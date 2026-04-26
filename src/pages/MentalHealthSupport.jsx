import NavigationButtons from "../components/NavigationButtons";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom"; // ✅ ADD THIS

export default function MentalHealthSupport() {
  const navigate = useNavigate(); // ✅ ADD THIS

  const sections = [
    {
      title: "🧠 What is Mental Health?",
      desc: "Mental health includes emotional, psychological, and social well-being. It affects how we think, feel, and act in daily life."
    },
    {
      title: "⚠️ Common Issues",
      desc: "Stress, anxiety, depression, overthinking, and burnout are common mental health challenges faced by many people."
    },
    {
      title: "🌿 Why It Matters",
      desc: "Good mental health helps you handle stress, make decisions, build relationships, and live a balanced life."
    },
    {
      title: "💡 Early Signs of Stress",
      desc: "Feeling tired, loss of interest, poor sleep, irritability, and difficulty focusing are warning signs."
    },
    {
      title: "🤝 When to Seek Help",
      desc: "If emotions feel overwhelming or long-lasting, talking to a counsellor or trusted person is important."
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-sky-50 to-purple-50 p-6">

      {/* TITLE */}
      <h1 className="text-3xl font-bold text-center text-slate-800 mb-2">
        🧠 Mental Health Support
      </h1>

      <p className="text-center text-slate-500 mb-8">
        Learn and understand emotional well-being 🌿
      </p>

      {/* CARDS */}
      <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">

        {sections.map((item, index) => (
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

      {/* MOTIVATION NOTE */}
      <div className="mt-10 text-center text-sm text-gray-500 max-w-xl mx-auto">
        💙 Remember: Mental health is just as important as physical health.
      </div>

      {/* NAVIGATION BUTTONS */}
      <div className="mt-10 flex justify-center gap-4">

        <button
          onClick={() => navigate("/resources")}
          className="px-5 py-2 rounded-xl bg-gray-200 hover:bg-gray-300"
        >
          ← Back 
        </button>

        <button
          onClick={() => navigate("/self-help")}
          className="px-5 py-2 rounded-xl bg-green-500 text-white hover:bg-green-600"
        >
          Next →
        </button>

      </div>

    </div>
  );
}