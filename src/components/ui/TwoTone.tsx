import React from "react";

// Heading with its last `accent` words in the brand colour, like the reference's two-tone titles.
export default function TwoTone({ text, accent = 2 }: { text: string; accent?: number }) {
  const words = text.trim().split(/\s+/);
  const n = Math.min(accent, Math.max(words.length - 1, 0));
  if (n === 0) return <>{text}</>;
  return (
    <>
      {words.slice(0, -n).join(" ")} <span className="text-brand-ink">{words.slice(-n).join(" ")}</span>
    </>
  );
}
