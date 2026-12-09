import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BAI701 — VTU Exam Prep System",
  description:
    "Focused black-and-white VTU exam study system: 5h/12h/24h sprints, 4-paper verified PYQ answers & diagrams, and 100-mark mock exam.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark h-full antialiased" suppressHydrationWarning>
      <body className="min-h-full bg-white dark:bg-black text-neutral-950 dark:text-neutral-50 font-sans selection:bg-neutral-900 selection:text-white dark:selection:bg-white dark:selection:text-black">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
