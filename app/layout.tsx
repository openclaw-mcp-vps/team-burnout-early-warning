import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Team Burnout Early Warning — Detect burnout before it happens",
  description: "Analyzes git commits, Slack activity, and calendar patterns to predict team member burnout risk. Built for engineering managers and HR."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="8bf4e119-1948-4bc2-b301-5cf45c868bde"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
