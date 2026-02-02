import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Voice → Action OS",
  description: "Conversation-first action cards from voice.",
  manifest: "/manifest.json",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="it">
      <body>
        <div className="nav">
          <a href="/app">Timeline</a>
          <a href="/app/tasks">Tasks</a>
          <a href="/app/profile">Profile</a>
        </div>
        <main>{children}</main>
        <footer>Voice → Action OS v1 (mock)</footer>
      </body>
    </html>
  );
}
