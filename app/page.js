
"use client";

import { useState } from "react";

const suggestions = [
  "Explain something interesting",
  "Help me solve a problem",
  "Write something creative",
];

export default function Home() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [thinking, setThinking] = useState(false);

  function sendMessage(text = message) {
    if (!text.trim() || thinking) return;

    setMessages((old) => [...old, { role: "user", text: text.trim() }]);
    setMessage("");
    setThinking(true);

    // Temporary interface response.
    // Connect an AI backend to generate real answers.
    setTimeout(() => {
      setMessages((old) => [
        ...old,
        {
          role: "ai",
          text: "Your INXO AI interface is ready. Connect the AI engine to start generating intelligent responses.",
        },
      ]);
      setThinking(false);
    }, 1200);
  }

  return (
    <main className="app">
      <header className="topbar">
        <div className="brand">
          <div className="brand-orb"><span /></div>
          <span>INXO<span className="brand-ai"> AI</span></span>
        </div>

        <div className="top-actions">
          <button aria-label="New chat" onClick={() => setMessages([])}>
            +
          </button>
          <button aria-label="Menu">•••</button>
        </div>
      </header>

      <section className="workspace">
        <div className="intro">
          <div className="status">
            <span className="status-dot" />
            YOUR AI SPACE
          </div>

          <h1>
            Think clearly.
            <br />
            <span>Create endlessly.</span>
          </h1>

          <p>
            A quieter space for powerful ideas.
            <br />
            Meet your intelligent assistant.
          </p>
        </div>

        <section className="chat-window">
          <div className="chat-header">
            <div className="agent-info">
              <div className="avatar"><span /></div>
              <div>
                <h3>INXO AI</h3>
                <p><span className="online-dot" /> Always ready to help</p>
              </div>
            </div>
            <button className="more-button">···</button>
          </div>

          <div className="chat-body">
            {messages.length === 0 ? (
              <div className="welcome">
                <div className="welcome-orb">
                  <div className="orb-core" />
                </div>
                <h2>How can I help?</h2>
                <p>Start a conversation with INXO.</p>

                <div className="suggestions">
                  {suggestions.map((item) => (
                    <button
                      key={item}
                      onClick={() => sendMessage(item)}
                    >
                      {item}
                      <span>↗</span>
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="messages">
                {messages.map((item, index) => (
                  <div className={`message-row ${item.role}`} key={index}>
                    {item.role === "ai" && (
                      <div className="mini-orb"><span /></div>
                    )}
                    <div className="message-bubble">{item.text}</div>
                  </div>
                ))}

                {thinking && (
                  <div className="message-row ai">
                    <div className="mini-orb"><span /></div>
                    <div className="thinking">
                      <span />
                      <span />
                      <span />
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          <form
            className="composer"
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
          >
            <input
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Ask INXO anything..."
              aria-label="Message INXO AI"
            />
            <button type="button" className="mic-button" aria-label="Voice input">
              ◖
            </button>
            <button className="send-button" type="submit" aria-label="Send">
              ↑
            </button>
          </form>
        </section>

        <footer className="footer">
          <span>INXO AI</span>
          <span>INTELLIGENCE, REIMAGINED</span>
          <span>© 2026</span>
        </footer>
      </section>
    </main>
  );
              }
              
