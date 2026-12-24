import React, { useEffect, useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRightIcon } from "./ui/MajesticIcon";
import { TRANSLATIONS } from "../data";

interface HeroProps {
  lang: "vi" | "en";
}

const hcmcTime = () =>
  new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Ho_Chi_Minh" });

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.9, ease: [0.16, 1, 0.3, 1] as const },
});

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

// The three bugs circle the 3B mark. Pure CSS: offset-path traces the frame edge.
function BugMark() {
  return (
    <div aria-hidden="true" className="relative aspect-square w-full max-w-[24rem] ml-auto select-none">
      <div className="absolute inset-0 border border-line" />
      {["top-0 left-0 border-t-2 border-l-2", "top-0 right-0 border-t-2 border-r-2", "bottom-0 left-0 border-b-2 border-l-2", "bottom-0 right-0 border-b-2 border-r-2"].map((pos) => (
        <span key={pos} className={"absolute size-6 border-brand-orange " + pos} />
      ))}
      <div className="absolute inset-0 flex items-center justify-center font-display font-semibold leading-none tracking-[-0.06em] text-[11rem] xl:text-[13rem]">
        <span className="text-ink" style={{ WebkitTextStroke: "1.5px currentColor", WebkitTextFillColor: "transparent" }}>3</span>
        <span className="text-brand-orange" style={{ textShadow: "0 0 60px rgba(255,106,0,0.45)" }}>B</span>
      </div>
      {[0, 1, 2].map((i) => (
        <span key={i} className="bug-orbit" style={{ animationDelay: `${-i * 3}s`, offsetDistance: `${i * 33.3}%` }} />
      ))}
      <p className="absolute -bottom-7 right-0 font-mono text-[11px] uppercase tracking-[0.25em] text-ink-muted">3 bugs · 1 studio</p>
    </div>
  );
}

// Corporate hero: meta rule on top, oversized left-aligned statement, three-column footer row.
export default function Hero({ lang }: HeroProps) {
  const [time, setTime] = useState(hcmcTime);
  const t = TRANSLATIONS[lang];

  useEffect(() => {
    const id = setInterval(() => setTime(hcmcTime()), 30_000);
    return () => clearInterval(id);
  }, []);

  const scrollTo = (targetId: string) => {
    const el = document.getElementById(targetId);
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 80, behavior: "smooth" });
  };

  return (
    <section id="hero" className="relative min-h-screen flex flex-col overflow-hidden bg-canvas">
      {/* Hairline column guides */}
      <div aria-hidden="true" className="absolute inset-0 px-6 md:px-12 pointer-events-none">
        <div className="max-w-7xl mx-auto h-full grid grid-cols-2 md:grid-cols-4 border-x border-line">
          <div className="border-r border-line" />
          <div className="md:border-r border-line" />
          <div className="hidden md:block border-r border-line" />
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full px-6 md:px-12 flex-1 flex flex-col justify-between pt-32 md:pt-40 pb-12 md:pb-16">
        <motion.div
          {...rise(0.2)}
          className="flex items-center justify-between gap-4 border-b border-line pb-4 font-mono text-xs uppercase tracking-[0.2em] md:tracking-[0.3em] text-ink-muted"
        >
          <span>
            <span className="text-brand-ink font-semibold">3B</span>
            <span className="mx-3 text-line">/</span>
            {lang === "vi" ? "Studio phần mềm" : "Software studio"}
          </span>
          <span className="hidden sm:inline tabular-nums">HCMC {time} · GMT+7</span>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 items-center my-14 md:my-16">
        <motion.h1
          id="hero-title"
          {...rise(0.35)}
          className="lg:col-span-7 font-display font-semibold text-5xl md:text-7xl lg:text-[4.75rem] xl:text-[5.5rem] tracking-[-0.04em] text-ink leading-[1.02] [text-wrap:balance]"
        >
          {lang === "vi" ? (
            <>
              Chúng tôi xây dựng <span className="md:block text-ink-muted">hệ thống cho doanh nghiệp.</span>
            </>
          ) : (
            <>
              We build complete <span className="md:block text-ink-muted">business systems.</span>
            </>
          )}
        </motion.h1>

        <motion.div {...rise(0.5)} className="hidden lg:block lg:col-span-5">
          <BugMark />
        </motion.div>
        </div>

        <motion.div {...rise(0.5)} className="grid md:grid-cols-12 gap-8 md:gap-6 border-t border-line pt-8">
          <p
            id="hero-subtitle"
            className="md:col-span-5 text-base md:text-lg text-ink-muted font-light leading-relaxed [text-wrap:pretty]"
          >
            {t.heroDesc}
          </p>

          <div className="hero-slogan md:col-span-3 md:col-start-7 font-mono text-xs uppercase tracking-[0.25em] text-ink-muted leading-loose">
            Every bug teaches.
            <br />
            Every build improves.
          </div>

          <div className="md:col-span-3 md:col-start-10 flex flex-col gap-3">
            <button
              onClick={() => scrollTo("app-contact-section")}
              className="btn-stacked w-full font-mono text-xs uppercase tracking-widest px-6 py-4 bg-brand-orange text-[#090909] font-semibold rounded-sm inline-flex items-center justify-between gap-3 group interactive focus-terminal active:scale-[0.98] transition-colors hover:bg-ink"
            >
              <span>{t.navStartProject}</span>
              <ArrowUpRightIcon size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
            <button
              onClick={() => scrollTo("app-work-section")}
              className="btn-stacked w-full font-mono text-xs uppercase tracking-widest px-6 py-4 border border-line text-ink rounded-sm inline-flex items-center justify-between gap-3 group interactive focus-terminal active:scale-[0.98] transition-colors hover:border-ink"
            >
              <span>{t.heroExplore}</span>
              <ArrowUpRightIcon size={14} className="text-ink-muted group-hover:text-ink transition-colors" />
            </button>
          </div>
        </motion.div>

        <motion.dl {...rise(0.65)} className="mt-10 grid grid-cols-2 md:grid-cols-4 border border-line divide-x divide-y md:divide-y-0 divide-line">
          {PROOF[lang].map((p) => (
            <div key={p.label} className="p-4 md:p-5">
              <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted order-2">{p.label}</dt>
              <dd className="font-display font-semibold text-3xl md:text-4xl tracking-[-0.03em] text-ink mt-2">
                <span className="text-brand-ink">{p.value}</span>
              </dd>
              <p className="text-xs text-ink-muted mt-1">{p.note}</p>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}
