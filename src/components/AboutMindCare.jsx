import React from "react";
import { motion } from "framer-motion";

const AboutMindCare = () => {
  return (
    <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">

      {/* LEFT SIDE - TEXT */}
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex flex-col justify-center h-full"
      >
        <h2 className="text-4xl font-bold mb-6 text-white">
          MindCare AI
        </h2>

        <p className="text-gray-300 leading-relaxed mb-4">
          MindCare AI is an intelligent mental wellness platform designed to support students and individuals in managing stress, improving focus, and building a healthier lifestyle.
        </p>

        <p className="text-gray-300 leading-relaxed mb-4">
          Unlike traditional applications, MindCare AI combines user behavior, daily check-ins, and AI-driven insights to understand your emotional state and adapt accordingly.
        </p>

        <p className="text-gray-300 leading-relaxed mb-4">
          When you're calm, it promotes growth through habits and achievements. During moderate stress, it simplifies your experience. In high stress, it creates a calming environment with breathing exercises and minimal UI.
        </p>

        <p className="text-gray-300 leading-relaxed">
          With features like relaxation activities, games, mood-based music, and AI suggestions, MindCare AI becomes your personal wellness companion that grows with you.
        </p>
      </motion.div>

      {/* RIGHT SIDE - IMAGE */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex justify-center"
      >
        <img
          src="https://i.pinimg.com/1200x/8d/f7/3a/8df73aecad13dd948f872297435d7d52.jpg"
          alt="MindCare AI"
          className="rounded-3xl shadow-lg w-full max-w-md h-[400px] object-cover"
        />
      </motion.div>

    </div>
  );
};

export default AboutMindCare;