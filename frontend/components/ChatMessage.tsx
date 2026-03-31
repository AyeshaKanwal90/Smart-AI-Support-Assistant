"use client";

type Message = {
  id: string;
  role: "user" | "ai";
  content: string;
  sources?: number;
};

export default function ChatMessage({ message }: { message: Message }) {
  const isUser = message.role === "user";

  // Simple markdown-lite: bold **text**
  const renderContent = (text: string) => {
    const parts = text.split(/(\*\*[^*]+\*\*)/g);
    return parts.map((part, i) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return <strong key={i}>{part.slice(2, -2)}</strong>;
      }
      return <span key={i}>{part}</span>;
    });
  };

  if (isUser) {
    return (
      <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px", alignItems: "flex-end" }}>
        <div className="chat-bubble-user">{message.content}</div>
        <div
          style={{
            width: "34px",
            height: "34px",
            borderRadius: "50%",
            background: "rgba(139,92,246,0.25)",
            border: "1px solid rgba(139,92,246,0.4)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "16px",
            flexShrink: 0,
          }}
        >
          👤
        </div>
      </div>
    );
  }

  return (
    <div style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
      {/* AI Avatar */}
      <div
        style={{
          width: "34px",
          height: "34px",
          borderRadius: "50%",
          background: "linear-gradient(135deg, #8b5cf6, #6366f1)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "16px",
          flexShrink: 0,
          marginTop: "2px",
        }}
      >
        🧠
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "6px", flex: 1 }}>
        <div className="chat-bubble-ai" style={{ maxWidth: "100%" }}>
          {renderContent(message.content)}
        </div>
        {message.sources !== undefined && message.sources > 0 && (
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "5px",
              fontSize: "0.73rem",
              color: "var(--text-muted)",
              paddingLeft: "4px",
            }}
          >
            <span style={{ color: "var(--purple-400)" }}>◈</span>
            {message.sources} context chunk{message.sources !== 1 ? "s" : ""} referenced
          </div>
        )}
      </div>
    </div>
  );
}
