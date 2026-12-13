
"use client";

import { useState } from "react";

const suggestions = [
  {
    icon: "✧",
    title: "Ask anything",
    description: "Get answers to your questions.",
    prompt: "Explain something interesting to me."
  },
  {
    icon: "◈",
    title: "Explore ideas",
    description: "Discover something extraordinary.",
    prompt: "Give me some creative ideas."
  },
  {
    icon: "⌘",
    title: "Write & create",
    description: "Create, write and imagine.",
    prompt: "Help me write something creative."
  },
  {
    icon: "⌬",
    title: "Learn something",
    description: "Understand complex topics.",
    prompt: "Teach me something new."
  }
];

export default function Home() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  function newChat() {
    setMessages([]);
    setInput("");
    setSidebarOpen(false);
  }

  function sendMessage(e) {
    e.preventDefault();

    const value = input.trim();

    if (!value || loading) return;

    setMessages((previous) => [
      ...previous,
      { role: "user", text: value }
    ]);

    setInput("");
    setLoading(true);

    // Demo response until an AI API is connected.
    setTimeout(() => {
      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          text: "Welcome to INXO AI. Connect an AI API to activate intelligent responses."
        }
      ]);

      setLoading(false);
    }, 1000);
  }

  return (
    <main className="inxo-app">

      {/* BACKGROUND */}

      <div className="background-glow" />
      <div className="background-dots" />

      {/* SIDEBAR */}

      <aside className={`sidebar ${sidebarOpen ? "sidebar-visible" : ""}`}>

        <div className="brand">
          <div className="brand-icon">I</div>
          <span>INXO <span className="brand-ai">AI</span></span>
        </div>

        <button className="new-chat-button" onClick={newChat}>
          <span>＋</span>
          New chat
        </button>

        <div className="sidebar-heading">WORKSPACE</div>

        <button className="sidebar-link selected">
          <span>◈</span>
          AI Assistant
        </button>

        <button className="sidebar-link" onClick={newChat}>
          <span>◷</span>
          Recent chats
        </button>

        <button className="sidebar-link">
          <span>✧</span>
          Explore
        </button>

        <div className="sidebar-footer">
          <div className="profile-icon">I</div>
          <div>
            <strong>INXO AI</strong>
            <small>Your AI workspace</small>
          </div>
        </div>

      </aside>

      {sidebarOpen && (
        <button
          className="sidebar-backdrop"
          onClick={() => setSidebarOpen(false)}
          aria-label="Close sidebar"
        />
      )}

      {/* MAIN AREA */}

      <section className="main-panel">

        <header className="topbar">

          <button
            className="mobile-menu"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            ☰
          </button>

          <div className="topbar-brand">
            <span className="status-dot" />
            INXO Intelligence
          </div>

          <div className="topbar-right">
            <span className="model-label">INXO 1.0</span>

            <button className="topbar-button" onClick={newChat}>
              ＋ <span>New chat</span>
            </button>
          </div>

        </header>

        {/* CHAT CONTENT */}

        <div className="chat-content">

          {messages.length === 0 ? (

            <div className="welcome-screen">

              <div className="welcome-label">
                <span>✦</span>
                YOUR INTELLIGENCE. REIMAGINED.
              </div>

              {/* THREE GLASS ORBS */}

              <div className="orb-stage">

                <div className="orb-halo halo-one" />
                <div className="orb-halo halo-two" />
                <div className="orb-halo halo-three" />

                <div className="glass-orb orb-left">
                  <div className="orb-shine" />
                  <div className="orb-reflection" />
                </div>

                <div className="glass-orb orb-top">
                  <div className="orb-shine" />
                  <div className="orb-reflection" />
                </div>

                <div className="glass-orb orb-bottom">
                  <div className="orb-shine" />
                  <div className="orb-reflection" />
                </div>

                <div className="orb-intersection" />

              </div>

              <div className="welcome-title">
                <h1>
                  Think beyond.
                  <br />
                  <span>Imagine INXO.</span>
                </h1>

                <p>
                  Your personal AI companion for ideas,
                  creativity, knowledge and everything in between.
                </p>
              </div>

              {/* SUGGESTIONS */}

              <div className="suggestion-grid">

                {suggestions.map((item) => (
                  <button
                    key={item.title}
                    className="suggestion-card"
                    onClick={() => setInput(item.prompt)}
                  >
                    <span className="suggestion-icon">
                      {item.icon}
                    </span>

                    <span className="suggestion-text">
                      <strong>{item.title}</strong>
                      <small>{item.description}</small>
                    </span>

                    <span className="suggestion-arrow">↗</span>
                  </button>
                ))}

              </div>

            </div>

          ) : (

            <div className="messages-container">

              {messages.map((message, index) => (
                <div
                  key={index}
                  className={`message-row ${message.role}`}
                >

                  {message.role === "assistant" && (
                    <div className="message-avatar">I</div>
                  )}

                  <div className="message-bubble">
                    <strong>
                      {message.role === "user" ? "You" : "INXO AI"}
                    </strong>
                    <p>{message.text}</p>
                  </div>

                </div>
              ))}

              {loading && (
                <div className="thinking">
                  <div className="thinking-orb" />
                  <span>Thinking...</span>
                </div>
              )}

            </div>

          )}

        </div>

        {/* MESSAGE INPUT */}

        <footer className="composer-area">

          <form className="composer" onSubmit={sendMessage}>

            <button
              type="button"
              className="attach-button"
              aria-label="More options"
            >
              +
            </button>

            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask INXO anything..."
              aria-label="Ask INXO anything"
            />

            <button
              type="submit"
              className="send-button"
              disabled={!input.trim() || loading}
              aria-label="Send message"
            >
              ↑
            </button>

          </form>

          <p className="disclaimer">
            INXO AI can make mistakes. Verify important information.
          </p>

        </footer>

      </section>

    </main>
  );
            }
                
