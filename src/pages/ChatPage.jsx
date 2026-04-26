import React, { useState, useRef, useEffect } from "react";

const ChatAI = () => {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef(null);

  // Auto-scroll to bottom as text "grows"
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
          User: ${currentInput}
          Assistant:`,
          stream: true, // ⚡ ENABLE STREAMING
        }),
      });

      // 1. Add an empty AI message bubble to the UI
      setMessages((prev) => [...prev, { role: "ai", text: "" }]);

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let fullText = "";

      // 2. Read the stream chunks
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        
        // Ollama sends multiple JSON objects in one chunk
        const lines = chunk.split("\n");
        for (const line of lines) {
          if (!line.trim()) continue;
          try {
            const json = JSON.parse(line);
            if (json.response) {
              fullText += json.response;

              // 3. Update only the LAST message in the list
              setMessages((prev) => {
                const updated = [...prev];
                updated[updated.length - 1] = { 
                  role: "ai", 
                  text: fullText 
                };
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

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center p-4">
      <div className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col border border-gray-100">
        
        {/* Header */}
        <div className="p-6 bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
          <h2 className="text-xl font-bold">NeuroSync AI</h2>
          <p className="text-xs opacity-80">Powered by Gemma-2B • Local & Private</p>
        </div>

        {/* Chat Area */}
        <div 
          ref={scrollRef}
          className="h-[500px] overflow-y-auto p-6 space-y-4 bg-slate-50"
        >
          {messages.map((m, i) => (
            <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`p-4 rounded-2xl max-w-[85%] text-sm transition-all duration-200 ${
                m.role === 'user' 
                ? 'bg-indigo-600 text-white rounded-br-none' 
                : m.role === 'error'
                  ? 'bg-red-100 text-red-600'
                  : 'bg-white text-gray-800 shadow-sm border border-gray-100 rounded-bl-none'
              }`}>
                {m.text || (loading && m.role === 'ai' ? "..." : "")}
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
