"use client";
import { useState, useRef } from "react";
import { useRouter } from "next/navigation";

const API = "http://127.0.0.1:8000";

export default function KnowledgePage() {
  const router = useRouter();
  const fileRef = useRef<HTMLInputElement>(null);

  const [text, setText] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "error" | ""; message: string }>({
    type: "",
    message: "",
  });
  const [dragOver, setDragOver] = useState(false);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const f = e.dataTransfer.files[0];
    if (f && f.name.endsWith(".txt")) {
      setFile(f);
      setStatus({ type: "", message: "" });
    } else {
      setStatus({ type: "error", message: "Only .txt files are supported." });
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f) {
      setFile(f);
      setStatus({ type: "", message: "" });
    }
  };

  const handleProcess = async () => {
    if (!text.trim() && !file) {
      setStatus({ type: "error", message: "Please paste some text or upload a .txt file first." });
      return;
    }
    setLoading(true);
    setStatus({ type: "", message: "" });

    try {
      const formData = new FormData();
      if (file) {
        formData.append("file", file);
      } else {
        formData.append("text", text.trim());
      }

      const res = await fetch(`${API}/ingest`, {
        method: "POST",
        body: formData,
      });
      const data = await res.json();

      if (!res.ok) throw new Error(data.detail || "Ingest failed");

      setStatus({
        type: "success",
        message: `✅ ${data.message} (${data.chunks_stored} chunks indexed)`,
      });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Something went wrong. Is the backend running?";
      setStatus({ type: "error", message: `❌ ${message}` });
    } finally {
      setLoading(false);
    }
  };

  const clearAll = () => {
    setText("");
    setFile(null);
    setStatus({ type: "", message: "" });
    if (fileRef.current) fileRef.current.value = "";
  };

  return (
    <div
      style={{
        minHeight: "calc(100vh - 69px)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "40px 20px",
      }}
    >
      {/* Header */}
      <div className="slide-up" style={{ textAlign: "center", marginBottom: "40px" }}>
        
        <h1>
          Feed Your{" "}
          <span className="gradient-text">Knowledge Base</span>
        </h1>
        <p
          style={{
            color: "var(--text-secondary)",
            fontSize: "1.05rem",
            maxWidth: "520px",
            margin: "0 auto",
            lineHeight: 1.65,
          }}
        >
          Paste any text or upload a <code className="mono" style={{ color: "var(--purple-400)", fontSize: "0.9rem" }}>.txt</code> file.
          The AI will answer questions <em>only</em> from this content.
        </p>
      </div>

      {/* Card */}
      <div
        className="glass-card slide-up"
        style={{ width: "100%", maxWidth: "720px", padding: "32px" }}
      >

        {/* ── Tab: Paste Text ── */}
      
        <textarea
          id="knowledge-text"
          className="input-base"
          rows={9}
          placeholder="Paste your documentation, FAQ, article, or any text content here…"
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            if (file) setFile(null);
          }}
          disabled={!!file}
          style={{ opacity: file ? 0.45 : 1, minHeight: "180px" }}
        />

        {/* ── OR Divider ── */}
        <div className="divider" style={{ margin: "24px 0" }}>OR</div>

        {/* ── Upload Zone ── */}
        <div
          className={`upload-zone ${dragOver ? "drag-over" : ""}`}
          onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
          onDragLeave={() => setDragOver(false)}
          onDrop={handleDrop}
          onClick={() => fileRef.current?.click()}
          style={{ opacity: text.trim() ? 0.45 : 1, pointerEvents: text.trim() ? "none" : "auto" }}
        >
          <input
            ref={fileRef}
            type="file"
            accept=".txt"
            style={{ display: "none" }}
            onChange={handleFileChange}
          />
          <div style={{ fontSize: "2rem", marginBottom: "10px" }}>
            {file ? "📄" : "☁️"}
          </div>
          {file ? (
            <div>
              <p style={{ color: "var(--purple-400)", fontWeight: 600, margin: "0 0 4px" }}>
                {file.name}
              </p>
              <p style={{ color: "var(--text-muted)", fontSize: "0.83rem", margin: 0 }}>
                {(file.size / 1024).toFixed(1)} KB — click to change
              </p>
            </div>
          ) : (
            <div>
              <p style={{ color: "var(--text-primary)", fontWeight: 600, margin: "0 0 6px" }}>
                Drop a <span style={{ color: "var(--purple-400)" }}>.txt</span> file here
              </p>
              <p style={{ color: "var(--text-muted)", fontSize: "0.85rem", margin: 0 }}>
                or click to browse
              </p>
            </div>
          )}
        </div>

        {/* ── Status ── */}
        {status.message && (
          <div
            className={`status-pill ${status.type}`}
            style={{ marginTop: "18px", fontSize: "0.88rem", padding: "10px 16px", borderRadius: "10px", width: "100%", justifyContent: "flex-start" }}
          >
            {status.message}
          </div>
        )}

        {/* ── Actions ── */}
        <div style={{ display: "flex", gap: "12px", marginTop: "24px", flexWrap: "wrap" }}>
          <button
            id="process-btn"
            className="btn-primary"
            onClick={handleProcess}
            disabled={loading}
            style={{ flex: 1, minWidth: "160px" }}
          >
            {loading ? (
              <>
                <span className="typing-dot" /><span className="typing-dot" /><span className="typing-dot" />
                Processing…
              </>
            ) : (
              <> Process Content</>
            )}
          </button>

          {status.type === "success" && (
            <button
              id="go-chat-btn"
              className="btn-primary"
              onClick={() => router.push("/chat")}
              style={{ flex: 1, minWidth: "160px", background: "linear-gradient(135deg,#22d3ee,#6366f1)" }}
            >
              Start Chatting →
            </button>
          )}

          <button
            className="btn-ghost"
            onClick={clearAll}
            disabled={loading}
          >
           Clear
          </button>
        </div>
      </div>
    </div>
  );
}
