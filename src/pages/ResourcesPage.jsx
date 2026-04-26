import NavigationButtons from "../components/NavigationButtons";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function ResourcesPage() {
  const navigate = useNavigate();

  const resources = [
    {
      name: "Mental Health Support",
      desc: "Learn and understand emotional well-being 🧠",
      path: "/mental-health",   // ✅ FIXED (important)
      color: "from-blue-100 to-blue-50 text-blue-700",
    },
    {
      name: "Self Help Suggestions",
      desc: "Daily habits to improve your mental wellness 🌱",
      path: "/self-help",
      color: "from-green-100 to-green-50 text-green-700",
    },
    {
      name: "Counsellor Support",
      desc: "Connect with professionals for guidance 💬",
      path: "/counsellor",
      color: "from-purple-100 to-purple-50 text-purple-700",
    },
    {
      name: "Helpline",
      desc: "Immediate support during difficult moments 🚨",
      path: "/sos",
      color: "from-red-100 to-red-50 text-red-600",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 p-8">

      {/* TITLE */}
      <h2 className="text-3xl font-bold text-center mb-4 text-slate-800">
        📚 Mental Health Resources
      </h2>

      <p className="text-center text-slate-500 mb-10">
        You are not alone — support is always available 🤍
      </p>

      {/* GRID */}
      <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">

        {resources.map((item) => (
          <motion.div
            key={item.name}
            whileHover={{ y: -6, scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => navigate(item.path)}
            className={`rounded-3xl shadow-md border border-white/40 backdrop-blur-xl p-6 cursor-pointer bg-gradient-to-br ${item.color}`}
          >
            <h3 className="text-lg font-semibold">
              {item.name}
            </h3>

            <p className="text-sm mt-2 opacity-80">
              {item.desc}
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