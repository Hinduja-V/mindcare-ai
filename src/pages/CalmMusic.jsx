import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function CalmMusic() {
  const audioRef = useRef(null);
  const navigate = useNavigate();

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrack, setCurrentTrack] = useState(0);

  const tracks = [
    {
      name: "Peaceful Piano",
      url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    },
    {
      name: "Soft Rain Sounds",
      url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    },
    {
      name: "Relaxing Ambient",
      url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    },
  ];

  const playMusic = async () => {
    try {
      await audioRef.current.play();
      setIsPlaying(true);
    } catch (err) {
      console.log(err);
    }
  };

  const pauseMusic = () => {
    audioRef.current.pause();
    setIsPlaying(false);
  };

  const changeTrack = (index) => {
    setCurrentTrack(index);
    setIsPlaying(false);

    setTimeout(() => {
      audioRef.current.load();
      audioRef.current.play();
      setIsPlaying(true);
    }, 100);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 via-sky-50 to-purple-50 p-6">

      {/* TITLE */}
      <h1 className="text-3xl font-bold text-slate-800 mb-2">
        🎧 Calm Music Therapy
      </h1>

      <p className="text-gray-500 mb-6 text-center">
        Relax your mind with peaceful sounds 🌿
      </p>

      {/* PLAYER */}
      <motion.div className="bg-white/70 backdrop-blur-xl shadow-lg rounded-3xl p-6 w-full max-w-md text-center border">

        <h2 className="text-xl font-semibold text-blue-700 mb-3">
          Now Playing 🎵
        </h2>

        <p className="text-gray-700 mb-4">
          {tracks[currentTrack].name}
        </p>

        <audio ref={audioRef}>
          <source src={tracks[currentTrack].url} type="audio/mp3" />
        </audio>

        {/* CONTROLS */}
        <div className="flex justify-center gap-4 mb-4">

          {!isPlaying ? (
            <button
              onClick={playMusic}
              className="bg-green-500 text-white px-5 py-2 rounded-xl hover:bg-green-600"
            >
              ▶ Play
            </button>
          ) : (
            <button
              onClick={pauseMusic}
              className="bg-red-500 text-white px-5 py-2 rounded-xl hover:bg-red-600"
            >
              ⏸ Pause
            </button>
          )}

        </div>

        {/* TRACK LIST */}
        <div className="space-y-2">
          {tracks.map((track, i) => (
            <div
              key={i}
              onClick={() => changeTrack(i)}
              className={`cursor-pointer p-2 rounded-xl border ${
                currentTrack === i
                  ? "bg-blue-100 text-blue-700"
                  : "bg-gray-50"
              }`}
            >
              🎵 {track.name}
            </div>
          ))}
        </div>
      </motion.div>

      {/* TIP */}
      <p className="text-xs text-gray-400 mt-6">
        🎧 Use headphones for better experience
      </p>

      {/* ✅ FIXED NAVIGATION BUTTONS */}
      <div className="mt-10 flex gap-6">

        {/* GREY BACK */}
        <button
          onClick={() => navigate(-1)}
          className="px-6 py-2 bg-gray-300 text-gray-800 rounded-xl shadow hover:bg-gray-400 transition"
        >
          ⬅ Back
        </button>

        {/* GREEN NEXT */}
        <button
          onClick={() => navigate("/ai-videos")}
          className="px-6 py-2 bg-green-500 text-white rounded-xl shadow hover:bg-green-600 transition"
        >
          Next ➡
        </button>

      </div>

    </div>
  );
}