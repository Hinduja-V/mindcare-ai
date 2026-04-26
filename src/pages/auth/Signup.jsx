import React from "react";
import { useNavigate } from "react-router-dom";

function Signup() {
  const navigate = useNavigate();

  const handleSignup = () => {
    alert("Signup Successful 🎉");
    navigate("/login");
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <h2 className="text-2xl mb-4">Signup</h2>

      <button
        onClick={handleSignup}
        className="bg-green-500 text-white px-6 py-2 rounded"
      >
        Signup
      </button>
    </div>
  );
}

export default Signup; // 🔥 MUST BE THIS