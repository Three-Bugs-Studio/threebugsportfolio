import React, { useState } from "react";
import { TESTIMONIALS_DATA, TRANSLATIONS } from "../data";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeftIcon, ChevronRightIcon } from "./ui/MajesticIcon";
import TwoTone from "./ui/TwoTone";

interface TestimonialsProps {
  lang: "vi" | "en";
}

export default function Testimonials({ lang }: TestimonialsProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const t = TRANSLATIONS[lang];
  const list = TESTIMONIALS_DATA[lang];

  const handleNext = () => {
    setActiveIdx((prev) => (prev + 1) % list.length);
  };

  const handlePrev = () => {
    setActiveIdx((prev) => (prev - 1 + list.length) % list.length);
  };

  const activeTestimonial = list[activeIdx];

  return (
    <section id="testimonials" className="py-16 md:py-20 bg-canvas border-t border-line relative overflow-hidden">
      {/* Background Decorative Grid */}
      <div className="absolute inset-0 swiss-grid opacity-5 pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 md:px-12 relative z-10 flex flex-col items-center text-center">
        
        <h2 className="font-display font-semibold text-4xl md:text-6xl tracking-[-0.03em] leading-[1.05] text-ink mb-12 md:mb-16 [text-wrap:balance]">
          <TwoTone text={t.testimonialsHeading} />
        </h2>

        {/* Dynamic Testimonial Card */}
        <div className="w-full rounded-3xl border border-line bg-surface px-6 py-10 md:px-16 md:py-16 min-h-[220px] md:min-h-[200px] flex items-center justify-center relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIdx}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="w-full relative z-10"
            >
              <blockquote className="font-display font-medium text-2xl md:text-3xl lg:text-4xl tracking-tight text-ink leading-relaxed max-w-4xl mx-auto [text-wrap:balance]">
                "{activeTestimonial?.quote}"
              </blockquote>

              {/* Author Credits */}
              <cite className="block not-italic mt-8 md:mt-12">
                <span className="font-sans font-semibold text-sm md:text-base text-ink block">
                  {activeTestimonial?.author}
                </span>
                <span className="font-mono text-xs tracking-widest text-ink-muted uppercase block mt-1.5">
                  {activeTestimonial?.role} — <span className="text-brand-ink font-semibold">{activeTestimonial?.company}</span>
                </span>
              </cite>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Pagination & Arrow Controls */}
        <div className="flex items-center gap-6 mt-12 md:mt-16">
          {/* Prev button */}
          <button
            onClick={handlePrev}
            className="w-10 h-10  border border-line hover:border-brand-orange text-ink-muted hover:text-ink flex items-center justify-center transition-all duration-300 interactive focus-terminal outline-none  active:scale-95"
            aria-label="Previous quote"
            id="testimonial-prev-btn"
          >
            <ChevronLeftIcon size={14} className="w-3.5 h-3.5" />
          </button>

          {/* Dots Indicator */}
          <div className="flex items-center gap-2">
            {list.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveIdx(idx)}
                className={`h-1.5  transition-all duration-300 focus-terminal outline-none ${
                  activeIdx === idx ? "w-6 bg-brand-orange " : "w-2 bg-white/20 hover:bg-white/40"
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>

          {/* Next button */}
          <button
            onClick={handleNext}
            className="w-10 h-10  border border-line hover:border-brand-orange text-ink-muted hover:text-ink flex items-center justify-center transition-all duration-300 interactive focus-terminal outline-none  active:scale-95"
            aria-label="Next quote"
            id="testimonial-next-btn"
          >
            <ChevronRightIcon size={14} className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </section>
  );
}
