import React from "react";
import { ArrowUpRightIcon } from "./ui/MajesticIcon";
import { TRANSLATIONS } from "../data";
import racksImg from "@/assets/hero/server-racks.webp";

interface HeroProps {
  lang: "vi" | "en";
}

// Real, verifiable results from the shipped projects in PROJECTS_DATA.
const PROOF = {
  vi: [
    { value: "2.500+", label: "Người dùng", note: "H1T MICRO, hệ thống do 3B xây và vận hành" },
    { value: "#1", label: "Product of the Day", note: "Unikorn.vn" },
    { value: "99 · 100 · 100", label: "Lighthouse", note: "Hiệu năng · SEO · Trợ năng" },
    { value: "98%", label: "Điểm SEO", note: "Sukajan Store, 15.000+ lượt truy cập" },
  ],
  en: [
    { value: "2,500+", label: "Active users", note: "H1T MICRO, a system 3B built and runs" },
    { value: "#1", label: "Product of the Day", note: "Unikorn.vn" },
    { value: "99 · 100 · 100", label: "Lighthouse", note: "Performance · SEO · Accessibility" },
    { value: "98%", label: "SEO score", note: "Sukajan Store, 15,000+ visits" },
  ],
};

// Photo hero: full-bleed server racks under a dark overlay, centred statement, one clear action.
// Text is always white because the photo is always dark, in light and dark theme alike.
export default function Hero({ lang }: HeroProps) {
  const t = TRANSLATIONS[lang];
  const vi = lang === "vi";

  const scrollTo = (targetId: string) => {
    const el = document.getElementById(targetId);
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 80, behavior: "smooth" });
  };

  return (
    <section id="hero" className="bg-canvas pt-20">
      <div className="relative min-h-[calc(88vh-5rem)] flex flex-col justify-end overflow-hidden bg-[#0b0a09] text-white">
        <img src={racksImg} alt="" width={2400} height={1347} fetchPriority="high" className="absolute inset-0 w-full h-full object-cover object-center" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black/90" />

        <div className="relative z-10 max-w-5xl mx-auto w-full px-6 md:px-12 pt-28 pb-14 md:pb-20 flex flex-col items-center text-center gap-7">
          <a
            href="#workspace"
            onClick={(e) => {
              e.preventDefault();
              scrollTo("workspace");
            }}
            className="inline-flex items-center gap-3 border border-white/25 bg-black/30 px-4 py-2 font-mono text-xs uppercase tracking-[0.18em] text-white/90 hover:border-white/60 transition-colors focus-terminal"
          >
            <span className="text-brand-orange font-semibold">{vi ? "Mới" : "New"}</span>
            <span className="hidden sm:inline">{vi ? "Three Bugs Workspace: studio và khách cùng theo dõi dự án" : "Three Bugs Workspace: studios and clients follow a project together"}</span>
            <span className="sm:hidden">Three Bugs Workspace</span>
            <span aria-hidden="true">→</span>
          </a>

          <h1
            id="hero-title"
            className="font-display font-semibold text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-[-0.03em] leading-[1.05] [text-wrap:balance]"
          >
            {vi ? "Chúng tôi xây dựng hệ thống cho doanh nghiệp." : "We build complete business systems."}
          </h1>

          <p id="hero-subtitle" className="max-w-2xl text-base md:text-lg text-white/75 font-light leading-relaxed [text-wrap:pretty]">
            {t.heroDesc}
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4">
            <button
              onClick={() => scrollTo("app-contact-section")}
              className="btn-stacked font-mono text-xs uppercase tracking-widest px-7 py-4 bg-brand-orange text-[#090909] font-semibold inline-flex items-center gap-3 transition-colors hover:bg-white focus-terminal"
            >
              <span>{t.navStartProject}</span>
              <ArrowUpRightIcon size={14} />
            </button>
            <button
              onClick={() => scrollTo("app-work-section")}
              className="font-mono text-xs uppercase tracking-widest px-4 py-4 text-white/85 hover:text-white underline-offset-8 hover:underline transition-colors focus-terminal"
            >
              {t.heroExplore} →
            </button>
          </div>
        </div>
      </div>

      {/* Proof strip: real numbers, same place a "trusted by" row sits on the reference */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-8 md:py-10">
        <dl className="grid grid-cols-2 md:grid-cols-4 border border-line divide-x divide-y md:divide-y-0 divide-line">
          {PROOF[lang].map((p) => (
            <div key={p.label} className="p-4 md:p-5">
              <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted">{p.label}</dt>
              <dd className="font-display font-semibold text-3xl md:text-4xl tracking-[-0.03em] text-brand-ink mt-2">{p.value}</dd>
              <p className="text-xs text-ink-muted mt-1">{p.note}</p>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
