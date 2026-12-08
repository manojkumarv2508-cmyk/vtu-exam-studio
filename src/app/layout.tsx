import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VTU Exam System — BAI701 Deep Learning & RL",
  description:
    "Black-and-white minimalist VTU exam prep system: 5h/12h/24h countdown sprints, 4-paper verified PYQ intelligence, dual-layer crash & 10-mark answers, mock exam simulator, and Neon Postgres SaaS backend.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <body className="min-h-full font-sans">{children}</body>
    </html>
  );
}
