import React, { useEffect, useRef, useState } from "react";
import { buildPortfolioReply } from "../data/portfolioContext";

const INITIAL_MESSAGES = [
  {
    id: "welcome",
    sender: "ai",
    text: "Hi there! I'm synchronized with the developer's verified portfolio data. Ask me anything about my projects, skills, or experience!",
  },
];

const SUGGESTED_PROMPTS = [
  "What did you build at FNZ?",
  "Tell me about StoryFy",
  "Amazon internship?",
  "Tech stack?",
];

export function AiTwinMessenger() {
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [input, setInput] = useState("");
  const [isSending, setIsSending] = useState(false);
  const feedRef = useRef(null);

  useEffect(() => {
    if (feedRef.current) {
      feedRef.current.scrollTop = feedRef.current.scrollHeight;
    }
  }, [messages]);

  const sendMessage = async (textToSend) => {
    const trimmed = textToSend.trim();
    if (!trimmed || isSending) return;

    const guestMsg = {
      id: `guest-${Date.now()}`,
      sender: "guest",
      text: trimmed,
    };

    setMessages((prev) => [...prev, guestMsg]);
    setInput("");
    setIsSending(true);

    let replyText = "";
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: trimmed }),
      });
      if (res.ok) {
        const data = await res.json();
        replyText = data.reply || buildPortfolioReply(trimmed);
      } else {
        replyText = buildPortfolioReply(trimmed);
      }
    } catch {
      replyText = buildPortfolioReply(trimmed);
    }

    setMessages((prev) => [
      ...prev,
      {
        id: `ai-${Date.now()}`,
        sender: "ai",
        text: replyText,
      },
    ]);
    setIsSending(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(input);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  };

  return (
    <div className="xp-msn-layout">
      {/* Left Sidebar */}
      <aside className="xp-msn-sidebar">
        <div className="xp-msn-avatar-card">
          <img src="./avatar.png" alt="Rithyam Pathak AI Twin" width="120" height="120" />
          <span className="xp-online-badge">
            <span className="xp-online-dot" aria-hidden="true" />
            ONLINE
          </span>
        </div>

        <div className="xp-msn-status">
          <strong>Virtual Twin</strong>
          <span>Status: ONLINE</span>
        </div>

        <div className="xp-security-badge">
          &#128274; Secure Sync: Developer Knowledge Base Active (Portfolio Context)
        </div>
      </aside>

      {/* Right Chat Panel */}
      <div className="xp-msn-chat">
        <div className="xp-msn-feed" ref={feedRef} aria-live="polite">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`xp-bubble ${msg.sender === "ai" ? "xp-bubble-ai" : "xp-bubble-guest"}`}
            >
              <div className="xp-bubble-sender">
                {msg.sender === "ai" ? "🤖 AI" : "👤 Guest"}
              </div>
              <div className="xp-bubble-text">{msg.text}</div>
            </div>
          ))}
        </div>

        <div className="xp-msn-chips">
          {SUGGESTED_PROMPTS.map((prompt) => (
            <button
              key={prompt}
              type="button"
              className="xp-chip-btn"
              onClick={() => sendMessage(prompt)}
            >
              {prompt}
            </button>
          ))}
        </div>

        <form className="xp-msn-composer" onSubmit={handleSubmit}>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask my AI anything about my work..."
            rows={2}
            aria-label="Ask AI Digital Twin"
          />
          <button type="submit" className="xp-btn xp-btn-primary xp-msn-send" disabled={isSending}>
            {isSending ? "..." : "Send"}
          </button>
        </form>
      </div>
    </div>
  );
}
