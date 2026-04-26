import React, { useRef, useState } from "react";

export default function Whiteboard() {
  const canvasRef = useRef(null);

  const [drawing, setDrawing] = useState(false);
  const [color, setColor] = useState("#000000");
  const [text, setText] = useState("");

  const [selectedAnim, setSelectedAnim] = useState("fire");
  const [showPreview, setShowPreview] = useState(false);
  const [previewImage, setPreviewImage] = useState("");

  // 🎨 DRAW
  const startDraw = (e) => {
    const ctx = canvasRef.current.getContext("2d");
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(e.nativeEvent.offsetX, e.nativeEvent.offsetY);
    setDrawing(true);
  };

  const draw = (e) => {
    if (!drawing) return;
    const ctx = canvasRef.current.getContext("2d");
    ctx.lineTo(e.nativeEvent.offsetX, e.nativeEvent.offsetY);
    ctx.stroke();
  };

  const stopDraw = () => setDrawing(false);

  // ❌ DISCARD
  const handleDiscard = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const image = canvas.toDataURL();
    setPreviewImage(image);
    setShowPreview(true);

    // clear
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setText("");

    setTimeout(() => {
      setShowPreview(false);
      setPreviewImage("");
    }, 2000);
  };

  return (
    // ✅ ONLY CHANGE HERE ↓↓↓
    <div className="min-h-screen bg-blue-50 p-6">

      <div className="max-w-6xl mx-auto flex gap-3 items-start">

        {/* ================= LEFT ================= */}
        <div className="w-[70%] flex flex-col items-center">

          <h2 className="text-2xl font-bold mb-4">🎨 Express & Release</h2>

          {/* COLORS */}
          <div className="mb-3 flex gap-3">
            {["#000000", "#ff0000", "#00aa00", "#0000ff", "#ff9900"].map((c) => (
              <button
                key={c}
                onClick={() => setColor(c)}
                style={{ background: c }}
                className="w-6 h-6 rounded-full border"
              />
            ))}
          </div>

          {/* CANVAS */}
          <canvas
            ref={canvasRef}
            width={500}
            height={300}
            className="border bg-white rounded shadow"
            onMouseDown={startDraw}
            onMouseMove={draw}
            onMouseUp={stopDraw}
            onMouseLeave={stopDraw}
          />

          {/* TEXT */}
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Write your thoughts..."
            className="mt-4 w-[500px] p-3 border rounded"
          />

          {/* BUTTON */}
          <button
            onClick={handleDiscard}
            className="mt-4 bg-red-500 text-white px-5 py-2 rounded-lg hover:bg-red-600 transition"
          >
            Discard with {selectedAnim}
          </button>
        </div>

        {/* ================= RIGHT ================= */}
        <div className="w-[30%] flex flex-col gap-4 bg-white p-4 rounded-xl shadow-md h-fit sticky top-20">

          <h3 className="text-lg font-semibold text-center mb-2">
            Choose Release Method
          </h3>

          {/* FIRE */}
          <div
            onClick={() => setSelectedAnim("fire")}
            className={`p-4 rounded-xl cursor-pointer border text-center transition hover:scale-105
            ${selectedAnim === "fire" ? "bg-red-100 border-red-400" : "bg-white"}`}
          >
            🔥 Burn it
          </div>

          {/* TRASH */}
          <div
            onClick={() => setSelectedAnim("trash")}
            className={`p-4 rounded-xl cursor-pointer border text-center transition hover:scale-105
            ${selectedAnim === "trash" ? "bg-gray-200 border-gray-500" : "bg-white"}`}
          >
            🗑️ Throw it
          </div>

          {/* ANIMAL */}
          <div
            onClick={() => setSelectedAnim("animal")}
            className={`p-4 rounded-xl cursor-pointer border text-center transition hover:scale-105
            ${selectedAnim === "animal" ? "bg-yellow-100 border-yellow-400" : "bg-white"}`}
          >
            🐶 Animal eats it
          </div>

        </div>
      </div>

      {/* ================= PREVIEW ================= */}
      {showPreview && (
        <div className="fixed inset-0 flex justify-center items-center bg-black/50">

          <div className="relative w-[500px] h-[300px] bg-white rounded overflow-hidden">

            <img
              src={previewImage}
              alt="preview"
              className={`
              absolute w-full h-full

              ${selectedAnim === "fire" && "animate-[burnPro_2s_ease-in-out]"}
              ${selectedAnim === "trash" && "animate-[trashPro_2s_ease-in-out]"}
              ${selectedAnim === "animal" && "animate-[eatPro_2s_ease-in-out]"}
              `}
            />

            {selectedAnim === "fire" && (
              <div className="absolute inset-0 flex justify-center items-center text-6xl animate-pulse">
                🔥🔥🔥
              </div>
            )}

            {selectedAnim === "animal" && (
              <div className="absolute bottom-2 right-2 text-5xl animate-bounce">
                🐶
              </div>
            )}

          </div>
        </div>
      )}

      {/* ================= ANIMATIONS ================= */}
      <style>
        {`
        @keyframes burnPro {
          0% { opacity: 1; transform: scale(1); }
          100% { opacity: 0; transform: scale(0.5); }
        }

        @keyframes trashPro {
          0% { transform: translateY(0); opacity: 1; }
          100% { transform: translateY(400px); opacity: 0; }
        }

        @keyframes eatPro {
          0% { transform: scale(1); opacity: 1; }
          100% { transform: scale(0); opacity: 0; }
        }
        `}
      </style>

    </div>
  );
}