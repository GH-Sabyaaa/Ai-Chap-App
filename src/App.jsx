import React, { useState, useEffect, useRef } from "react";
import "./App.css";

export default function App() {
  const [messages, setMessages] = useState([
    { id: 1, from: "ai", text: "Hello 👋! I'm your demo AI assistant." }
  ]);
  const [typing, setTyping] = useState(false);
  const [input, setInput] = useState("");
  const scrollRef = useRef();

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, typing]);

  const sendMessage = (text) => {
    if (!text.trim()) return;
    const newMsg = { id: Date.now(), from: "user", text };
    setMessages((m) => [...m, newMsg]);
    setInput("");

    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMessages((m) => [
        ...m,
        { id: Date.now() + 1, from: "ai", text: fakeAIReply(text) }
      ]);
    }, 1500);
  };

  const fakeAIReply = (text) => {
    if (text.toLowerCase().includes("hello")) return "Hi there! How are you?";
    if (text.toLowerCase().includes("project"))
      return "This project shows a chat UI with dark/light mode and typing indicators.";
    return `You said: "${text}" 🙂`;
  };

  return (
    <div className="app">
      <div className="chat-box">
        {/* Header */}
        <div className="chat-header">
          <div className="title">AI Chat Demo</div>
          <ThemeToggle />
        </div>

        {/* Messages */}
        <div ref={scrollRef} className="chat-messages">
          {messages.map((m) => (
            <div
              key={m.id}
              className={`message ${m.from === "ai" ? "ai" : "user"}`}
            >
              {m.text}
            </div>
          ))}
          {typing && <div className="typing">AI is typing...</div>}
        </div>

        {/* Input */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage(input);
          }}
          className="chat-input"
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type a message..."
          />
          <button type="submit">Send</button>
        </form>
      </div>
    </div>
  );
}

function ThemeToggle() {
  const [dark, setDark] = useState(() => localStorage.getItem("theme") === "dark");
  useEffect(() => {
    document.body.classList.toggle("dark", dark);
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  return (
    <button onClick={() => setDark(!dark)} className="theme-toggle">
      {dark ? "☀️ Light" : "🌙 Dark"}
    </button>
  );
}
