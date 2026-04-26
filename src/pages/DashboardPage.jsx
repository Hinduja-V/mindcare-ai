import React, { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const [energy, setEnergy] = useState(50);
  const userName = localStorage.getItem("name") || "Hinduja";

  const navigate = useNavigate();

  return (
    <div className="bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 min-h-screen text-slate-900 font-sans p-6 md:p-12">

      {/* HEADER */}
      <header className="max-w-7xl mx-auto flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mb-14">

        {/* GREETING */}
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
          <h1 className="text-4xl lg:text-5xl font-black">
            Hello, {userName} 👋
          </h1>
          <p className="text-slate-500 mt-2 font-medium">
            Your mental wellness dashboard is ready.
          </p>
        </motion.div>

        {/* QUICK ACTIONS */}
        <div className="flex gap-3 flex-wrap">

          <button className="p-4 bg-white rounded-2xl border shadow-sm hover:shadow-md">
            🔔
          </button>

          <button
            onClick={() => navigate("/features")}
            className="bg-blue-600 text-white px-6 py-3 rounded-2xl font-bold hover:bg-blue-700 shadow-lg"
          >
            Explore Features 🚀
          </button>

          <button
            onClick={() => navigate("/sleep")}
            className="bg-indigo-500 text-white px-6 py-3 rounded-2xl font-bold hover:bg-indigo-600 shadow-lg"
          >
            🌙 Sleep Mode
          </button>

          <button className="w-12 h-12 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-2xl"></button>
        </div>
      </header>

      {/* MAIN GRID */}
      <main className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8">

        {/* ENERGY CARD */}
        <motion.section
          className="md:col-span-8 bg-white rounded-[40px] p-10 shadow-xl"
          whileHover={{ y: -4 }}
        >
          <span className="text-xs font-bold text-blue-600 uppercase">
            Live Mental Status
          </span>

          <h2 className="text-5xl font-black mt-4 mb-8">
            How’s your <br /> energy today?
          </h2>

          <input
            type="range"
            min="0"
            max="100"
            value={energy}
            onChange={(e) => setEnergy(Number(e.target.value))}
            className="w-full accent-blue-600"
          />

          <p className="mt-4 font-bold text-blue-600 text-xl">
            {energy}% Optimized
          </p>

          {/* SMART SUGGESTION */}
          <div className="mt-6 p-4 bg-blue-50 rounded-2xl border border-blue-100">
            {energy < 40 ? (
              <p>😴 Low energy detected — Try Sleep Mode 🌙</p>
            ) : energy < 70 ? (
              <p>🙂 Moderate energy — Try breathing exercise 🧘</p>
            ) : (
              <p>🔥 High energy — Great time for productivity!</p>
            )}
          </div>

          <div className="flex gap-4 mt-8 flex-wrap">

            <button className="bg-blue-600 text-white px-8 py-4 rounded-2xl font-bold">
              Sync Mood
            </button>

            <button className="bg-slate-100 px-8 py-4 rounded-2xl font-bold">
              Log Journal
            </button>

            <button
              onClick={() => navigate("/sleep")}
              className="bg-indigo-100 text-indigo-700 px-8 py-4 rounded-2xl font-bold"
            >
              🌙 Quick Sleep
            </button>
          </div>
        </motion.section>

        {/* SIDEBAR */}
        <aside className="md:col-span-4 grid gap-6">

          {/* STRESS */}
          <div className="bg-white p-8 rounded-[40px] shadow-lg">
            <h3 className="text-slate-400 font-bold mb-4 uppercase text-xs">
              Current Stress
            </h3>
            <span className="text-5xl font-black">Low</span>
          </div>

          {/* AI CHAT */}
          <motion.button
            onClick={() => navigate("/chat")}
            whileHover={{ scale: 1.05 }}
            className="bg-gradient-to-br from-blue-600 to-indigo-700 p-8 rounded-[40px] text-left text-white shadow-xl"
          >
            <h3 className="text-2xl font-black">
              Talk to AI Buddy
            </h3>
            <p className="text-sm opacity-80 mt-2">
              Always listening...
            </p>
          </motion.button>

          {/* SLEEP QUICK CARD */}
          <motion.button
            onClick={() => navigate("/sleep")}
            whileHover={{ scale: 1.05 }}
            className="bg-gradient-to-br from-indigo-400 to-purple-500 p-8 rounded-[40px] text-left text-white shadow-xl"
          >
            <h3 className="text-2xl font-black">
              Sleep Mode
            </h3>
            <p className="text-sm opacity-90 mt-2">
              Relax, breathe & sleep peacefully 🌙
            </p>
          </motion.button>

        </aside>

        {/* TASKS */}
        <section className="md:col-span-12">
          <div className="bg-white p-10 rounded-[50px] shadow-xl">

            <h3 className="text-2xl font-black mb-8">
              Daily Micro-Wins
            </h3>

            <div className="grid md:grid-cols-3 gap-6">
              <TaskItem title="2 Min Box Breathing" />
              <TaskItem title="Log Hydration" completed />
              <TaskItem title="Nature Break" />
            </div>

          </div>
        </section>

      </main>
    </div>
  );
};

const TaskItem = ({ title, completed }) => (
  <motion.div
    className={`p-6 rounded-3xl shadow-sm ${
      completed ? "bg-green-100" : "bg-slate-100"
    }`}
    whileHover={{ scale: 1.05 }}
  >
    <h4 className="font-bold">{title}</h4>
    {completed && <p className="text-green-600">Done ✓</p>}
  </motion.div>
);

export default Dashboard;