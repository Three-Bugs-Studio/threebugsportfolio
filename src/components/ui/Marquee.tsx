import React from "react";

// Static service strip. It used to scroll; the studio site now keeps motion to a minimum.
interface MarqueeProps {
  items: string[];
  className?: string;
}

export default function Marquee({ items, className = "" }: MarqueeProps) {
  return (
    <div className={className}>
      <ul className="max-w-7xl mx-auto px-6 md:px-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-2">
        {items.map((item) => (
          <li key={item} className="flex items-center gap-8 whitespace-nowrap [&:last-child>span:last-child]:hidden">
            <span>{item}</span>
            <span aria-hidden="true" className="w-1.5 h-1.5 bg-brand-orange" />
          </li>
        ))}
      </ul>
    </div>
  );
}
