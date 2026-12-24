import React, { useState } from "react";
import { FAQ_DATA, TRANSLATIONS } from "../data";
import { motion, AnimatePresence } from "motion/react";
import {
  PlusIcon,
  MinusIcon,
  ChatIcon,
  ArrowRightIcon,
  CheckIcon,
} from "./ui/MajesticIcon";

interface FAQProps {
  lang: "vi" | "en";
}

export default function FAQ({ lang }: FAQProps) {
  const t = TRANSLATIONS[lang];
  const list = FAQ_DATA[lang];
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const [showAll, setShowAll] = useState(false);
  
  const toggleItem = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  const handleScrollToContact = () => {
    const element = document.getElementById("app-contact-section") || document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const filteredList = showAll ? list : list.slice(0, 4);

  return (
    <section id="faq" className="py-16 md:py-20 bg-canvas border-t border-line relative overflow-hidden">
      {/* Background Ambient Glow */}

      <div className="max-w-4xl mx-auto px-4 sm:px-6 md:px-12 relative z-10">
        
        {/* Lively Section Header with Animated Icon */}
        <div className="flex flex-col items-start text-left mb-12">

          <div className="font-mono text-xs text-brand-ink uppercase tracking-[0.3em] mb-4">
            <span>{lang === "vi" ? "CAM KẾT MINH BẠCH VÌ LỢI ÍCH KHÁCH HÀNG" : "100% TRANSPARENT CLIENT GUARANTEES"}</span>
          </div>

          <h2 className="font-display font-semibold text-3xl md:text-5xl tracking-tight text-ink mb-4 leading-tight">
            {t.faqHeading}
          </h2>

          <p className="font-sans text-xs md:text-sm text-ink-muted max-w-xl leading-relaxed font-light">
            {lang === "vi"
              ? "Mọi chính sách về quyền sở hữu 100% mã nguồn, bảo hành kỹ thuật, tiến độ bàn giao và bảo mật NDA đều được chúng tôi công khai minh bạch để bảo vệ tối đa lợi ích của bạn."
              : "Clear, binding commitments covering 100% source code ownership, warranty support, strict NDA privacy, and zero hidden fees."}
          </p>

        </div>

        {/* Dynamic Interactive Accordion List */}
        <div className="space-y-4">
          {(
            filteredList.map((item, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div
                  key={idx}
                  className={`faq-item-box border  transition-all duration-300 overflow-hidden ${
                    isOpen
                      ? "bg-surface border-brand-orange/50 "
                      : "bg-surface/90 border-line hover:border-white/20"
                  }`}
                >
                  {/* Accordion Trigger Header */}
                  <button
                    onClick={() => toggleItem(idx)}
                    className="w-full px-5 sm:px-6 py-5 text-left flex items-start sm:items-center justify-between gap-4 group interactive focus-terminal outline-none"
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${idx}`}
                    id={`faq-trigger-${idx}`}
                  >
                    <div className="flex items-start sm:items-center gap-3.5 sm:gap-4 flex-1">
                      {/* Number Badge */}
                      <span className="font-mono text-xs font-bold text-brand-ink bg-brand-orange/10 border border-brand-orange/20 px-2.5 py-1  shrink-0 mt-0.5 sm:mt-0">
                        0{idx + 1}
                      </span>

                      <div className="flex-1">
                        {item.badge && (
                          <div className="mb-1.5 sm:mb-1">
                            <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-sm font-bold">
                              <span className="w-1.5 h-1.5 rounded-sm bg-emerald-400" />
                              <span>{item.badge}</span>
                            </span>
                          </div>
                        )}
                        <h3 className="font-sans font-bold text-base md:text-lg tracking-tight text-ink group-hover:text-brand-ink transition-colors leading-snug [text-wrap:balance]">
                          {item.question}
                        </h3>
                      </div>
                    </div>

                    <div 
                      className={`flex-shrink-0 w-8 h-8 rounded-sm flex items-center justify-center border transition-all duration-300 mt-1 sm:mt-0 ${
                        isOpen 
                          ? "bg-brand-orange text-[#090909] border-brand-orange rotate-180" 
                          : "bg-line border-line text-ink-muted group-hover:text-ink"
                      }`}
                    >
                      {isOpen ? (
                        <MinusIcon size={14} className="w-3.5 h-3.5" />
                      ) : (
                        <PlusIcon size={14} className="w-3.5 h-3.5" />
                      )}
                    </div>
                  </button>

                  {/* Accordion Content Panel */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      >
                        <div className="px-5 sm:px-6 pb-6 text-sm md:text-base text-ink-muted leading-relaxed font-sans border-t border-line pt-4 font-light">
                          <p className="leading-relaxed">{item.answer}</p>

                          {/* Key Benefits Checklist Box */}
                          {item.keyBenefits && item.keyBenefits.length > 0 && (
                            <div className="mt-5 p-4  bg-canvas border border-line space-y-2.5">
                              <div className="flex items-center gap-2 text-brand-ink font-mono text-xs uppercase tracking-wider font-bold">
                                <CheckIcon size={14} className="w-3.5 h-3.5 text-brand-ink shrink-0" />
                                <span>{lang === "vi" ? "QUYỀN LỢI CAM KẾT BẢO ĐẢM CHO BẠN:" : "GUARANTEED CLIENT BENEFITS:"}</span>
                              </div>
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                                {item.keyBenefits.map((benefit, bIdx) => (
                                  <div key={bIdx} className="flex items-start gap-2 text-xs text-ink">
                                    <span className="w-1.5 h-1.5 rounded-sm bg-emerald-400 mt-1.5 shrink-0" />
                                    <span className="font-sans leading-relaxed">{benefit}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })
          )}
        </div>

        {list.length > 4 && (
          <button
            onClick={() => setShowAll((v) => !v)}
            aria-expanded={showAll}
            className="mt-6 w-full border border-line py-3 font-mono text-xs uppercase tracking-widest text-ink hover:border-brand-orange/60 transition-colors focus-terminal"
          >
            {showAll
              ? lang === "vi" ? "Thu gọn" : "Show fewer"
              : lang === "vi" ? `Xem thêm ${list.length - 4} câu hỏi` : `Show ${list.length - 4} more questions`}
          </button>
        )}

        {/* FAQ Footer Direct Consultation Callout */}
        <div className="mt-10 bg-surface border border-line  p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left shadow-xl">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12  bg-brand-orange/10 border border-brand-orange/30 flex items-center justify-center text-brand-ink shrink-0">
              <ChatIcon size={20} className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-display font-bold text-base md:text-lg text-ink">
                {lang === "vi" ? "Vẫn Còn Câu Hỏi Khác Cần Giải Đáp?" : "Still Have Unanswered Questions?"}
              </h4>
              <p className="font-sans text-xs text-ink-muted font-light mt-0.5">
                {lang === "vi" ? "Đội ngũ kỹ sư của chúng tôi sẵn sàng giải đáp 1-1 trực tiếp." : "Our engineering team is available for 1-on-1 direct consultations."}
              </p>
            </div>
          </div>

          <button
            onClick={handleScrollToContact}
            className="btn-stacked font-mono text-xs uppercase tracking-widest px-5 py-3 bg-brand-orange text-[#090909] font-bold rounded-sm inline-flex items-center gap-2 group shrink-0 interactive hover:bg-white hover:text-black transition-colors"
          >
            <span>{lang === "vi" ? "TƯ VẤN TRỰC TIẾP" : "ASK OUR ENGINEERS"}</span>
            <ArrowRightIcon size={14} className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

      </div>
    </section>
  );
}
