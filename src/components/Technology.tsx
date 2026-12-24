import React from "react";
import { TECH_DATA, TRANSLATIONS } from "../data";
import { motion } from "motion/react";
import TechIcon from "./TechIcon";

interface TechnologyProps {
  lang: "vi" | "en";
}

export default function Technology({ lang }: TechnologyProps) {
  const t = TRANSLATIONS[lang];
  const techList = TECH_DATA[lang];

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  return (
    <section id="technology" className="py-16 md:py-20 bg-canvas border-t border-line relative overflow-hidden">
      {/* Decorative subtle top lights */}

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <motion.div variants={itemVariants} className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <span className="font-mono text-xs uppercase tracking-[0.3em] text-brand-ink">
                {t.techLabel}
              </span>
              <span className="h-[1px] w-12 bg-line" />
            </div>
            <h2 className="font-display font-medium text-4xl md:text-6xl tracking-tight text-ink leading-[1.05] [text-wrap:balance]">
              {t.techHeading}
            </h2>
          </div>
          <p className="font-mono text-xs text-ink-muted max-w-xs leading-relaxed">
            {t.techSubtitle}
          </p>
        </motion.div>

        {/* Compact stack strip: name and category only, detail stays in the tooltip */}
        <ul className="flex flex-wrap gap-2" id="tech-grid">
          {techList.map((tech, idx) => (
            <motion.li
              key={tech.name}
              id={`tech-cell-${idx}`}
              variants={itemVariants}
              title={`${tech.name}: ${tech.description}`}
              className="group flex items-center gap-2.5 border border-line px-3 py-2 hover:border-brand-orange/50 transition-colors"
            >
              <TechIcon name={tech.name} className="w-5 h-5 text-base" />
              <span className="font-display font-medium text-sm text-ink group-hover:text-brand-ink transition-colors">{tech.name}</span>
              <span className="font-mono text-[11px] uppercase tracking-widest text-ink-muted">{tech.category}</span>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
