
"use client";

import { useState } from "react";

export default function Home() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  function sendMessage() {
    if (!message.trim()) return;
    setMessages([...messages, message.trim()]);
    setMessage("");
  }

  return (
    <main className="main">
      <aside className="sidebar">
        <h2>✦ INXO AI</h2>
        <button onClick={() => setMessages([])}>
          + New Chat
        </button>
        <p>Your AI workspace</p>
        <div className="side-bottom">INXO AI v1.0</div>
      </aside>

      <section className="workspace">
        <header>
          <span>INXO AI</span>
          <span className="status">● Online UI</span>
        </header>

        <div className="chat">
          <div className="orb">✦</div>
          <h1>Welcome to INXO AI</h1>
          <p>Your intelligence. One destination.</p>

          <div className="suggestions">
            <div>✧ Ask anything</div>
            <div>✧ Explore ideas</div>
            <div>✧ Learn something new</div>
          </div>

          <div className="messages">
            {messages.map((item, index) => (
              <div className="user-message" key={index}>
                {item}
              </div>
            ))}
          </div>
        </div>

        <div className="input-area">
          <input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") sendMessage();
            }}
            placeholder="Ask INXO anything..."
          />
          <button onClick={sendMessage}>↑</button>
        </div>

        <footer>
          AI responses will be connected soon.
        </footer>
      </section>
    </main>
  );
              }
