import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Karvish — VTU Exam Studio (BAI701 · BAI702 · BAD703 · BCS714D)",
  description:
    "Karvish VTU 7th Sem Exam Studio: choose BAI701, BAI702, BAD703, or BCS714D with verified PYQ answers, diagrams, and exam workspaces.",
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
