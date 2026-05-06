import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "VoteGuard — Detect Fake Engagement & Self-Voting",
  description: "AI-powered tool that analyzes voting patterns, timing, and behavior to detect automated self-voting, fake engagement, and manipulation across platforms."
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="97966551-1cc5-40e2-9593-de39c695907d"></script>
      </head>
      <body>{children}</body>
    </html>
  )
}
