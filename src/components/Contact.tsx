import React, { useState, useEffect } from "react";
import { TRANSLATIONS } from "../data";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowUpRightIcon,
  CheckIcon,
  AlertCircleIcon,
  PhoneIcon,
  UserIcon,
} from "./ui/MajesticIcon";
import { SiZalo } from "react-icons/si";
import TwoTone from "./ui/TwoTone";

interface ContactProps {
  lang: "vi" | "en";
}

export default function Contact({ lang }: ContactProps) {
  const t = TRANSLATIONS[lang];

  // Selected option index: 0, 1, 2
  const [budgetIndex, setBudgetIndex] = useState<number>(1);

  const [formData, setFormData] = useState(() => {
    if (typeof window !== "undefined") {
      try {
        const draft = sessionStorage.getItem("three_bugs_contact_draft");
        if (draft) return JSON.parse(draft);
      } catch (e) {}
    }
    return {
      name: "",
      email: "",
      company: "",
      message: "",
    };
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  // Consent is never restored from the draft: the visitor must tick it on every submission
  const [consent, setConsent] = useState(false);
  const consentText =
    lang === "vi"
      ? "Tôi đồng ý để Three Bugs Studio dùng họ tên, email và nội dung trên để liên hệ, tư vấn và báo giá dự án."
      : "I agree that Three Bugs Studio may use my name, email and message above to contact me, advise on and quote my project.";
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [sendFailed, setSendFailed] = useState(false);

  // Listen for pricing plan selection events
  useEffect(() => {
    const handlePlanSelected = (e: Event) => {
      const customEvt = e as CustomEvent;
      if (customEvt && customEvt.detail) {
        const { planId, planName, badge, quoteNotice } = customEvt.detail;
        
        // Map planId to budget option
        if (planId === "phase_1_mvp") setBudgetIndex(0);
        else if (planId === "phase_2_fullstack") setBudgetIndex(1);
        else if (planId === "phase_3_enterprise") setBudgetIndex(2);
        else if (planId === "phase_maintenance") setBudgetIndex(3);

        const badgeLabel = badge ? `[${badge}]` : `[${planName}]`;

        if (planId === "phase_maintenance") {
          setFormData((prev) => ({
            ...prev,
            message: lang === "vi" 
              ? `${badgeLabel} Đăng ký tư vấn ${planName} (Chuyên viên tiếp nhận: Hoàng Đỗ - 0392.996.307)\nTôi muốn được trao đổi chi tiết về yêu cầu bảo trì / nâng cấp tính năng cho hệ thống hiện có theo hình thức tính phí theo giờ.`
              : `${badgeLabel} Registering consultation for ${planName} (Intake Lead: Hoang Do - 0392.996.307)\nI would like to discuss on-demand maintenance / feature upgrade requirements billed hourly with verified time-tracking.`
          }));
        } else {
          setFormData((prev) => ({
            ...prev,
            message: lang === "vi" 
              ? `${badgeLabel} Đăng ký tư vấn ${planName} (${quoteNotice})\nTôi muốn được trao đổi chi tiết về lộ trình 3 Phase và đặc tả hệ thống cho gói dịch vụ này.`
              : `${badgeLabel} Registering consultation for ${planName} (${quoteNotice})\nI would like technical details regarding the 3-Phase roadmap and specs for this package.`
          }));
        }
      }
    };

    window.addEventListener("select_pricing_plan", handlePlanSelected);
    return () => {
      window.removeEventListener("select_pricing_plan", handlePlanSelected);
    };
  }, [lang]);

  const budgetOptions = [
    {
      badge: lang === "vi" ? "GÓI 01" : "PLAN 01",
      title: lang === "vi" ? "Website Giới Thiệu" : "Company Website",
      quote: lang === "vi" ? "Từ 5 triệu" : "From 5M VND",
      desc: lang === "vi" ? "Thiết kế riêng trên Figma, tối đa 5 trang, giao trong 1 - 2 tuần." : "Custom Figma design, up to 5 pages, delivered in 1 - 2 weeks.",
    },
    {
      badge: lang === "vi" ? "GÓI 02" : "PLAN 02",
      title: lang === "vi" ? "Hệ Thống Bán Hàng & Đặt Lịch" : "Sales & Booking System",
      quote: lang === "vi" ? "Từ 20 triệu" : "From 20M VND",
      desc: lang === "vi" ? "Có trang quản trị, bán hàng / đặt lịch / khóa học, giao trong 3 - 6 tuần." : "Admin panel plus shop, bookings or courses, delivered in 3 - 6 weeks.",
    },
    {
      badge: lang === "vi" ? "GÓI 03" : "PLAN 03",
      title: lang === "vi" ? "Hệ Thống & App Theo Yêu Cầu" : "Custom Systems & Apps",
      quote: lang === "vi" ? "Báo giá theo yêu cầu" : "Quoted per project",
      desc: lang === "vi" ? "Web / Mobile App, CRM / ERP, tích hợp AI; bản MVP 6 - 10 tuần." : "Web / mobile apps, CRM / ERP and AI integration; MVP in 6 - 10 weeks.",
    },
    {
      badge: lang === "vi" ? "GÓI 04" : "PLAN 04",
      title: lang === "vi" ? "Bảo Trì & Nâng Cấp Theo Giờ (Hoàng Đỗ)" : "Hourly Maintenance & Upgrades (Hoang Do)",
      quote: lang === "vi" ? "Từ 300.000đ/giờ" : "From 300k VND/hour",
      desc: lang === "vi" ? "Chuyên viên Hoàng Đỗ tiếp nhận: Fix bug khẩn cấp, vá bảo mật & nâng cấp tính năng theo giờ." : "Intake by Hoang Do: On-demand hotfixes, security patching & feature upgrades billed hourly.",
    },
  ];

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) {
      newErrors.name = lang === "vi" ? "Vui lòng nhập tên của bạn" : "Name is required";
    }
    if (!formData.email.trim()) {
      newErrors.email = lang === "vi" ? "Vui lòng nhập email" : "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = lang === "vi" ? "Địa chỉ email không đúng định dạng" : "Please enter a valid email address";
    }
    if (!formData.message.trim()) {
      newErrors.message = lang === "vi" ? "Vui lòng nhập mô tả yêu cầu" : "Message details are required";
    }
    if (!consent) {
      newErrors.consent = lang === "vi" ? "Vui lòng đồng ý để chúng tôi xử lý thông tin" : "Please agree so we can process your details";
    }
    return newErrors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSendFailed(false);

    const done = () => {
      setIsSubmitted(true);
      try {
        sessionStorage.removeItem("three_bugs_contact_draft");
      } catch (e) {}
    };

    // Honeypot: people never see this field, bots fill it. Fake a success so the bot does not retry.
    const trap = (e.currentTarget as HTMLFormElement).elements.namedItem("b3_trap") as HTMLInputElement | null;
    if (trap?.value) {
      done();
      return;
    }

    setIsSubmitting(true);

    const selectedOption = budgetOptions[budgetIndex];
    const selectedBudget = `${selectedOption.badge}: ${selectedOption.title} (${selectedOption.quote})`;
    const googleScriptUrl = import.meta.env.VITE_GOOGLE_SCRIPT_URL || "";

    const payload = {
      name: formData.name,
      email: formData.email,
      company: formData.company || "Cá nhân / Doanh nghiệp",
      package: selectedBudget,
      message: formData.message,
      timestamp: new Date().toLocaleString("vi-VN"),
      // Kept with the submission so the consent can be shown later if asked
      consent: consentText,
      consentAt: new Date().toISOString()
    };

    // Only show success once the request has gone out; otherwise keep the form and offer email/Zalo.
    // shortcut: no-cors hides the script's reply, so this catches network failures and timeouts but not
    // an error inside the Apps Script; return JSON from the script and drop no-cors to catch those too.
    try {
      if (!googleScriptUrl || googleScriptUrl.includes("YOUR_SCRIPT_ID")) throw new Error("Contact endpoint not configured");
      await fetch(googleScriptUrl, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain" },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(10000),
      });
      done();
    } catch (err) {
      console.warn("Contact form send failed:", err);
      setSendFailed(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => {
      const next = { ...prev, [name]: value };
      try {
        sessionStorage.setItem("three_bugs_contact_draft", JSON.stringify(next));
      } catch (e) {}
      return next;
    });
    // Clear field-specific error as they type
    if (errors[name]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      });
    }
  };

  return (
    <section id="contact" className="py-16 md:py-20 bg-canvas border-t border-line relative">

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Left Column: Direct Call-out (Grid-Span 5) */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-8">
                <span className="font-mono text-xs uppercase tracking-[0.3em] text-brand-ink">
                  {t.contactLabel}
                </span>
                <span className="h-[1px] w-12 bg-line" />
              </div>

              <h2 className="font-display font-medium text-4xl md:text-5xl tracking-tight text-ink leading-[1.1] mb-6">
                <TwoTone text={t.contactHeading} />
              </h2>
              
              <p className="font-sans text-sm md:text-base text-ink-muted font-light leading-relaxed max-w-sm mb-8">
                {t.contactSubtitle}
              </p>
            </div>

            {/* Direct Contact details */}
            <div className="border-t border-line pt-8 space-y-6">
              
              {/* Direct Consultants Info Box */}
              <div className="p-5 sm:p-6 bg-surface/95 border border-brand-orange/30  relative overflow-hidden shadow-2xl">
                {/* Accent top gradient line */}
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-brand-orange to-transparent opacity-90" />
                
                {/* Section Header */}
                <div className="flex items-center gap-2.5 mb-4 pb-3 border-b border-line">
                  <div className="w-7 h-7  bg-brand-orange/15 text-brand-ink border border-brand-orange/30 flex items-center justify-center shrink-0 ">
                    <UserIcon size={14} className="w-3.5 h-3.5" />
                  </div>
                  <span className="font-mono text-xs tracking-widest text-brand-ink uppercase font-bold">
                    // {lang === "vi" ? "CHUYÊN VIÊN TƯ VẤN & TIẾP NHẬN DỰ ÁN" : "DIRECT PROJECT CONSULTANTS"}
                  </span>
                </div>

                <div className="flex flex-col gap-3.5">
                  {/* Consultant 1: Hoang Do */}
                  <div className="p-4 bg-canvas border border-line hover:border-brand-orange/40 rounded-sm transition-all shadow-md group/c">
                    <div className="flex items-center justify-between mb-1.5">
                      <div className="flex items-center gap-2.5">
                        <span className="w-7 h-7  bg-brand-orange/15 text-brand-ink border border-brand-orange/30 font-display font-bold text-xs flex items-center justify-center shrink-0">
                          HĐ
                        </span>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-display font-bold text-sm text-ink group-hover/c:text-brand-ink transition-colors">
                              Hoàng Đỗ
                            </span>
                            <span className="font-mono text-xs uppercase tracking-wider bg-brand-orange/10 border border-brand-orange/20 text-brand-ink px-1.5 py-0.5 rounded font-semibold">
                              {lang === "vi" ? "TƯ VẤN BÁO GIÁ" : "QUOTE INTAKE"}
                            </span>
                          </div>
                          <span className="font-mono text-xs text-ink-muted block">
                            {lang === "vi" ? "Tiếp nhận hồ sơ & Dự toán chi phí" : "Scope Assessment & Quote"}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-[repeat(auto-fit,minmax(10rem,1fr))] gap-3 mt-3 pt-3 border-t border-line">
                      <a
                        href="tel:0392996307"
                        className="btn-stacked focus-terminal inline-flex items-center justify-center gap-2 font-mono text-xs text-ink hover:text-brand-ink bg-surface hover:bg-line border border-line hover:border-brand-orange/40 py-2.5 px-3 rounded-sm transition-all shadow-sm active:scale-95 group/btn"
                        title="Gọi Hoàng Đỗ: 0392.996.307"
                      >
                        <PhoneIcon size={12} className="w-3 h-3 text-brand-ink shrink-0 transition-transform group-hover/btn:scale-110" />
                        <span className="font-bold tracking-tight">0392.996.307</span>
                      </a>
                      <a
                        href="https://zalo.me/0392996307"
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center justify-center gap-2 font-mono text-xs font-bold btn-stacked focus-terminal bg-ink text-canvas hover:opacity-90 py-2.5 px-3 rounded-sm   transition-all active:scale-95"
                      >
                        <SiZalo className="w-3.5 h-3.5 shrink-0" />
                        <span>Chat Zalo</span>
                      </a>
                    </div>
                  </div>

                  {/* Consultant 2: Minh Duc */}
                  <div className="p-4 bg-canvas border border-line hover:border-brand-orange/40 rounded-sm transition-all shadow-md group/c">
                    <div className="flex items-center justify-between mb-1.5">
                      <div className="flex items-center gap-2.5">
                        <span className="w-7 h-7  bg-brand-orange/15 text-brand-ink border border-brand-orange/30 font-display font-bold text-xs flex items-center justify-center shrink-0">
                          MĐ
                        </span>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-display font-bold text-sm text-ink group-hover/c:text-brand-ink transition-colors">
                              Minh Đức
                            </span>
                            <span className="font-mono text-xs uppercase tracking-wider bg-brand-orange/10 border border-brand-orange/20 text-brand-ink px-1.5 py-0.5 rounded font-semibold">
                              {lang === "vi" ? "TƯ VẤN KỸ THUẬT" : "TECH ARCHITECT"}
                            </span>
                          </div>
                          <span className="font-mono text-xs text-ink-muted block">
                            {lang === "vi" ? "Tư vấn công nghệ & Lộ trình 3 Phase" : "Architecture & 3-Phase Roadmap"}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-[repeat(auto-fit,minmax(10rem,1fr))] gap-3 mt-3 pt-3 border-t border-line">
                      <a
                        href="tel:0867474204"
                        className="btn-stacked focus-terminal inline-flex items-center justify-center gap-2 font-mono text-xs text-ink hover:text-brand-ink bg-surface hover:bg-line border border-line hover:border-brand-orange/40 py-2.5 px-3 rounded-sm transition-all shadow-sm active:scale-95 group/btn"
                        title="Gọi Minh Đức: 0867.474.204"
                      >
                        <PhoneIcon size={12} className="w-3 h-3 text-brand-ink shrink-0 transition-transform group-hover/btn:scale-110" />
                        <span className="font-bold tracking-tight">0867.474.204</span>
                      </a>
                      <a
                        href="https://zalo.me/0867474204"
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center justify-center gap-2 font-mono text-xs font-bold btn-stacked focus-terminal bg-ink text-canvas hover:opacity-90 py-2.5 px-3 rounded-sm   transition-all active:scale-95"
                      >
                        <SiZalo className="w-3.5 h-3.5 shrink-0" />
                        <span>Chat Zalo</span>
                      </a>
                    </div>
                  </div>

                  {/* Consultant 3: Do Khang */}
                  <div className="p-4 bg-canvas border border-line hover:border-brand-orange/40 rounded-sm transition-all shadow-md group/c">
                    <div className="flex items-center justify-between mb-1.5">
                      <div className="flex items-center gap-2.5">
                        <span className="w-7 h-7  bg-brand-orange/15 text-brand-ink border border-brand-orange/30 font-display font-bold text-xs flex items-center justify-center shrink-0">
                          ĐK
                        </span>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-display font-bold text-sm text-ink group-hover/c:text-brand-ink transition-colors">
                              Đỗ Khang
                            </span>
                            <span className="font-mono text-xs uppercase tracking-wider bg-brand-orange/10 border border-brand-orange/20 text-brand-ink px-1.5 py-0.5 rounded font-semibold">
                              {lang === "vi" ? "CHĂM SÓC KHÁCH HÀNG" : "CLIENT CARE"}
                            </span>
                          </div>
                          <span className="font-mono text-xs text-ink-muted block">
                            {lang === "vi" ? "Tiếp nhận yêu cầu & Đồng hành dự án" : "Request Intake & Project Follow-up"}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-[repeat(auto-fit,minmax(10rem,1fr))] gap-3 mt-3 pt-3 border-t border-line">
                      <a
                        href="tel:0359708826"
                        className="btn-stacked focus-terminal inline-flex items-center justify-center gap-2 font-mono text-xs text-ink hover:text-brand-ink bg-surface hover:bg-line border border-line hover:border-brand-orange/40 py-2.5 px-3 rounded-sm transition-all shadow-sm active:scale-95 group/btn"
                        title="Gọi Đỗ Khang: 0359.708.826"
                      >
                        <PhoneIcon size={12} className="w-3 h-3 text-brand-ink shrink-0 transition-transform group-hover/btn:scale-110" />
                        <span className="font-bold tracking-tight">0359.708.826</span>
                      </a>
                      <a
                        href="https://zalo.me/0359708826"
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center justify-center gap-2 font-mono text-xs font-bold btn-stacked focus-terminal bg-ink text-canvas hover:opacity-90 py-2.5 px-3 rounded-sm   transition-all active:scale-95"
                      >
                        <SiZalo className="w-3.5 h-3.5 shrink-0" />
                        <span>Chat Zalo</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Email & Operating model */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                <div className="p-3.5 bg-canvas border border-line rounded-sm">
                  <span className="font-mono text-xs tracking-widest text-brand-ink uppercase block mb-1">
                    STUDIO INBOX
                  </span>
                  <a href="mailto:threebugstudio@gmail.com" className="font-sans text-xs text-ink hover:text-brand-ink transition-colors interactive break-all font-medium">
                    threebugstudio@gmail.com
                  </a>
                </div>
                <div className="p-3.5 bg-canvas border border-line rounded-sm">
                  <span className="font-mono text-xs tracking-widest text-ink-muted uppercase block mb-1">
                    OPERATING MODEL
                  </span>
                  <span className="font-sans text-xs text-ink tracking-wide block font-medium">
                    100% REMOTE
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form Panel (Grid-Span 7) */}
          <div className="lg:col-span-7">
            <div className="bg-surface/30 border border-line p-8 md:p-10 rounded-sm hover:border-white/10 transition-all duration-300 relative">
              
              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <motion.form
                    key="contact-form"
                    onSubmit={handleSubmit}
                    className="flex flex-col gap-6"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    noValidate
                  >
                    {/* Honeypot: off-screen and out of the tab order, so only bots fill it. The name avoids
                        anything browser autofill recognises (website, url, phone...), or real visitors would trip it. */}
                    <div aria-hidden="true" className="absolute -left-[9999px] w-px h-px overflow-hidden">
                      <label htmlFor="b3-trap-input">Leave this field empty</label>
                      <input id="b3-trap-input" type="text" name="b3_trap" tabIndex={-1} autoComplete="off" defaultValue="" />
                    </div>
                    {/* Grid Inputs: Name & Company */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="name-input" className="font-mono text-xs tracking-widest text-ink-muted uppercase block mb-2">
                          {t.contactFieldName} <span className="text-brand-ink">*</span>
                        </label>
                        <input
                          id="name-input"
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          aria-invalid={errors.name ? "true" : "false"}
                          aria-describedby={errors.name ? "name-error" : undefined}
                          className={`w-full bg-canvas/80 border px-4 py-3 text-sm text-ink rounded-sm focus:outline-none focus:ring-1 focus:ring-brand-orange/50 transition-all ${
                            errors.name ? "border-red-500/50 focus:border-red-500 focus:ring-red-500/30" : "border-line focus:border-brand-orange focus:bg-surface"
                          }`}
                          placeholder="Alex Mercer"
                        />
                        {errors.name && (
                          <span id="name-error" className="font-mono text-xs text-red-500 mt-1 flex items-center gap-1">
                            <AlertCircleIcon size={14} className="w-3.5 h-3.5" /> {errors.name}
                          </span>
                        )}
                      </div>

                      <div>
                        <label htmlFor="company-input" className="font-mono text-xs tracking-widest text-ink-muted uppercase block mb-2">
                          {t.contactFieldCompany}
                        </label>
                        <input
                          id="company-input"
                          type="text"
                          name="company"
                          value={formData.company}
                          onChange={handleInputChange}
                          className="w-full bg-canvas/80 border border-line focus:border-brand-orange focus:ring-1 focus:ring-brand-orange/50 focus:bg-surface px-4 py-3 text-sm text-ink rounded-sm focus:outline-none transition-all"
                          placeholder="MetaLabs Inc."
                        />
                      </div>
                    </div>

                    {/* Email Input */}
                    <div>
                      <label htmlFor="email-input" className="font-mono text-xs tracking-widest text-ink-muted uppercase block mb-2">
                        {t.contactFieldEmail} <span className="text-brand-ink">*</span>
                      </label>
                      <input
                        id="email-input"
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        aria-invalid={errors.email ? "true" : "false"}
                        aria-describedby={errors.email ? "email-error" : undefined}
                        className={`w-full bg-canvas/80 border px-4 py-3 text-sm text-ink rounded-sm focus:outline-none focus:ring-1 focus:ring-brand-orange/50 transition-all ${
                          errors.email ? "border-red-500/50 focus:border-red-500 focus:ring-red-500/30" : "border-line focus:border-brand-orange focus:bg-surface"
                        }`}
                        placeholder="alex@metalabs.com"
                      />
                      {errors.email && (
                        <span id="email-error" className="font-mono text-xs text-red-500 mt-1 flex items-center gap-1">
                          <AlertCircleIcon size={14} className="w-3.5 h-3.5" /> {errors.email}
                        </span>
                      )}
                    </div>



                    {/* Budget Options Selector */}
                    <div>
                      <label className="font-mono text-xs tracking-widest text-ink-muted uppercase block mb-3">
                        {t.contactFieldBudget}
                      </label>

                      {/* Displaying Options with clean full-width cards and checkmark indicators */}
                      <div className="flex flex-col gap-3 mb-2">
                        {budgetOptions.map((opt, oIdx) => {
                          const isSelected = budgetIndex === oIdx;

                          return (
                            <button
                              key={oIdx}
                              type="button"
                              onClick={() => setBudgetIndex(oIdx)}
                              className={`w-full text-left p-3.5 md:p-4 border rounded-sm transition-all focus:outline-none flex items-center justify-between gap-3 cursor-pointer ${
                                isSelected
                                  ? "bg-brand-orange/15 border-brand-orange text-brand-ink "
                                  : "bg-canvas/60 border-line text-ink-muted hover:border-white/20 hover:text-ink"
                              }`}
                            >
                              <div className="flex items-center gap-3 min-w-0 flex-1">
                                <span className={`font-mono text-xs font-bold px-2 py-0.5 rounded-xs shrink-0 tracking-wider ${
                                  isSelected ? "bg-brand-orange text-black" : "bg-line text-ink-muted"
                                }`}>
                                  {opt.badge}
                                </span>
                                <div className="flex flex-col min-w-0">
                                  <span className={`font-sans text-xs md:text-sm font-semibold leading-snug break-words ${
                                    isSelected ? "text-ink" : "text-ink-muted"
                                  }`}>
                                    {opt.title}
                                  </span>
                                  <span className="font-mono text-xs text-brand-ink font-medium tracking-wide mt-0.5">
                                    {opt.quote} • <span className="text-ink-muted font-normal">{opt.desc}</span>
                                  </span>
                                </div>
                              </div>

                              <div className={`w-5 h-5  border flex items-center justify-center shrink-0 transition-colors ${
                                isSelected ? "border-brand-orange bg-brand-orange text-black" : "border-line bg-transparent text-transparent"
                              }`}>
                                <CheckIcon size={10} className="w-2.5 h-2.5" />
                              </div>
                            </button>
                          );
                        })}
                      </div>

                      <span className="font-mono text-xs text-ink-muted tracking-wide mt-1.5 block">
                        * {lang === "vi" 
                          ? "Three Bugs Studio tiếp nhận yêu cầu và chủ động liên hệ gửi bảng báo giá tối ưu theo quy mô dự án." 
                          : "Three Bugs Studio will consult and provide a tailored quote matching your project scope."}
                      </span>
                    </div>

                    {/* Project details / Message input */}
                    <div>
                      <label htmlFor="message-input" className="font-mono text-xs tracking-widest text-ink-muted uppercase block mb-2">
                        {t.contactFieldMessage} <span className="text-brand-ink">*</span>
                      </label>
                      <textarea
                        id="message-input"
                        name="message"
                        rows={4}
                        value={formData.message}
                        onChange={handleInputChange}
                        aria-invalid={errors.message ? "true" : "false"}
                        aria-describedby={errors.message ? "message-error" : undefined}
                        className={`w-full bg-canvas/80 border px-4 py-3 text-sm text-ink rounded-sm focus:outline-none focus:ring-1 focus:ring-brand-orange/50 transition-all resize-none ${
                          errors.message ? "border-red-500/50 focus:border-red-500 focus:ring-red-500/30" : "border-line focus:border-brand-orange focus:bg-surface"
                        }`}
                        placeholder={
                          lang === "vi"
                            ? "Vui lòng mô tả chi tiết chức năng sản phẩm, ngăn xếp công nghệ mong muốn, tiến độ bàn giao..."
                            : "Please describe the product functionality, target stack, timelines, and main challenges..."
                        }
                      />
                      {errors.message && (
                        <span id="message-error" className="font-mono text-xs text-red-500 mt-1 flex items-center gap-1">
                          <AlertCircleIcon size={14} className="w-3.5 h-3.5" /> {errors.message}
                        </span>
                      )}
                    </div>

                    {/* Consent: unticked by default, required before sending */}
                    <div>
                      <div className="flex items-start gap-3">
                        <input
                          id="consent-input"
                          type="checkbox"
                          checked={consent}
                          onChange={(e) => {
                            setConsent(e.target.checked);
                            if (errors.consent) {
                              setErrors(({ consent: _, ...rest }) => rest);
                            }
                          }}
                          aria-invalid={errors.consent ? "true" : "false"}
                          aria-describedby={errors.consent ? "consent-error" : undefined}
                          className="mt-0.5 w-4 h-4 shrink-0 accent-[#FF6A00] cursor-pointer"
                        />
                        <p className="text-xs text-ink-muted leading-relaxed">
                          <label htmlFor="consent-input" className="cursor-pointer">{consentText}</label>{" "}
                          <button
                            type="button"
                            onClick={() => window.dispatchEvent(new Event("three_bugs_open_privacy"))}
                            className="text-brand-ink underline underline-offset-2 hover:text-ink transition-colors cursor-pointer"
                          >
                            {lang === "vi" ? "Xem chính sách bảo mật" : "Read the privacy policy"}
                          </button>
                        </p>
                      </div>
                      {errors.consent && (
                        <span id="consent-error" className="font-mono text-xs text-red-500 mt-1 flex items-center gap-1">
                          <AlertCircleIcon size={14} className="w-3.5 h-3.5" /> {errors.consent}
                        </span>
                      )}
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="btn-stacked w-full mt-4 font-mono text-xs uppercase tracking-widest px-8 py-4 bg-ink hover:opacity-90 text-canvas font-semibold rounded-sm inline-flex items-center justify-center gap-2 transition-all relative overflow-hidden group disabled:opacity-50 interactive focus-terminal outline-none active:scale-[0.99] shadow-xl "
                    >
                      {isSubmitting ? (
                        <span className="flex items-center gap-2">
                          <svg className="animate-spin -ml-1 mr-3 h-4 w-4 text-canvas" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                          {t.contactSendingBtn}
                        </span>
                      ) : (
                        <>
                          {t.contactSendBtn}
                          <ArrowUpRightIcon size={16} className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform text-brand-ink" />
                        </>
                      )}
                    </button>

                    {sendFailed && (
                      <p role="alert" className="font-mono text-xs text-red-500 -mt-2 flex items-start gap-1.5 leading-relaxed">
                        <AlertCircleIcon size={14} className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                        <span>
                          {lang === "vi" ? "Chưa gửi được yêu cầu. Bạn thử lại, hoặc gửi qua " : "Your request did not go through. Try again, or reach us at "}
                          <a href="mailto:threebugstudio@gmail.com" className="underline underline-offset-2 hover:text-ink">threebugstudio@gmail.com</a>
                          {lang === "vi" ? " hoặc " : " or "}
                          <a href="https://zalo.me/0392996307" target="_blank" rel="noreferrer" className="underline underline-offset-2 hover:text-ink">Zalo</a>.
                        </span>
                      </p>
                    )}
                  </motion.form>
                ) : (
                  <motion.div
                    key="contact-success"
                    className="flex flex-col items-center text-center py-12"
                    initial={{ scale: 0.95, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.5 }}
                    id="contact-success-panel"
                  >
                    <div className="w-16 h-16  bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 flex items-center justify-center mb-6">
                      <CheckIcon size={24} className="w-6 h-6 stroke-[3]" />
                    </div>

                    <h3 className="font-display font-medium text-2xl text-ink mb-4">
                      {t.contactSuccessTitle}
                    </h3>

                    <p className="font-sans text-xs md:text-sm text-ink-muted font-light leading-relaxed max-w-sm mb-8">
                      {t.contactSuccessMessage}
                    </p>

                    <div className="p-4 bg-canvas/40 border border-line rounded-sm w-full max-w-xs text-left mb-8">
                      <span className="font-mono text-xs text-ink-muted uppercase block mb-2">
                        {lang === "vi" ? "TIẾN TRÌNH TIẾP THEO" : "WHAT HAPPENS NEXT"}
                      </span>
                      <ul className="flex flex-col gap-2 font-sans text-xs text-ink font-light">
                        <li className="flex items-center gap-2">
                          <span className="w-1 h-1 bg-brand-orange " />
                          {lang === "vi" ? "Xem xét cấu trúc tham số hệ thống." : "Reviewing system architecture parameters."}
                        </li>
                        <li className="flex items-center gap-2">
                          <span className="w-1 h-1 bg-brand-orange " />
                          {lang === "vi" ? "Phân tích ngân sách và tối ưu hóa giải pháp." : "Analyzing budget allocation options."}
                        </li>
                        <li className="flex items-center gap-2">
                          <span className="w-1 h-1 bg-brand-orange " />
                          {lang === "vi" ? "Phản hồi trong vòng 4 giờ làm việc." : "Response within 4 working hours."}
                        </li>
                      </ul>
                    </div>

                    <button
                      onClick={() => {
                        setFormData({
                          name: "",
                          email: "",
                          company: "",
                          message: "",
                        });
                        setBudgetIndex(1);
                        setIsSubmitted(false);
                      }}
                      className="font-mono text-xs uppercase tracking-widest px-6 py-2.5 bg-transparent border border-line hover:border-brand-orange/50 text-ink-muted hover:text-ink transition-colors rounded-sm interactive"
                    >
                      {lang === "vi" ? "Gửi một yêu cầu khác" : "Transmit another form"}
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
