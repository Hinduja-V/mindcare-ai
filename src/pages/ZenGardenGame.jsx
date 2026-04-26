import React, { useRef, useState, useEffect } from "react";

export default function ZenGardenGame() {
  const canvasRef = useRef(null);
  const particlesRef = useRef([]);
  const animationRef = useRef(null);

  const [drawing, setDrawing] = useState(false);

  // 🌿 initialize sand particles
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    canvas.width = 600;
    canvas.height = 350;

    const particles = [];

    // create base sand particles
    for (let i = 0; i < 400; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: 0,
        vy: 0,
        size: Math.random() * 2 + 1,
      });
    }

    particlesRef.current = particles;

    const animate = () => {
      ctx.fillStyle = "rgba(243, 247, 242, 0.25)"; // soft fade
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p) => {
        // 🌾 gravity effect
        p.vy += 0.02;
        p.y += p.vy;
        p.x += p.vx;

        // boundary reset (loop sand)
        if (p.y > canvas.height) {
          p.y = 0;
          p.vy = 0;
        }

        // draw sand grain
        ctx.fillStyle = "#bfa76f"; // sand color
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => cancelAnimationFrame(animationRef.current);
  }, []);

  // 🌿 rake interaction (push sand)
  const rake = (x, y) => {
    particlesRef.current.forEach((p) => {
      const dx = p.x - x;
      const dy = p.y - y;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < 40) {
        p.vx += dx * 0.02;
        p.vy += dy * 0.02;
      }
    });
  };

  const handleMouseDown = (e) => {
    setDrawing(true);
    rake(e.nativeEvent.offsetX, e.nativeEvent.offsetY);
  };

  const handleMouseMove = (e) => {
    if (!drawing) return;
    rake(e.nativeEvent.offsetX, e.nativeEvent.offsetY);
  };

  const handleMouseUp = () => {
    setDrawing(false);
  };

  // 🌿 RESET
  const reset = () => {
    particlesRef.current.forEach((p) => {
      p.x = Math.random() * 600;
      p.y = Math.random() * 350;
      p.vx = 0;
      p.vy = 0;
    });
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-gradient-to-br from-green-50 via-emerald-50 to-lime-50">

      {/* TITLE */}
      <h1 className="text-3xl font-bold text-green-700 mb-2">
        🌾 Zen Sand Garden
      </h1>

      <p className="text-gray-600 mb-6 text-center">
        Move slowly… watch the sand settle 🧘
      </p>

      {/* CANVAS */}
      <div className="shadow-lg rounded-xl overflow-hidden border bg-[#f3f7f2]">

        <canvas
          ref={canvasRef}
          width={600}
          height={350}
          className="cursor-crosshair"
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
        />
      </div>

      {/* RESET */}
      <button
        onClick={reset}
        className="mt-6 bg-green-600 text-white px-6 py-2 rounded-xl hover:bg-green-700 transition"
      >
        Reset Garden
      </button>

      {/* FOOT NOTE */}
      <p className="text-xs text-gray-500 mt-4">
        Every movement changes the mind 🌿
      </p>

    </div>
  );
}