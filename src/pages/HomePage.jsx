import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link, useNavigate, useLocation } from "react-router-dom";
import AboutMindCare from "../components/AboutMindCare";
import Footer from "../components/Footer";
import TherapyCard from "../components/TherapyCard";
/* --- Add these new icon imports --- */
import { FaUsers, FaLeaf, FaBrain, FaMusic, FaSmog, FaMasksTheater } from "react-icons/fa6";

/* IMAGES */
import heroBg from "../assets/nature-bg.jpg"; 
import activitiesImg from "../assets/activities.jpg";
import gamesImg from "../assets/games.avif";
import relaxingImg from "../assets/relaxing.jpg";
import chatImg from "../assets/chat.jpg";
import resourcesImg from "../assets/resources.jpeg";
import songsImg from "../assets/songs.jpg";

// ✅ SHARED DATA & STATE - MOVED TO TOP
const experiences = [
  {
    id: 0,
    title: "Personalized Relaxation",
    desc: "Tailored soundscapes and guided breathing exercises designed specifically for your current emotional state.",
    icon: <FaMusic className="text-3xl" />,
    color: "bg-teal-400",
    lightColor: "bg-teal-50",
    path: "/relaxing"
  },
  {
    id: 1,
    title: "Mindful Activities",
    desc: "Engage in AI-curated activities that help you stay present and reduce daily anxiety effectively.",
    icon: <FaLeaf className="text-3xl" />,
    color: "bg-blue-500",
    lightColor: "bg-blue-50",
    path: "/activities"
  },
  {
    id: 2,
    title: "Emotional Support AI",
    desc: "24/7 access to our empathetic AI companion, ready to listen and provide mastering stress techniques.",
    icon: <FaBrain className="text-3xl" />,
    color: "bg-purple-500",
    lightColor: "bg-purple-50",
    path: "/chat"
  }
];

// ✅ SINGLE HomePage COMPONENT
const HomePage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [activeExperience, setActiveExperience] = useState(1);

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
    <div className="bg-white min-h-screen font-sans text-slate-800 flex flex-col justify-between">
      <div>
        {/* HERO */}
        <section
          className="relative pt-32 pb-24 px-6 text-white"
          style={{
            backgroundImage: `url(${heroBg})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="absolute inset-0 bg-black/40"></div>
          <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center relative z-10">
            <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }}>
              <span className="text-blue-300 font-semibold uppercase text-sm">
                Next-Gen Wellness
              </span>
              <h1 className="text-6xl md:text-7xl font-bold mt-4 bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                MindCare AI
              </h1>
              <p className="text-lg text-gray-200 mt-6 mb-10">
                Stop managing stress. Start mastering it with AI-powered wellness.
              </p>
              <div className="flex gap-4">
                <Link to="/login">
                  <button className="bg-blue-500 px-8 py-4 rounded-xl hover:bg-blue-600 shadow-md">
                    Get Started
                  </button>
                </Link>
                <Link to="/assessment">
                  <button className="border border-gray-300 px-8 py-4 rounded-xl hover:bg-white hover:text-black transition">
                    Start Assessment
                  </button>
                </Link>
              </div>
            </motion.div>
            <motion.img
              src="https://psychcounsellingclinic.com/wp-content/uploads/2024/06/what-is-individual-therapy-768x513.jpg"
              className="rounded-3xl shadow-md"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
            />
          </div>
        </section>

        {/* ✅ EXPERIENCE SECTION - NOW FULLY FUNCTIONAL */}
        <section className="py-24 px-6 bg-white">
          <div className="max-w-7xl mx-auto text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-800 mb-4">EXPERIENCE A CALMER YOU</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              Discover a personalized journey designed to reduce stress and improve wellbeing.
            </p>
          </div>

          <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-4 h-[500px]">
            {experiences.map((exp) => (
              <motion.div
                key={exp.id}
                onMouseEnter={() => setActiveExperience(exp.id)}
                animate={{ 
                  flex: activeExperience === exp.id ? 4 : 1,
                }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                className={`relative overflow-hidden rounded-3xl cursor-pointer flex flex-col ${
                  activeExperience === exp.id ? exp.color : exp.lightColor
                }`}
              >
                <div className={`p-8 h-full flex ${activeExperience === exp.id ? 'flex-col justify-center' : 'flex-col items-center justify-start mt-10'}`}>
                  <div className={`mb-6 p-4 rounded-2xl ${activeExperience === exp.id ? 'bg-white/20 text-white w-fit' : 'text-slate-400'}`}>
                    {exp.icon}
                  </div>
                  <div className={activeExperience === exp.id ? "block" : "hidden md:block"}>
                    <h3 className={`text-2xl font-bold mb-4 whitespace-nowrap ${
                      activeExperience === exp.id ? "text-white" : "text-slate-800 [writing-mode:vertical-lr] rotate-180"
                    }`}>
                      {exp.title}
                    </h3>
                    {activeExperience === exp.id && (
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                      >
                        <p className="text-white/90 mb-8 max-w-md text-lg leading-relaxed">
                          {exp.desc}
                        </p>
                        <Link to={exp.path}>
                          <button className="bg-white text-slate-800 px-8 py-3 rounded-xl font-bold hover:bg-slate-50 transition-colors shadow-lg">
                            Explore {exp.title.split(' ')[1]}
                          </button>
                        </Link>
                      </motion.div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* THERAPY SERVICES */}
        <section className="py-24 px-6 bg-gradient-to-b from-gray-50 to-white overflow-hidden">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16 relative">
              <span className="text-blue-500 font-bold uppercase text-xs tracking-widest bg-blue-100/70 px-4 py-1.5 rounded-full inline-block">
                Professional Support
              </span>
              <h2 className="text-4xl md:text-5xl font-extrabold mt-4 text-slate-800 tracking-tight">
                Our Therapy Services
              </h2>
              <div className="w-24 h-1.5 bg-gradient-to-r from-blue-500 to-cyan-300 mx-auto mt-7 rounded-full shadow-md"></div>
              <p className="text-gray-500 mt-9 max-w-2xl mx-auto text-lg leading-relaxed font-normal">
                Scientifically designed therapy methods that help improve emotional balance, 
                reduce stress, and support mental wellbeing.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
              <TherapyCard
                title="Family Therapy"
                desc="Improves communication, resolves conflicts, and strengthens emotional relationships within families."
                IconComponent={<FaUsers className="text-blue-600 text-5xl" />}
              />
              <TherapyCard
                title="Nature Therapy"
                desc="Reduces stress and anxiety by reconnecting the mind with natural environments and outdoors."
                IconComponent={<FaLeaf className="text-blue-600 text-5xl" />}
              />
              <TherapyCard
                title="Cognitive Behavioral (CBT)"
                desc="Helps identify and change negative thoughts into healthier, more productive thinking patterns."
                IconComponent={<FaBrain className="text-blue-600 text-5xl" />}
              />
              <TherapyCard
                title="Movement Therapy"
                desc="Uses physical body movement (such as music or dance) to release emotional tension and improve mental clarity."
                IconComponent={<FaMusic className="text-blue-600 text-5xl" />}
              />
              <TherapyCard
                title="Aromatherapy"
                desc="Uses natural scents to calm the mind, reduce anxiety, and improve restorative sleep quality."
                IconComponent={<FaSmog className="text-blue-600 text-5xl" />}
              />
              <TherapyCard
                title="Drama Therapy"
                desc="Uses role-play and storytelling to express emotions and support deep psychological healing."
                IconComponent={<FaMasksTheater className="text-blue-600 text-5xl" />}
              />
            </div>
          </div>
        </section>

        {/* VIDEO SECTION */}
        <section className="py-24 px-6 bg-gradient-to-b from-blue-50 to-white">
          <div className="max-w-7xl mx-auto text-center">
            <h3 className="text-3xl font-semibold mb-12">
              CALM | RELAX | LISTEN
            </h3>
            <VideoCarousel />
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
                <FeatureBox title="SONGS" path="/songs" img={songsImg} />
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="py-24 px-6 bg-white">
          <div className="max-w-7xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-10 text-slate-800">
              ABOUT US
            </h2>
            <div className="rounded-3xl p-10 border border-gray-200 bg-white shadow-lg">
              <AboutMindCare />
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </div>
  );
};

/* 🔥 VIDEO CAROUSEL */
const VideoCarousel = () => {
  const videos = [
    { title: "Relaxation", desc: "Let go of stress and feel calm.", id: "lFcSrYw-ARY" },
    { title: "Stress Relief", desc: "Reduce anxiety and refresh mind.", id: "2OEL4P1Rz04" },
    { title: "Meditation", desc: "Deep focus and inner peace.", id: "1ZYbU82GVz4" },
    { title: "Deep Sleep Music", desc: "Helps you fall into deep sleep.", id: "DWcJFNfaw9c" },
    { title: "Ocean Waves Relaxation", desc: "Calm sea sounds for peace.", id: "eKFTSSKCzWA" },
  ];

  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);

  const getIndex = (i) => (i + videos.length) % videos.length;

  const getThumbnailUrl = (videoId) => {
    const qualities = [
      `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`,
      `https://i.ytimg.com/vi/${videoId}/mqdefault.jpg`,
      `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`
    ];
    return qualities[0];
  };

  const prev = videos[getIndex(index - 1)];
  const current = videos[index];
  const next = videos[getIndex(index + 1)];

  const handleThumbnailError = (e, videoId) => {
    const fallback1 = `https://i.ytimg.com/vi/${videoId}/mqdefault.jpg`;
    const fallback2 = `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
    if (e.target.src.includes('maxresdefault')) {
      e.target.src = fallback1;
    } else if (e.target.src.includes('mqdefault')) {
      e.target.src = fallback2;
    } else {
      e.target.style.backgroundColor = '#e5e7eb';
    }
  };

  return (
    <div className="flex flex-col items-center">
      <div className="flex items-center gap-6">
        <img
          src={getThumbnailUrl(prev.id)}
          alt={`${prev.title} preview`}
          onClick={() => { setIndex(getIndex(index - 1)); setPlaying(false); }}
          onError={(e) => handleThumbnailError(e, prev.id)}
          className="w-72 h-44 rounded-xl opacity-50 scale-90 blur-[1px] cursor-pointer hover:opacity-100 hover:scale-100 transition-all duration-300 object-cover bg-gray-200 shadow-lg"
        />
        <div className="rounded-3xl overflow-hidden shadow-2xl bg-gray-200">
          {!playing ? (
            <div onClick={() => setPlaying(true)} className="relative cursor-pointer group">
              <img
                src={getThumbnailUrl(current.id)}
                alt={current.title}
                onError={(e) => handleThumbnailError(e, current.id)}
                className="w-[650px] h-[380px] object-cover"
              />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center group-hover:bg-black/20 transition">
                <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:bg-white/30 transition-all duration-300 shadow-2xl">
                  <svg 
                    className="w-12 h-12 text-white ml-1 fill-current drop-shadow-lg" 
                    viewBox="0 0 24 24"
                  >
                    <polygon points="5,3 19,12 5,21 5,3" />
                  </svg>
                </div>
              </div>
            </div>
          ) : (
            <iframe
              className="w-[650px] h-[380px]"
              src={`https://www.youtube.com/embed/${current.id}?autoplay=1&loop=1&playlist=${current.id}&modestbranding=1&rel=0`}
              allow="autoplay; encrypted-media"
              allowFullScreen
              title={current.title}
            />
          )}
        </div>
        <img
          src={getThumbnailUrl(next.id)}
          alt={`${next.title} preview`}
          onClick={() => { setIndex(getIndex(index + 1)); setPlaying(false); }}
          onError={(e) => handleThumbnailError(e, next.id)}
          className="w-72 h-44 rounded-xl opacity-50 scale-90 blur-[1px] cursor-pointer hover:opacity-100 hover:scale-100 transition-all duration-300 object-cover bg-gray-200 shadow-lg"
        />
      </div>
      <div className="mt-6 text-center">
        <h4 className="text-2xl font-semibold">{current.title}</h4>
        <p className="text-gray-500">{current.desc}</p>
      </div>
      <div className="flex justify-center mt-4 gap-2">
        {videos.map((_, i) => (
          <div
            key={i}
            onClick={() => { setIndex(i); setPlaying(false); }}
            className={`h-2 w-2 rounded-full cursor-pointer transition ${
              i === index ? "bg-orange-500 w-6" : "bg-gray-300"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

const FeatureBox = ({ title, path, img }) => (
  <Link to={path}>
    <motion.div
      whileHover={{ y: -5 }}
      className="bg-white rounded-xl overflow-hidden shadow flex flex-col h-full"
    >
      <div className="w-full aspect-[16/9] overflow-hidden">
        <img src={img} alt={title} className="w-full h-full object-cover" />
      </div>
      <div className="p-4 text-center font-medium flex-grow flex items-center justify-center">
        {title}
      </div>
    </motion.div>
  </Link>
);

export default HomePage;