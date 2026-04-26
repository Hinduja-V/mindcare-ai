import React, { useState } from 'react';
import { motion } from 'framer-motion';import { auth, googleProvider } from "../../firebase/config";
import { 
  signInWithPopup, 
  sendPasswordResetEmail, 
  signInWithEmailAndPassword 
} from 'firebase/auth';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  // 🔹 Google Login
  const handleGoogleLogin = async () => {
    try {
      setLoading(true);
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  // 🔹 Email + Password Login
  const handleEmailLogin = async () => {
    if (!email || !password) {
      alert("Please enter email and password.");
      return;
    }

    try {
      setLoading(true);
      await signInWithEmailAndPassword(auth, email, password);
    } catch (error) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  // 🔹 Forgot Password
  const handleForgotPassword = async () => {
    if (!email) {
      alert("Enter your email first.");
      return;
    }

    try {
      setLoading(true);
      await sendPasswordResetEmail(auth, email);
      alert("Password reset email sent! 📩");
    } catch (error) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-screen w-full flex items-center justify-center bg-slate-50 relative overflow-hidden">

      {/* 🔹 Background Blur */}
      <div className="absolute inset-0 z-0 blur-[25px] opacity-30 scale-105 pointer-events-none">
        <div className="max-w-7xl mx-auto pt-32 px-6">
          <h1 className="text-8xl font-black text-slate-900">
            MindCare <span className="text-blue-600">AI.</span>
          </h1>
        </div>
      </div>

      {/* 🔹 Login Card */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 bg-white w-[420px] p-10 rounded-[40px] shadow-2xl border border-slate-100 text-center"
      >
        <div className="text-4xl mb-4">🧠</div>
        <h2 className="text-3xl font-black text-slate-900">Welcome Back</h2>
        <p className="text-slate-500 mt-2 mb-8">Continue your wellness journey</p>

        {/* 🔹 Google Login */}
        <button
          onClick={handleGoogleLogin}
          disabled={loading}
          className="w-full flex items-center justify-center gap-3 border-2 border-slate-100 py-3.5 rounded-full hover:bg-slate-50 transition-all text-sm mb-4"
        >
          <img 
            src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" 
            alt="G" 
            className="w-5"
          />
          Continue with Google
        </button>

        {/* Divider */}
        <div className="flex items-center gap-4 mb-6">
          <div className="h-[1px] bg-slate-200 flex-grow"></div>
          <span className="text-xs text-slate-400 font-bold">OR</span>
          <div className="h-[1px] bg-slate-200 flex-grow"></div>
        </div>

        {/* 🔹 Form */}
        <div className="space-y-3">

          {/* Email */}
          <input
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-5 py-3.5 rounded-xl bg-slate-100 focus:ring-2 focus:ring-blue-500 outline-none"
          />

          {/* Password */}
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-5 py-3.5 rounded-xl bg-slate-100 focus:ring-2 focus:ring-blue-500 outline-none"
          />

          {/* Forgot Password */}
          <div className="text-right">
            <button
              onClick={handleForgotPassword}
              className="text-xs text-blue-600 font-bold hover:underline"
            >
              Forgot password?
            </button>
          </div>

          {/* Login Button */}
          <button
            onClick={handleEmailLogin}
            disabled={loading}
            className="w-full bg-blue-600 text-white py-4 rounded-full font-bold hover:bg-blue-700 transition-all shadow-lg"
          >
            {loading ? "Please wait..." : "Log In"}
          </button>
        </div>

        {/* Footer */}
        <p className="mt-6 text-xs text-slate-400">
          Don’t have an account?{" "}
          <span className="text-blue-600 font-bold cursor-pointer hover:underline">
            Sign up
          </span>
        </p>
      </motion.div>
    </div>
  );
};

export default LoginPage;