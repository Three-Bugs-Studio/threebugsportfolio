import React from "react";
import { ArrowUpRightIcon } from "./ui/MajesticIcon";
import TwoTone from "./ui/TwoTone";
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

// Flat geometric accents (orange + ink) that sit around the headline, as on the reference.
function Shapes() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden md:block">
      <svg className="absolute right-0 top-2 w-24 lg:w-32" viewBox="0 0 100 100" fill="none">
        <path d="M8 18 L92 4 L52 92 Z" className="fill-brand-orange" />
        <path d="M8 18 L52 92 L30 40 Z" className="fill-ink/80" />
      </svg>
      <svg className="absolute right-[20%] top-[38%] w-12 lg:w-16" viewBox="0 0 100 100" fill="none">
        <path d="M0 100 A100 100 0 0 1 100 0 L100 100 Z" className="fill-brand-orange/90" />
      </svg>
      <svg className="absolute right-[6%] top-[56%] w-8 lg:w-10" viewBox="0 0 100 100" fill="none">
        <path d="M0 80 L100 20 L70 100 Z" className="stroke-ink" strokeWidth="6" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

// Two-tone statement, proof row, then one large rounded photo (the reference's hero video slot).
export default function Hero({ lang }: HeroProps) {
  const t = TRANSLATIONS[lang];
  const vi = lang === "vi";

  const scrollTo = (targetId: string) => {
    const el = document.getElementById(targetId);
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 80, behavior: "smooth" });
  };

  return (
    <section id="hero" className="bg-canvas pt-28 md:pt-36 pb-12 md:pb-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative">
        <Shapes />

        <a
          href="#workspace"
          onClick={(e) => {
            e.preventDefault();
            scrollTo("workspace");
          }}
          className="relative inline-flex items-center gap-3 border border-line bg-surface px-4 py-2 rounded-full font-mono text-xs uppercase tracking-[0.14em] text-ink hover:border-brand-orange transition-colors focus-terminal"
        >
          <span className="text-brand-ink font-semibold">{vi ? "Mới" : "New"}</span>
          <span className="hidden sm:inline">{vi ? "Three Bugs Workspace: studio và khách cùng theo dõi dự án" : "Three Bugs Workspace: studios and clients follow a project together"}</span>
          <span className="sm:hidden">Three Bugs Workspace</span>
          <span aria-hidden="true">→</span>
        </a>

        <h1
          id="hero-title"
          className="relative font-display font-semibold text-5xl sm:text-6xl md:text-7xl lg:text-8xl tracking-[-0.04em] leading-[1.02] text-ink max-w-4xl mt-8 md:mt-10 [text-wrap:balance]"
        >
          <TwoTone text={vi ? "Chúng tôi xây dựng hệ thống cho doanh nghiệp." : "We build complete business systems."} accent={2} />
        </h1>

        <p id="hero-subtitle" className="relative max-w-xl text-base md:text-lg text-ink-muted font-light leading-[1.7] mt-8 [text-wrap:pretty]">
          {t.heroDesc}
        </p>

        <div className="relative flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 mt-10">
          <button
            onClick={() => scrollTo("app-contact-section")}
            className="btn-stacked font-mono text-xs uppercase tracking-widest px-7 py-4 rounded-full bg-brand-orange text-[#090909] font-semibold inline-flex items-center justify-center gap-3 transition-colors hover:bg-ink hover:text-canvas focus-terminal"
          >
            <span>{t.navStartProject}</span>
            <ArrowUpRightIcon size={14} />
          </button>
          <button
            onClick={() => scrollTo("app-work-section")}
            className="font-mono text-xs uppercase tracking-widest px-2 py-4 text-ink hover:text-brand-ink underline underline-offset-8 decoration-brand-orange transition-colors focus-terminal"
          >
            {t.heroExplore} →
          </button>
        </div>

        <dl className="relative grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10 mt-16 md:mt-20">
          {PROOF[lang].map((p) => (
            <div key={p.label}>
              <dd className="font-display font-semibold text-3xl md:text-4xl tracking-[-0.03em] text-ink md:whitespace-nowrap">{p.value}</dd>
              <p className="text-sm text-ink-muted mt-3 leading-relaxed max-w-[16rem]">{p.note}</p>
              <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-brand-ink underline underline-offset-4 decoration-brand-orange/50 mt-3">{p.label}</dt>
            </div>
          ))}
        </dl>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 mt-14 md:mt-20">
        <div className="relative overflow-hidden rounded-3xl bg-[#0b0a09] aspect-[4/3] sm:aspect-[16/9] lg:aspect-[16/7]">
          <img src={racksImg} alt="" width={2400} height={1347} fetchPriority="high" className="absolute inset-0 w-full h-full object-cover object-center" />
        </div>
      </div>
    </section>
  );
}
