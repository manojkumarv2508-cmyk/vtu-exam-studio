"use client";

import React from "react";

interface Props {
  text: string;
  keywords: string[];
}

export function KeywordText({ text, keywords }: Props) {
  if (!keywords || keywords.length === 0) {
    return <>{text}</>;
  }

  const cleaned = Array.from(new Set(keywords.map((k) => k.trim()).filter(Boolean))).sort(
    (a, b) => b.length - a.length
  );
  if (cleaned.length === 0) return <>{text}</>;

  const pattern = new RegExp(
    `(${cleaned.map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`,
    "gi"
  );

  const parts = text.split(pattern);

  return (
    <>
      {parts.map((part, idx) => {
        const isMatch = cleaned.some((k) => k.toLowerCase() === part.toLowerCase());
        if (!isMatch) return <React.Fragment key={idx}>{part}</React.Fragment>;
        return (
          <mark
            key={idx}
            className="bg-neutral-950 text-white dark:bg-white dark:text-black font-semibold px-1.5 py-0.5 rounded-[3px] mx-0.5"
          >
            {part}
          </mark>
        );
      })}
    </>
  );
}
