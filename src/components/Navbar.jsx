import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = ({ user, handleLogin, handleLogout }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const navigate = useNavigate();

  /* ✅ SCROLL FUNCTION */
  const handleAboutClick = () => {
    if (window.location.pathname !== "/") {
      navigate("/#about");
    } else {
      const el = document.getElementById("about");
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
   <nav className="sticky top-0 z-50 w-full p-4 bg-white/90 backdrop-blur-md border-b border-gray-200 text-black">
      <div className="max-w-6xl mx-auto flex justify-between items-center">

        {/* Logo */}
        <div
          className="text-xl font-bold cursor-pointer"
          onClick={() => navigate("/")}
        >
          MindCare AI
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-6">
          <Link to="/" className="hover:text-red-500">Home</Link>
          <Link to="/dashboard" className="hover:text-red-500">Dashboard</Link>
          <Link to="/#explore" className="hover:text-red-500">Explore</Link>

          {/* ✅ FIXED ABOUT */}
          <button onClick={handleAboutClick} className="hover:text-red-500">
  About Us
</button>

          
          <Link to="/chat" className="hover:text-red-500">AI Chat</Link>
          <Link to="/sos" className="text-red-500 font-bold">
            SOS
          </Link>
        </div>

        {/* RIGHT SIDE */}
        <div className="hidden md:flex items-center gap-4 relative">

          {user ? (
            <>
              <img
                src={user.photoURL}
                alt="Profile"
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                className="w-9 h-9 rounded-full cursor-pointer border-2 border-gray-300"
              />

              {isProfileOpen && (
                <div className="absolute right-0 top-12 w-44 bg-white shadow-lg rounded-lg border p-2 space-y-1 z-50">

                  <a href="/profile" className="block px-3 py-2 rounded hover:bg-gray-100">
                    Profile
                  </a>

                  <a href="/settings" className="block px-3 py-2 rounded hover:bg-gray-100">
                    Settings
                  </a>

                  <button
                    className="w-full text-left px-3 py-2 rounded hover:bg-gray-100"
                    onClick={() => alert("Toggle Theme")}
                  >
                    Theme
                  </button>

                  <hr />

                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-3 py-2 text-red-500 hover:bg-gray-100"
                  >
                    Logout
                  </button>
                </div>
              )}
            </>
          ) : (
            <button
              onClick={handleLogin}
              className="bg-blue-500 text-white px-4 py-2 rounded"
            >
              Login
            </button>
          )}

        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button onClick={() => setIsMenuOpen(!isMenuOpen)}>☰</button>
        </div>
      </div>

      {/* MOBILE MENU */}
      {isMenuOpen && (
        <div className="md:hidden p-4 space-y-2">

          <Link to="/" onClick={() => setIsMenuOpen(false)}>Home</Link>
          <Link to="/dashboard" onClick={() => setIsMenuOpen(false)}>Dashboard</Link>
          <Link to="/#explore" onClick={() => setIsMenuOpen(false)}>Explore</Link>

          {/* ✅ FIXED ABOUT (MOBILE) */}
          <button onClick={handleAboutClick} className="block text-left w-full">
            About Us
          </button>

          <Link to="/chat" onClick={() => setIsMenuOpen(false)}>AI Chat</Link>
          <Link to="/sos" className="text-red-500 font-bold" onClick={() => setIsMenuOpen(false)}>
            SOS
          </Link>

          <hr />

          {user ? (
            <>
              <a href="/profile">Profile</a>
              <a href="/settings">Settings</a>
              <button>Theme</button>
              <button onClick={handleLogout} className="text-red-500">
                Logout
              </button>
            </>
          ) : (
            <button onClick={handleLogin}>Login</button>
          )}

        </div>
      )}
    </nav>
  );
};

export default Navbar;