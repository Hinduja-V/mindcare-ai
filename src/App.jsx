import React, { useState, useEffect } from "react";
import { BrowserRouter } from "react-router-dom";

import { auth, googleProvider } from "./firebase/config";
import { onAuthStateChanged, signInWithPopup, signOut } from "firebase/auth";

import Navbar from "./components/Navbar";
import AppRoutes from "./routes/AppRoutes";

function App() {
  const [user, setUser] = useState(null);
  // 🤖 Track Ollama Connection
  const [aiStatus, setAiStatus] = useState("checking");

  // 🔐 Auth listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  // 🤖 AI Status listener (Check every 30 seconds)
  useEffect(() => {
    const checkOllama = async () => {
      try {
        const response = await fetch("http://localhost:11434/api/tags");
        if (response.ok) setAiStatus("online");
        else setAiStatus("offline");
      } catch (error) {
        setAiStatus("offline");
      }
    };
    checkOllama();
    const interval = setInterval(checkOllama, 30000);
    return () => clearInterval(interval);
  }, []);

  // 🔑 Login
  const handleLogin = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      console.log("Login Error:", error);
    }
  };

  // 🚪 Logout
  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.log("Logout Error:", error);
    }
  };

  return (
    <BrowserRouter>
      {/* Pass aiStatus to Navbar so you can show a pulse light there */}
      <Navbar
        user={user}
        aiStatus={aiStatus}
        handleLogin={handleLogin}
        handleLogout={handleLogout}
      />

      {/* Pass aiStatus to Routes */}
      <AppRoutes user={user} aiStatus={aiStatus} />
    </BrowserRouter>
  );
}

export default App;