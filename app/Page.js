
"use client";

import { useState } from "react";

const suggestions = [
  { icon: "✧", title: "Ask anything", text: "Explain something interesting to me." },
  { icon: "◈", title: "Explore ideas", text: "Give me some creative ideas." },
  { icon: "⌘", title: "Write & create", text: "Help me write something creative." },
  { icon: "◎", title: "Learn something", text: "Teach me something new today." },
];

export default function Home() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [sidebar, setSidebar] = useState(false);

  function sendMessage(e) {
    e.preventDefault();

    const text = message.trim();
    if (!text) return;

    setMessages((previous) => [
      ...previous,
      {
        id: Date.now(),
        text,
      },
    ]);

    setMessage("");
  }

  function newChat() {
    setMessages([]);
    setMessage("");
    setSidebar(false);
  }

  return (
    <main className="inxo-app">

      {/* ANIMATED AURORA BACKGROUND */}
      <div className="aurora-bg">
        <div className="aurora aurora-one" />
        <div className="aurora aurora-two" />
        <div className="aurora aurora-three" />
      </div>

      {/* FLOATING PARTICLES */}
      <div className="particle-field" aria-hidden="true">
        {Array.from({ length: 18 }, (_, i) => (
          <span
            className="particle"
            key={i}
            style={{
              "--i": i,
              left: `${(i * 37 + 8) % 100}%`,
              animationDelay: `${(i % 7) * -1.8}s`,
              animationDuration: `${12 + (i % 6) * 3}s`,
            }}
          />
        ))}
      </div>

      {/* SIDEBAR */}
      <aside className={`inxo-sidebar ${sidebar ? "sidebar-open" : ""}`}>

        <div className="brand">
          <div className="brand-symbol">✦</div>
          <span>
            INXO<span className="brand-ai"> AI</span>
          </span>
        </div>

        <button className="new-chat-btn" onClick={newChat}>
          <span>＋</span> New conversation
        </button>

        <div className="sidebar-label">WORKSPACE</div>

        <div className="sidebar-item active">
          <span>◈</span> AI Assistant
        </div>

        <div className="sidebar-item">
          <span>⌘</span> Explore
        </div>

        <div className="sidebar-item">
          <span>◇</span> Discover
        </div>

        <div className="sidebar-bottom">
          <div className="profile">
            <div className="profile-avatar">I</div>

            <div>
              <strong>INXO AI</strong>
              <small>Personal workspace</small>
            </div>

            <span className="profile-dots">•••</span>
          </div>

          <div className="version">
            INXO AI · VERSION 1.0
          </div>
        </div>
      </aside>

      {/* MOBILE SIDEBAR OVERLAY */}
      {sidebar && (
        <button
          className="sidebar-overlay"
          onClick={() => setSidebar(false)}
          aria-label="Close navigation"
        />
      )}

      {/* MAIN WORKSPACE */}
      <section className="inxo-workspace">

        {/* TOP NAVIGATION */}
        <header className="topbar">

          <button
            className="mobile-menu"
            onClick={() => setSidebar(!sidebar)}
            aria-label="Toggle navigation"
          >
            ☰
          </button>

          <div className="topbar-brand">
            <span className="topbar-dot" />
            INXO <span>INTELLIGENCE</span>
          </div>

          <div className="topbar-right">
            <span className="online-indicator" />
            <span>Systems ready</span>

            <button
              className="top-new-chat"
              onClick={newChat}
            >
              + New chat
            </button>
          </div>

        </header>

        {/* CHAT AREA */}
        <div className="chat-scroll">

          {messages.length === 0 ? (

            /* WELCOME SCREEN */
            <div className="welcome-screen">

              {/* ANIMATED INTELLIGENCE ORB */}
              <div className="orb-wrapper">

                <div className="orb-ring ring-one" />
                <div className="orb-ring ring-two" />
                <div className="orb-ring ring-three" />

                <div className="orb-core">
                  <div className="orb-highlight" />
                  <span>✦</span>
                </div>

                <div className="orb-glow" />

              </div>

              <div className="welcome-tag">
                <span />
                YOUR INTELLIGENCE COMPANION
              </div>

              <h1>
                Think beyond.
                <br />
                <span className="gradient-text">
                  Imagine everything.
                </span>
              </h1>

              <p className="welcome-description">
                Welcome to INXO AI. A new space for ideas,
                creativity, knowledge and limitless possibilities.
              </p>

              {/* SUGGESTION CARDS */}
              <div className="suggestion-grid">

                {suggestions.map((item) => (
                  <button
                    className="suggestion-card"
                    key={item.title}
                    onClick={() => setMessage(item.text)}
                  >
                    <span className="suggestion-icon">
                      {item.icon}
                    </span>

                    <span className="suggestion-title">
                      {item.title}
                    </span>

                    <span className="suggestion-arrow">
                      ↗
                    </span>
                  </button>
                ))}

              </div>

              <div className="welcome-footer">
                <span>✧</span> MADE FOR WHAT'S NEXT
              </div>

            </div>

          ) : (

            /* CONVERSATION SCREEN */
            <div className="conversation">

              <div className="conversation-heading">
                <span className="conversation-mark">✦</span>

                <div>
                  <h2>Your conversation</h2>
                  <p>INXO AI workspace</p>
                </div>
              </div>

              {messages.map((item) => (
                <div className="message-row" key={item.id}>

                  <div className="message-avatar">I</div>

                  <div className="message-content">
                    <span className="message-author">
                      YOU
                    </span>

                    <div className="user-message">
                      {item.text}
                    </div>
                  </div>

                </div>
              ))}

              <div className="demo-notice">
                INXO AI interface preview · AI responses are not connected yet.
              </div>

            </div>

          )}

        </div>

        {/* MESSAGE COMPOSER */}
        <div className="composer-area">

          <form className="composer" onSubmit={sendMessage}>

            <span className="composer-sparkle">
              ✧
            </span>

            <input
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Ask INXO anything..."
              aria-label="Message INXO AI"
            />

            <button
              className="send-button"
              type="submit"
              disabled={!message.trim()}
              aria-label="Send message"
            >
              ↑
            </button>

          </form>

          <div className="composer-caption">
            <span>✧</span>
            INXO AI can make mistakes. Verify important information.
          </div>

        </div>

        {/* FOOTER */}
        <footer className="inxo-footer">
          <span>INXO AI</span>
          <span>INTELLIGENCE, REIMAGINED.</span>
        </footer>

      </section>
    </main>
  );
          }
            
