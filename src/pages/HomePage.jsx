import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { Link, useNavigate, useLocation } from "react-router-dom";
import AboutMindCare from "../components/AboutMindCare";

/* IMAGES */
import activitiesImg from "../assets/activities.jpeg";
import gamesImg from "../assets/games.jpeg";
import relaxingImg from "../assets/relaxing.webp";
import chatImg from "../assets/chat.jpeg";
import resourcesImg from "../assets/resources.jpg";
import songsImg from "../assets/songs.jpeg";

const HomePage = () => {
  const navigate = useNavigate();
  const location = useLocation();

  /* ✅ SMOOTH SCROLL FIX */
  useEffect(() => {
    if (location.hash) {
      const el = document.getElementById(location.hash.replace("#", ""));
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 100);
      }
    }
  }, [location]);

  return (
    <div className="bg-white min-h-screen font-sans text-slate-800">

      {/* HERO */}
      <section className="pt-32 pb-24 px-6 bg-gradient-to-r from-slate-900 to-blue-900 text-white">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">

          <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }}>
            
            <span className="text-blue-300 font-semibold uppercase text-sm">
              Next-Gen Wellness
            </span>

            <h1 className="text-6xl md:text-7xl font-bold mt-4 bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
              MindCare AI
            </h1>

            <p className="text-lg text-gray-300 mt-6 mb-10">
              Stop managing stress. Start mastering it with AI-powered wellness.
            </p>

            <div className="flex gap-4">
              <Link to="/login">
                <button className="bg-blue-500 px-8 py-4 rounded-xl hover:bg-blue-600 shadow-md">
                  Get Started
                </button>
              </Link>

              <Link to="/assessment">
                <button className="border border-gray-400 px-8 py-4 rounded-xl hover:bg-white hover:text-black transition">
                  Start Assessment
                </button>
              </Link>
            </div>
          </motion.div>

          <motion.img
            src="https://cdn.memiah.co.uk/uploads/counselling-directory.org.uk/image_gallery/meditation-1717661535-hero.jpg"
            className="rounded-3xl shadow-md"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
          />
        </div>
      </section>

      {/* ECOSYSTEM */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">

          <h2 className="text-3xl font-semibold text-center mb-16">
            MINDCARE ECOSYSTEM
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard icon="🧠" title="AI Mood Sync" desc="Track emotions smartly." />
            <FeatureCard icon="🌿" title="Wellness Tourism" desc="Virtual nature escapes." />
            <FeatureCard icon="💬" title="AI Buddy" desc="Talk anytime, feel better." />
          </div>

        </div>
      </section>

      {/* RELAXATION HUB */}
      <section className="py-24 px-6 bg-slate-50">
        <div className="max-w-7xl mx-auto">

          <h3 className="text-3xl font-semibold text-center mb-12">
            CALM | RELAX | LISTEN
          </h3>

          <div className="grid md:grid-cols-3 gap-8">
            <YouTubeCard title="DEEP RELAXATION" videoId="lFcSrYw-ARY" />
            <YouTubeCard title="STRESS RELIEF" videoId="2OEL4P1Rz04" />
            <YouTubeCard title="MEDITATION" videoId="1ZYbU82GVz4" />
          </div>

        </div>
      </section>

      {/* FEATURES */}
      <section id="explore" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">

          <div className="bg-blue-50 rounded-3xl p-12">
            <h3 className="text-3xl font-semibold text-center mb-12">
              EXPLORE FEATURES
            </h3>

            <div className="grid md:grid-cols-3 gap-8">
              <FeatureBox title="ACTIVITIES" path="/activities" img={activitiesImg} />
              <FeatureBox title="GAMES" path="/games" img={gamesImg} />
              <FeatureBox title="RELAXING" path="/relaxing" img={relaxingImg} />
              <FeatureBox title="AI CHAT" path="/chat" img={chatImg} />
              <FeatureBox title="RESOURCES" path="/resources" img={resourcesImg} />
              <FeatureBox title="MOOD BASED SONG" path="/songs" img={songsImg} />
            </div>
          </div>

        </div>
      </section>

      {/* ✅ ABOUT US (IMPORTANT FIX HERE) */}
      <section id="about" className="py-24 px-6 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto text-center">

          <h2 className="text-4xl font-bold mb-10">
            ABOUT US
          </h2>

          <div className="bg-slate-800 rounded-3xl p-10 shadow-md">
            <AboutMindCare />
          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto text-center bg-slate-100 border rounded-3xl p-12">

          <span className="text-blue-600 text-sm font-semibold uppercase tracking-wide">
            WE ARE HERE FOR YOU
          </span>

          <h4 className="text-2xl font-semibold mt-3 mb-4">
            Need support?
          </h4>

          <p className="text-gray-500 mb-8">
            Your AI companion is always here for you.
          </p>

          <div className="flex justify-center gap-4">
            <button
              onClick={() => navigate("/chat")}
              className="bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700"
            >
              Talk to AI
            </button>

            <button className="border px-6 py-3 rounded-xl hover:bg-gray-200">
              Contact
            </button>
          </div>

        </div>
      </section>

    </div>
  );
};

/* COMPONENTS */

const FeatureCard = ({ icon, title, desc }) => (
  <motion.div
    whileHover={{ y: -5 }}
    className="bg-white border border-slate-200 p-6 rounded-xl shadow-sm hover:shadow-md transition"
  >
    <div className="text-3xl mb-3">{icon}</div>
    <h3 className="font-semibold">{title}</h3>
    <p className="text-sm text-gray-500 mt-2">{desc}</p>
  </motion.div>
);

const YouTubeCard = ({ title, videoId }) => (
  <motion.div
    whileHover={{ scale: 1.02 }}
    className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm"
  >
    <iframe
      className="w-full h-52"
      src={`https://www.youtube.com/embed/${videoId}`}
      title={title}
      allowFullScreen
    />
    <div className="p-4">
      <h4 className="font-medium">{title}</h4>
    </div>
  </motion.div>
);

const FeatureBox = ({ title, path, img }) => (
  <Link to={path}>
    <motion.div
      whileHover={{ y: -5 }}
      className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition"
    >
      <img src={img} alt={title} className="h-40 w-full object-cover" />
      <div className="p-4">
        <h3 className="font-semibold">{title}</h3>
      </div>
    </motion.div>
  </Link>
);

export default HomePage;