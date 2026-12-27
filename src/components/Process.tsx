import React, { useState } from "react";
import { PROCESS_DATA, TRANSLATIONS } from "../data";
import { motion } from "motion/react";
import { MapMarkerIcon, CheckIcon } from "./ui/MajesticIcon";
import TwoTone from "./ui/TwoTone";

interface ProcessProps {
  lang: "vi" | "en";
}

export default function Process({ lang }: ProcessProps) {
  const [activeStepIdx, setActiveStepIdx] = useState<number>(0);
  const t = TRANSLATIONS[lang];
  const stepsList = PROCESS_DATA[lang];

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  return (
    <section id="process" className="py-16 md:py-20 bg-canvas border-t border-line relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <motion.div variants={itemVariants} className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-20">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <span className="font-mono text-xs uppercase tracking-[0.3em] text-brand-ink">
                {t.processLabel}
              </span>
              <span className="h-[1px] w-12 bg-line" />
            </div>
            <h2 className="font-display font-medium text-4xl md:text-6xl tracking-tight text-ink leading-[1.05] [text-wrap:balance]">
              <TwoTone text={t.processHeading} />
            </h2>
          </div>
          <p className="font-mono text-xs text-ink-muted max-w-xs leading-relaxed">
            {lang === "vi" 
              ? "QUY TRÌNH PHÁT TRIỂN CHUẨN HOÁ, ĐẢM BẢO TỐC ĐỘ, CHẤT LƯỢNG MÃ NGUỒN VÀ ĐỘ BẢO MẬT TUYỆT ĐỐI."
              : "OUR PREDICTABLE, PHASED PROCESS FOR DESIGNING, ENGINEERING, AND SHIPPING SECURE HIGH-END APPLICATIONS."}
          </p>
        </motion.div>

        {/* Desktop View: numbered list on the left, open detail panel on the right (reference layout) */}
        <div className="hidden lg:grid grid-cols-12 gap-0 items-stretch" id="timeline-box-desktop">
          <div className="lg:col-span-4 flex flex-col gap-1 pr-10">
            {stepsList.map((step, idx) => {
              const isActive = activeStepIdx === idx;
              return (
                <button
                  key={step.number}
                  id={`process-btn-${idx}`}
                  onClick={() => setActiveStepIdx(idx)}
                  className="flex items-baseline gap-4 text-left py-4 w-full group interactive focus-terminal outline-none"
                >
                  <span className={`font-mono text-sm tracking-wider ${isActive ? "text-brand-ink" : "text-ink-muted group-hover:text-ink"}`}>{step.number}.</span>
                  <span className={`font-display text-xl md:text-2xl tracking-tight transition-colors ${isActive ? "text-brand-ink underline underline-offset-8 decoration-2" : "text-ink group-hover:text-brand-ink"}`}>
                    {step.title}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-8 border-l border-line pl-12 flex flex-col justify-between min-h-[380px]">
            <div>
              <div className="flex items-center gap-1.5 mb-8" aria-label={`Step ${activeStepIdx + 1} of ${stepsList.length}`}>
                {stepsList.map((_, pIdx) => (
                  <div key={pIdx} className={`h-1 flex-1 rounded-full transition-all duration-300 ${pIdx <= activeStepIdx ? "bg-brand-orange" : "bg-line"}`} />
                ))}
              </div>
              <div className="flex items-center gap-2 mb-5">
                <MapMarkerIcon size={16} className="w-4 h-4 text-brand-ink" />
                <span className="font-mono text-xs tracking-widest text-ink-muted uppercase">
                  {lang === "vi" ? "GIAI ĐOẠN" : "PHASE"} {stepsList[activeStepIdx]?.number} / 05 — {stepsList[activeStepIdx]?.duration}
                </span>
              </div>
              <h3 className="font-display font-semibold text-3xl md:text-4xl tracking-tight text-ink mb-6">{stepsList[activeStepIdx]?.title}</h3>
              <p className="font-sans text-base md:text-lg text-ink-muted font-light leading-[1.7] mb-10 max-w-2xl">{stepsList[activeStepIdx]?.description}</p>
            </div>

            <div className="border-t border-line pt-6">
              <span className="font-mono text-xs tracking-widest text-brand-ink uppercase block mb-4">{t.processDeliverables}</span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
                {stepsList[activeStepIdx]?.deliverables.map((deliv) => (
                  <div key={deliv} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-brand-orange/10 flex items-center justify-center shrink-0 border border-brand-orange/30">
                      <CheckIcon size={10} className="w-2.5 h-2.5 text-brand-ink" />
                    </div>
                    <span className="font-sans text-sm text-ink font-light">{deliv}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Mobile View: Process Timeline Accordion List */}
        <div className="flex flex-col gap-4 lg:hidden" id="timeline-box-mobile">
          {stepsList.map((step, idx) => {
            const isActive = activeStepIdx === idx;

            return (
              <div
                key={step.number}
                className={`border rounded-2xl transition-all duration-300 overflow-hidden ${
                  isActive
                    ? "bg-surface/55 border-brand-orange/30 shadow-lg"
                    : "bg-surface/10 border-line"
                }`}
              >
                {/* Accordion Header Button */}
                <button
                  type="button"
                  onClick={() => setActiveStepIdx(isActive ? -1 : idx)}
                  className="flex items-center justify-between text-left p-5 w-full cursor-pointer focus:outline-none"
                >
                  <div className="flex items-center gap-4">
                    <span className={`font-mono text-xs font-semibold ${isActive ? "text-brand-ink" : "text-ink-muted"}`}>
                      {step.number}
                    </span>
                    <span className="font-display font-medium text-base text-ink">
                      {step.title}
                    </span>
                  </div>
                  <span className={`font-mono text-xs px-2 py-0.5 border rounded-2xl ${
                    isActive ? "bg-brand-orange/10 border-brand-orange text-brand-ink" : "bg-line border-line text-ink-muted"
                  }`}>
                    {step.duration}
                  </span>
                </button>

                {/* Accordion Content Panel */}
                {isActive && (
                  <div className="px-5 pb-5 pt-2 border-t border-line space-y-4 text-left">
                    <p className="font-sans text-xs text-ink-muted leading-relaxed">
                      {step.description}
                    </p>

                    <div className="pt-4 border-t border-line">
                      <span className="font-mono text-xs tracking-widest text-brand-ink uppercase block mb-3">
                        {t.processDeliverables}
                      </span>
                      <div className="flex flex-col gap-2">
                        {step.deliverables.map((deliv) => (
                          <div key={deliv} className="flex items-center gap-2">
                            <div className="w-3.5 h-3.5  bg-brand-orange/10 flex items-center justify-center shrink-0 border border-brand-orange/20">
                              <CheckIcon size={8} className="w-2 h-2 text-brand-ink" />
                            </div>
                            <span className="font-sans text-xs text-ink font-light">
                              {deliv}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
