import React, { useState } from "react";
import { motion } from "framer-motion";

const SOSPage = () => {
  const [showMusic, setShowMusic] = useState(false);

  const handleEmergency = () => {
    alert("🚨 Emergency Alert Sent!");
  };

  const handleCalm = () => {
    setShowMusic(true);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-red-100 to-red-300">

      {/* ✅ ONLY ONE MOTION DIV */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white rounded-3xl shadow-2xl p-8 max-w-sm w-full text-center min-h-[520px] flex flex-col justify-center"
      >
        {/* IMAGE */}
        <img
          src="https://cdn-icons-png.flaticon.com/512/564/564619.png"
          alt="SOS"
          className="w-24 mx-auto mb-6"
        />

        {/* TITLE */}
        <h1 className="text-3xl font-bold text-red-600 mb-4">
          🆘 Emergency Help
        </h1>

        {/* DESCRIPTION */}
        <p className="text-gray-600 mb-6">
          “When everything feels overwhelming, help is just one tap away.”
        </p>

        <p className="text-sm text-gray-500 mb-8">
          You are not alone. Reach out instantly for support and safety.
        </p>

        {/* SOS BUTTON */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={handleEmergency}
          className="bg-red-600 text-white px-8 py-4 rounded-full text-lg font-bold shadow-lg hover:bg-red-700"
        >
          🚨 Trigger SOS
        </motion.button>

        {/* ACTIONS */}
        <div className="mt-6 space-y-2">
          <button
            onClick={() => alert("Connecting to AI support...")}
            className="text-blue-600 underline"
          >
            Talk to AI Support
          </button>

          <br />

          <button
            onClick={handleCalm}
            className="text-green-600 underline"
          >
            Calm Me Down
          </button>
        </div>

       {/* 🎵 YOUTUBE PLAYER (VERTICAL) */}
{showMusic && (
  <div className="mt-6 w-full aspect-video">
  <iframe
    className="w-full h-full rounded-xl"
    src="https://www.youtube.com/embed/2OEL4P1Rz04?autoplay=1"
    title="Relaxing Music"
    allow="autoplay"
  />
</div>
)}
      </motion.div>
    </div>
  );
};

export default SOSPage;