"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const path = usePathname();

  return (
    <nav className="navbar">
      <div
        style={{
          width: "100%",
          maxWidth: "1040px",
          margin: "0 auto",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "16px",
        }}
      >
        {/* Logo */}
        <Link href="/" className="navbar-logo">
          <div className="navbar-logo-icon">🧠</div>
          <span className="navbar-logo-text">
            Smart<span>AI</span>
          </span>
        </Link>

        {/* Navigation links */}
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <Link
            href="/"
            style={{
              padding: "8px 18px",
              borderRadius: "999px",
              fontSize: "0.86rem",
              fontWeight: 500,
              textDecoration: "none",
              color: path === "/" ? "#e5e7eb" : "#9ca3af",
              background:
                path === "/"
                  ? "linear-gradient(135deg, rgba(139,92,246,0.16), rgba(99,102,241,0.16))"
                  : "rgba(15,16,22,0.6)",
              border:
                path === "/"
                  ? "1px solid rgba(139,92,246,0.6)"
                  : "1px solid rgba(31,41,55,0.9)",
              boxShadow:
                path === "/"
                  ? "0 0 18px rgba(129,140,248,0.5)"
                  : "0 0 0 rgba(0,0,0,0)",
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              transition: "all 0.2s ease-out",
            }}
          >
            
            <span>Knowledge</span>
          </Link>
          <Link
            href="/chat"
            style={{
              padding: "8px 18px",
              borderRadius: "999px",
              fontSize: "0.86rem",
              fontWeight: 500,
              textDecoration: "none",
              color: path === "/chat" ? "#e5e7eb" : "#9ca3af",
              background:
                path === "/chat"
                  ? "linear-gradient(135deg, rgba(34,211,238,0.16), rgba(99,102,241,0.18))"
                  : "rgba(15,16,22,0.6)",
              border:
                path === "/chat"
                  ? "1px solid rgba(56,189,248,0.7)"
                  : "1px solid rgba(31,41,55,0.9)",
              boxShadow:
                path === "/chat"
                  ? "0 0 18px rgba(56,189,248,0.4)"
                  : "0 0 0 rgba(0,0,0,0)",
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              transition: "all 0.2s ease-out",
            }}
          >
            
            <span>Chat</span>
          </Link>
        </div>
      </div>
    </nav>
  );
}
