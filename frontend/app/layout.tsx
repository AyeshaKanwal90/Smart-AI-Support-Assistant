import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Smart AI Support Assistant",
  description:
    "A RAG-powered assistant that answers questions strictly from your own uploaded content.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <div className="animated-bg" aria-hidden="true" />
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  );
}
