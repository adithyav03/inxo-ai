
"use client";

import { useState, useRef, useEffect } from "react";

const suggestions = [
  {
    icon: "✧",
    title: "Ask anything",
    text: "Explain something interesting to me.",
  },
  {
    icon: "◈",
    title: "Explore ideas",
    text: "Give me some creative ideas.",
  },
  {
    icon: "⌘",
    title: "Write & create",
    text: "Help me write something creative.",
  },
  {
    icon: "◎",
    title: "Learn something",
    text: "Teach me something new today.",
  },
];

export default function Home() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [chatStarted, setChatStarted] = useState(false);

  const inputRef = useRef(null);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages]);

  function newChat() {
    setMessages([]);
    setMessage("");
    setChatStarted(false);
    setSidebarOpen(false);
    inputRef.current?.focus();
  }

  function sendMessage(text = message) {
    const value = text.trim();

    if (!value) return;

    setChatStarted(true);

    setMessages((previous) => [
      ...previous,
      {
        id: Date.now(),
        role: "user",
        content: value,
      },
    ]);

    setMessage("");
  }

  return (
    <main className="inxo-app">

      {/* Background */}
      <div className="aurora-bg" />
      <div className="stars-layer" />

      {/* Sidebar */}
      <aside className={`sidebar ${sidebarOpen ? "sidebar-open" : ""}`}>

        <div className="brand">
          <div className="brand-symbol">✧</div>
          <span>INXO<span className="brand-light"> AI</span></span>
        </div>

        <button className="new-chat" onClick={newChat}>
          <span>＋</span> New conversation
        </button>

        <div className="sidebar-label">WORKSPACE</div>

        <button className="side-link active">
          <span>◈</span> AI Assistant
        </button>

        <button className="side-link">
          <span>⌕</span> Explore
        </button>

        <button className="side-link">
          <span>▧</span> Library
        </button>

        <div className="sidebar-label history-label">
          RECENT CONVERSATIONS
        </div>

        <div className="empty-history">
          Your conversations will appear here.
        </div>

        <div className="sidebar-bottom">
          <div className="profile-avatar">I</div>
          <div>
            <div className="profile-name">INXO User</div>
            <div className="profile-plan">Personal workspace</div>
          </div>
          <span className="profile-menu">•••</span>
        </div>

      </aside>

      {/* Main area */}
      <section className="main-area">

        <header className="topbar">

          <button
            className="menu-button"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            aria-label="Toggle sidebar"
          >
            ☰
          </button>

          <div className="topbar-brand">
            INXO <span>AI</span>
          </div>

          <div className="system-status">
            <span className="status-dot" />
            SYSTEM READY
          </div>

          <button className="top-new-chat" onClick={newChat}>
            ＋ New chat
          </button>

        </header>

        <div className={`content ${chatStarted ? "chat-mode" : ""}`}>

          {!chatStarted ? (

            <div className="hero">

              {/* Quantum Core */}
              <div className="core-container">

                <div className="core-orbit orbit-one" />
                <div className="core-orbit orbit-two" />
                <div className="core-orbit orbit-three" />
                <div className="core-orbit orbit-four" />

                <div className="core-glow" />

                <div className="quantum-core">
                  <div className="core-shine" />
                </div>

                <div className="core-particle particle-one" />
                <div className="core-particle particle-two" />
                <div className="core-particle particle-three" />

              </div>

              <div className="hero-content">

                <div className="eyebrow">
                  <span /> YOUR INTELLIGENCE COMPANION
                </div>

                <h1>
                  Think beyond.
                  <br />
                  <span>Imagine everything.</span>
                </h1>

                <p className="hero-description">
                  Welcome to INXO AI. A new space for ideas,
                  creativity, knowledge and limitless possibilities.
                </p>

              </div>

              {/* Suggestions */}
              <div className="suggestions">

                {suggestions.map((item) => (
                  <button
                    key={item.title}
                    className="suggestion-card"
                    onClick={() => sendMessage(item.text)}
                  >
                    <span className="suggestion-icon">
                      {item.icon}
                    </span>

                    <span className="suggestion-title">
                      {item.title}
                    </span>

                    <span className="suggestion-arrow">↗</span>

                  </button>
                ))}

              </div>

            </div>

          ) : (

            <div className="conversation">

              <div className="conversation-heading">
                <span className="conversation-label">
                  CONVERSATION
                </span>
              </div>

              {messages.map((item) => (
                <div
                  key={item.id}
                  className={`message-row ${item.role}`}
                >
                  <div className="message-avatar">
                    {item.role === "user" ? "U" : "✧"}
                  </div>

                  <div className="message-content">
                    <div className="message-author">
                      {item.role === "user" ? "You" : "INXO AI"}
                    </div>

                    <p>{item.content}</p>
                  </div>
                </div>
              ))}

              <div className="connection-notice">
                AI engine connection is the next development step.
                Your messages are currently displayed locally.
              </div>

              <div ref={bottomRef} />

            </div>

          )}

          {/* Composer */}
          <div className="composer-area">

            <div className="composer">

              <button
                className="attach-button"
                aria-label="Attach file"
                title="File uploads will be added next"
              >
                ＋
              </button>

              <input
                ref={inputRef}
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" && !event.shiftKey) {
                    event.preventDefault();
                    sendMessage();
                  }
                }}
                placeholder="Ask INXO anything..."
              />

              <button
                className="send-button"
                onClick={() => sendMessage()}
                disabled={!message.trim()}
                aria-label="Send message"
              >
                ↑
              </button>

            </div>

            <div className="composer-footer">
              <span>✧ MADE FOR WHAT'S NEXT</span>
              <span>INXO AI can make mistakes. Verify important information.</span>
            </div>

          </div>

        </div>

        <footer className="footer">
          <span>© INXO AI</span>
          <span>INTELLIGENCE, REIMAGINED.</span>
        </footer>

      </section>

      {sidebarOpen && (
        <button
          className="sidebar-backdrop"
          onClick={() => setSidebarOpen(false)}
          aria-label="Close sidebar"
        />
      )}

    </main>
  );
      }
