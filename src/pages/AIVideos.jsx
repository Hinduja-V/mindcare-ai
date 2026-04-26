import { motion } from "framer-motion";
import NavigationButtons from "../components/NavigationButtons";
import { useNavigate } from "react-router-dom";

export default function AIVideos() {

  const navigate = useNavigate();

  const videos = [
    {
      title: "AI Relaxing Nature Video",
      desc: "Calm forest ambience for stress relief 🌿",
      url: "https://www.youtube.com/embed/2OEL4P1Rz04",
    },
    {
      title: "Morning Motivation Speech",
      desc: "Start your day with energy 💪",
      url: "https://www.youtube.com/embed/ZXsQAXx_ao0",
    },
    {
      title: "Deep Focus Music",
      desc: "Improve concentration 🎧",
      url: "https://www.youtube.com/embed/smEqnnklfYs",
    },
    {
      title: "Sleep Relaxation",
      desc: "Peaceful sleep 🌙",
      url: "https://www.youtube.com/embed/inpok4MKVLM",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-sky-50 p-6">

      {/* HEADER */}
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-slate-800">
          🎥 AI Relaxing Videos
        </h1>
        <p className="text-slate-500 mt-2">
          Watch calming AI + motivational content 🌿
        </p>
      </div>

      {/* VIDEO GRID */}
      <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">

        {videos.map((video, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.02 }}
            className="bg-white/70 backdrop-blur-xl shadow-md rounded-3xl overflow-hidden border border-white/40"
          >
            <div className="aspect-video w-full bg-black">
              <iframe
                className="w-full h-full"
                src={video.url}
                title={video.title}
                allowFullScreen
              />
            </div>

            <div className="p-4 text-center">
              <h2 className="text-lg font-semibold text-blue-700">
                {video.title}
              </h2>
              <p className="text-sm text-gray-600 mt-1">
                {video.desc}
              </p>
            </div>
          </motion.div>
        ))}

      </div>

      {/* NOTE */}
      <p className="text-center text-xs text-gray-400 mt-8">
        💡 Some videos may not play if restricted by YouTube
      </p>

      {/* NAVIGATION BUTTONS */}
      <div className="mt-12 flex justify-center gap-4">

        <button
          onClick={() => navigate("/relaxing")}
          className="px-5 py-2 bg-gray-200 rounded-xl hover:bg-gray-300"
        >
          ⬅ Back
        </button>

        <button
          onClick={() => navigate("/ai-motivation")}
          className="px-5 py-2 bg-blue-500 text-white rounded-xl hover:bg-blue-600"
        >
          Next ➡
        </button>

      </div>

    </div>
  );
}