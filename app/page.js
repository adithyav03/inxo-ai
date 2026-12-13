"use client";

import { useState } from "react";

function InxoOrb() {
  return (
    <div className="inxo-orb">

      {/* Ambient glow */}
      <div className="orb-ambient orb-ambient-left" />
      <div className="orb-ambient orb-ambient-top" />
      <div className="orb-ambient orb-ambient-bottom" />

      {/* Left silver sphere */}
      <div className="sphere sphere-left">
        <div className="sphere-gloss" />
        <div className="sphere-highlight" />
        <div className="sphere-shadow" />
      </div>

      {/* Upper violet sphere */}
      <div className="sphere sphere-top">
        <div className="sphere-gloss" />
        <div className="sphere-highlight" />
        <div className="sphere-shadow" />
      </div>

      {/* Lower silver sphere */}
      <div className="sphere sphere-bottom">
        <div className="sphere-gloss" />
        <div className="sphere-highlight" />
        <div className="sphere-shadow" />
      </div>

      {/* Light where the spheres overlap */}
      <div className="sphere-intersection" />

    </div>
  );
}

export default function Home() {
  const [message, setMessage] = useState("");

  return (
    <main className="inxo-home">

      <header className="inxo-header">
        <div className="inxo-brand">
          <span className="brand-symbol">I</span>
          INXO <span>AI</span>
        </div>

        <div className="header-status">
          <span className="online-dot" />
          INXO Intelligence
        </div>
      </header>

      <section className="inxo-hero">

        <div className="hero-label">
          <span>✦</span>
          YOUR INTELLIGENCE, REIMAGINED
        </div>

        <InxoOrb />

        <h1>
          Think beyond.
          <span>Imagine INXO.</span>
        </h1>

        <p className="hero-description">
          Your personal AI companion for ideas,
          creativity, knowledge and everything in between.
        </p>

        <div className="hero-input">
          <input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Ask INXO anything..."
          />

          <button
            onClick={() => {
              if (message.trim()) {
                alert("Connect your AI backend to activate INXO.");
              }
            }}
            aria-label="Send message"
          >
            ↑
          </button>
        </div>

        <p className="hero-footer">
          INXO AI · Intelligence without limits
        </p>

      </section>

    </main>
  );
            }
