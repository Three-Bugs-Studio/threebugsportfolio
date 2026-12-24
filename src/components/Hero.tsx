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

const MODULES = {
  vi: ["Bán hàng", "Đặt lịch", "Khách hàng", "Báo cáo", "Phân quyền"],
  en: ["Sales", "Booking", "Customers", "Reports", "Access"],
};

// Decorative admin-panel sketch: shows what "a full system" means. No client data.
function SystemMock({ lang }: { lang: "vi" | "en" }) {
  const bars = [38, 62, 45, 80, 58, 92, 70];
  return (
    <div
      aria-hidden="true"
      className="border border-line bg-canvas shadow-[0_0_0_1px_rgba(255,106,0,0.12),0_30px_80px_-30px_rgba(255,106,0,0.35)]"
    >
      <div className="flex items-center gap-2 border-b border-line px-4 py-3 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted">
        <span className="size-2 rounded-full bg-brand-orange" />
        <span className="size-2 rounded-full bg-line" />
        <span className="size-2 rounded-full bg-line" />
        <span className="ml-2">admin.3b / {lang === "vi" ? "bảng điều khiển" : "dashboard"}</span>
      </div>
      <div className="grid grid-cols-[8.5rem_1fr]">
        <ul className="border-r border-line p-3 space-y-1 font-mono text-[11px] uppercase tracking-wider text-ink-muted">
          {MODULES[lang].map((m, i) => (
            <li key={m} className={"px-2 py-1.5 " + (i === 0 ? "bg-brand-orange text-[#090909] font-semibold" : "")}>
              {m}
            </li>
          ))}
        </ul>
        <div className="p-4 space-y-4">
          <div className="flex items-end gap-1.5 h-24">
            {bars.map((h, i) => (
              <span
                key={i}
                style={{ height: h + "%" }}
                className={"flex-1 " + (i === 5 ? "bg-brand-orange" : "bg-ink/15")}
              />
            ))}
          </div>
          <ul className="space-y-2 font-mono text-[11px] text-ink-muted">
            {[lang === "vi" ? "Đơn hàng mới" : "New order", lang === "vi" ? "Lịch hẹn xác nhận" : "Booking confirmed", lang === "vi" ? "Sao lưu dữ liệu" : "Backup complete"].map((row) => (
              <li key={row} className="flex items-center justify-between border-t border-line pt-2">
                <span>{row}</span>
                <span className="text-brand-ink">OK</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="border-t border-line px-4 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted">
        {lang === "vi" ? "Giao diện minh họa" : "Illustrative interface"}
      </p>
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
          <SystemMock lang={lang} />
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
