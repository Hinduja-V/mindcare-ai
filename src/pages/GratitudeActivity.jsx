import React, { useState } from "react";
import { motion } from "framer-motion";

export default function GratitudeActivity() {
  const [entries, setEntries] = useState(["", "", ""]);
  const [submitted, setSubmitted] = useState(false);
  const [mood, setMood] = useState("");

  const prompts = [
    "What made you smile today?",
    "Who are you thankful for?",
    "What is something small you enjoyed?",
    "What went well today?",
    "What are you proud of today?"
  ];

  const randomPrompt = prompts[Math.floor(Math.random() * prompts.length)];

  const handleChange = (i, value) => {
    const updated = [...entries];
    updated[i] = value;
    setEntries(updated);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-pink-100 to-purple-100 p-6">

      <h2 className="text-3xl font-bold mb-3 text-pink-700">
        💖 Gratitude Journal
      </h2>

      <p className="italic text-gray-600 mb-6 text-center">
        "{randomPrompt}"
      </p>

      {!submitted ? (
        <>
          {/* CARDS */}
          <div className="grid gap-4 w-full max-w-md">
            {entries.map((item, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.03 }}
                className="bg-white p-4 rounded-xl shadow"
              >
                <input
                  value={item}
                  onChange={(e) => handleChange(i, e.target.value)}
                  placeholder={`Gratitude ${i + 1}`}
                  className="w-full outline-none"
                />
              </motion.div>
            ))}
          </div>

          {/* MOOD */}
          <div className="flex gap-4 mt-6">
            {["😊", "😌", "😐", "😔"].map((m) => (
              <button
                key={m}
                onClick={() => setMood(m)}
                className={`text-2xl p-2 rounded-full 
                ${mood === m ? "bg-pink-200" : ""}`}
              >
                {m}
              </button>
            ))}
          </div>

          {/* SUBMIT */}
          <button
            onClick={() => setSubmitted(true)}
            className="mt-6 bg-pink-500 text-white px-6 py-2 rounded-lg hover:bg-pink-600"
          >
            Save Reflection
          </button>
        </>
      ) : (
        <>
          {/* RESULT */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="bg-white p-6 rounded-xl shadow-md text-center max-w-md"
          >
            <h3 className="text-xl font-semibold mb-3 text-pink-600">
              🌸 Your Gratitude
            </h3>

            {entries.map((e, i) => (
              <p key={i} className="text-gray-700 mb-2">
                {e || "—"}
              </p>
            ))}

            <p className="mt-4 text-2xl">{mood}</p>
          </motion.div>

          {/* RESET */}
          <button
            onClick={() => {
              setEntries(["", "", ""]);
              setSubmitted(false);
              setMood("");
            }}
            className="mt-6 bg-gray-500 text-white px-5 py-2 rounded-lg"
          >
            Do Again
          </button>
        </>
      )}

    </div>
  );
}