import React, { useState, useRef, useEffect } from "react";

const ChatAI = () => {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [speaking, setSpeaking] = useState(null); // index of currently spoken message
  const scrollRef = useRef(null);

  // Auto‑scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSendMessage = async () => {
    if (!input.trim() || loading) return;

    const userMsg = { role: "user", text: input };
    setMessages((prev) => [...prev, userMsg]);

    const currentInput = input;
    setInput("");
    setLoading(true);

    try {
      const response = await fetch("http://localhost:11434/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "gemma:2b",
          prompt: `System: You are NeuroSync, a helpful and concise wellness AI.
- If the user asks for a list, steps, or “tell me in points”, reply in bullet‑style items starting each point with a dash "-".
- Always make sure your answer is at least 15 words long.
- If the user does not ask for points, you may still use short bullets if it improves clarity.
User: ${currentInput}
Assistant:`,
          stream: true,
        }),
      });

      setMessages((prev) => [...prev, { role: "ai", text: "" }]);
      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let fullText = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        const lines = chunk.split("\n"); // not "\\n"

        for (const line of lines) {
          if (!line.trim()) continue;
          try {
            const json = JSON.parse(line);
            if (json.response) {
              fullText += json.response;

              setMessages((prev) => {
                const updated = [...prev];
                updated[updated.length - 1] = { role: "ai", text: fullText };
                return updated;
              });
            }
          } catch (e) {
            console.error("Error parsing JSON chunk", e);
          }
        }
      }
    } catch (error) {
      setMessages((prev) => [...prev, { role: "error", text: "Connection error. Is Ollama running?" }]);
    } finally {
      setLoading(false);
    }
  };

  // Web Speech API speak / stop
  const speak = (index) => {
    if (speaking === index) return;
    if (speaking !== null) {
      window.speechSynthesis.cancel();
    }

    const text = messages[index]?.text || "";
    if (!text) return;

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.onend = () => {
      setSpeaking(null);
    };
    utterance.onerror = () => {
      setSpeaking(null);
    };

    window.speechSynthesis.speak(utterance);
    setSpeaking(index);
  };

  const stopSpeaking = () => {
    if (speaking === null) return;
    window.speechSynthesis.cancel();
    setSpeaking(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center p-4">
      <div className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col border border-gray-100">
        {/* Header */}
        <div className="p-6 bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
          <h2 className="text-xl font-bold">NeuroSync AI</h2>
          <p className="text-xs opacity-80">Powered by Gemma‑2B • Local & Private</p>
        </div>

        {/* Chat Area */}
        <div
          ref={scrollRef}
          className="h-[500px] overflow-y-auto p-6 space-y-4 bg-slate-50"
        >
          {messages.map((m, i) => (
            <div key={i} className="flex">
              <div
                className={`p-4 rounded-2xl max-w-[85%] text-sm transition-all duration-200 ${
                  m.role === "user"
                    ? "bg-indigo-600 text-white rounded-br-none ml-auto"
                    : m.role === "error"
                      ? "bg-red-100 text-red-600"
                      : "bg-white text-gray-800 shadow-sm border border-gray-100 rounded-bl-none"
                }`}
              >
                <div>{m.text || (loading && m.role === "ai" ? "..." : "")}</div>
                {m.role === "ai" && m.text && (
                  <div className="mt-2 flex gap-2">
                    {speaking === i ? (
                      <button
                        onClick={stopSpeaking}
                        className="text-red-600 text-xs hover:underline"
                      >
                        Stop
                      </button>
                    ) : (
                      <button
                        onClick={() => speak(i)}
                        className="text-indigo-600 text-xs hover:underline"
                      >
                        Speak
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Input Area */}
        <div className="p-4 bg-white border-t border-gray-100 flex gap-2">
          <input
            className="flex-1 p-4 bg-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="Type like you're talking to mindcare AI..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
          />
          <button
            disabled={loading}
            onClick={handleSendMessage}
            className="bg-indigo-600 text-white px-6 py-2 rounded-xl font-bold hover:bg-indigo-700 disabled:opacity-50"
          >
            {loading ? "..." : "Send"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatAI;