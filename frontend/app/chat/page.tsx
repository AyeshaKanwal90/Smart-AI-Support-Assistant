"use client";
import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import ChatMessage from "@/components/ChatMessage";

const API = "http://127.0.0.1:8000";

type Message = {
  id: string;
  role: "user" | "ai";
  content: string;
  sources?: number;
};

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "ai",
      content:
        "Hello! 👋 Ask me anything about the content you uploaded!",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  // Auto-scroll
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const sendMessage = async () => {
    const question = input.trim();
    if (!question || loading) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      content: question,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);
    setError("");

    try {
      const res = await fetch(`${API}/ask`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question }),
      });
      const data = await res.json();

      if (!res.ok) throw new Error(data.detail || "Failed to get answer");

      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: "ai",
        content: data.answer,
        sources: data.sources_used,
      };
      setMessages((prev) => [...prev, aiMsg]);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Connection error";
      setError(msg);
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 2).toString(),
          role: "ai",
          content: `⚠️ Error: ${msg}. Make sure the backend server is running on port 8000.`,
        },
      ]);
    } finally {
      setLoading(false);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const clearChat = () => {
    setMessages([
      {
        id: "welcome-reset",
        role: "ai",
        content: "Chat cleared. Ask me anything about your knowledge base!",
      },
    ]);
    setError("");
  };

  return (
    <div
      style={{
        height: "calc(100vh - 69px)",
        display: "flex",
        flexDirection: "column",
        maxWidth: "860px",
        margin: "0 auto",
        padding: "0 20px 20px",
      }}
    >
      {/* ── Page header ── */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "20px 0 16px",
          flexShrink: 0,
        }}
      >
        <div>
        <h1>
          Ask Your{" "}
          <span className="gradient-text">Knowledge Base</span>
        </h1>
        </div>
        <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
          <Link href="/" className="btn-ghost" style={{ textDecoration: "none", fontSize: "0.82rem" }}>
            ← Update Knowledge
          </Link>
          <button className="btn-ghost" onClick={clearChat} style={{ fontSize: "0.82rem" }}>
            🗑 Clear
          </button>
        </div>
      </div>

      {/* ── Messages ── */}
      <div
        style={{
          flex: 1,
          overflowY: "auto",
          display: "flex",
          flexDirection: "column",
          gap: "16px",
          padding: "16px",
          background: "rgba(22,24,31,0.55)",
          backdropFilter: "blur(12px)",
          border: "1px solid var(--border)",
          borderRadius: "var(--radius-lg)",
        }}
      >
        {messages.map((msg) => (
          <ChatMessage key={msg.id} message={msg} />
        ))}

        {/* Typing indicator */}
        {loading && (
          <div style={{ display: "flex", alignItems: "center", gap: "8px", alignSelf: "flex-start" }}>
            <div
              style={{
                width: "34px",
                height: "34px",
                borderRadius: "50%",
                background: "var(--gradient-1)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "16px",
                flexShrink: 0,
              }}
            >
            
            </div>
            <div
              className="chat-bubble-ai"
              style={{ display: "flex", gap: "5px", alignItems: "center", padding: "14px 18px" }}
            >
              <span className="typing-dot" />
              <span className="typing-dot" />
              <span className="typing-dot" />
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* ── Input bar ── */}
      <div
        style={{
          marginTop: "14px",
          display: "flex",
          gap: "12px",
          alignItems: "flex-end",
          flexShrink: 0,
        }}
      >
        <textarea
          id="chat-input"
          ref={inputRef}
          className="input-base"
          rows={2}
          placeholder="Ask a question about your content."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={loading}
          style={{ resize: "none", flex: 1, minHeight: "52px", maxHeight: "140px" }}
        />
        <button
          id="send-btn"
          className="btn-primary"
          onClick={sendMessage}
          disabled={loading || !input.trim()}
          style={{ height: "52px", padding: "0 22px", flexShrink: 0 }}
        >
          {loading ? "…" : "Send ➤"}
        </button>
      </div>

    </div>
  );
}
