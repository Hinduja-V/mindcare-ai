import React, { useState } from "react";

const Meditation = () => {
  const videos = [
    { id: "SgapKdDys08", title: "Guided Meditation for Relaxation" },
    { id: "PrYt0Iew8WM", title: "Deep Sleep Meditation" },
    { id: "_G42Z7-vZvw", title: "Stress Relief Meditation" },
    { id: "3pLhetYsHfQ", title: "Mindfulness Breathing Meditation" },
  ];

  const [selected, setSelected] = useState(videos[0]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-violet-50 relative overflow-hidden p-6">

      {/* 🌸 Violet Glow Background */}
      <div className="absolute w-[400px] h-[400px] bg-violet-200 blur-[120px] opacity-40 rounded-full top-10 left-10"></div>
      <div className="absolute w-[400px] h-[400px] bg-purple-200 blur-[120px] opacity-30 rounded-full bottom-10 right-10"></div>

      {/* 🧘 MAIN CARD */}
      <div className="backdrop-blur-xl bg-white/70 border border-violet-100 shadow-2xl rounded-3xl p-6 w-[420px] text-center z-10">

        {/* TITLE */}
        <h1 className="text-2xl font-bold text-violet-700">
          🧘 Meditation Space
        </h1>

        <p className="text-gray-500 text-sm mb-4">
          Choose a session and relax your mind
        </p>

        {/* 🎥 VIDEO PLAYER */}
        <div className="rounded-2xl overflow-hidden shadow-lg mb-4">
          <iframe
            width="100%"
            height="220"
            src={`https://www.youtube.com/embed/${selected.id}?rel=0`}
            title="Meditation Video"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>

        {/* CURRENT TITLE */}
        <p className="text-violet-600 font-semibold mb-4">
          {selected.title}
        </p>

        {/* VIDEO LIST */}
        <div className="flex flex-col gap-2">

          {videos.map((video, index) => (
            <button
              key={index}
              onClick={() => setSelected(video)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition shadow-sm
              ${
                selected.id === video.id
                  ? "bg-violet-600 text-white"
                  : "bg-white/70 text-violet-700 hover:bg-violet-100"
              }`}
            >
              {video.title}
            </button>
          ))}

        </div>

        {/* NOTE */}
        <p className="text-xs text-gray-400 mt-4">
          Take 5–10 minutes daily for better mental health
        </p>

      </div>
    </div>
  );
};

export default Meditation;