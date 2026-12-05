import React, { useState, useEffect, useCallback, startTransition, lazy, Suspense } from "react";
import Navbar from "./components/Navbar";
import Marquee from "./components/ui/Marquee";
import Hero from "./components/Hero";
import StaggeredSection from "./components/StaggeredSection";
import QuickContactWidget from "./components/QuickContactWidget";
import { audioManager } from "./lib/audioManager";
import { motion, AnimatePresence } from "motion/react";

const About = lazy(() => import("./components/About"));
const Services = lazy(() => import("./components/Services"));
const TemplatesShowcase = lazy(() => import("./components/TemplatesShowcase"));
const SelectedWork = lazy(() => import("./components/SelectedWork"));
const OpenSource = lazy(() => import("./components/OpenSource"));
const Process = lazy(() => import("./components/Process"));
const Pricing = lazy(() => import("./components/Pricing"));
const Technology = lazy(() => import("./components/Technology"));
const Team = lazy(() => import("./components/Team"));
const Testimonials = lazy(() => import("./components/Testimonials"));
const FAQ = lazy(() => import("./components/FAQ"));
const Contact = lazy(() => import("./components/Contact"));
const Footer = lazy(() => import("./components/Footer"));
import {
  AboutSkeleton,
  ServicesSkeleton,
  SelectedWorkSkeleton,
  ProcessSkeleton,
  TechnologySkeleton,
  TeamSkeleton,
  TestimonialsSkeleton,
  FAQSkeleton,
  ContactSkeleton,
  FooterSkeleton
} from "./components/SkeletonLoader";

export default function App() {
  const [lang, setLang] = useState<"vi" | "en">(() => {
    const saved = localStorage.getItem("three_bugs_lang");
    return (saved === "vi" || saved === "en") ? saved : "vi";
  });

  const [theme, setTheme] = useState<"dark" | "light">(() => {
    const saved = localStorage.getItem("three_bugs_theme");
    return (saved === "dark" || saved === "light") ? saved : "dark";
  });

  useEffect(() => {
    const metaThemeColor = document.querySelector('meta[name="theme-color"]');
    if (theme === "light") {
      document.documentElement.classList.add("light");
      document.documentElement.classList.remove("dark");
      if (metaThemeColor) metaThemeColor.setAttribute("content", "#F8FAFC");
    } else {
      document.documentElement.classList.add("dark");
      document.documentElement.classList.remove("light");
      if (metaThemeColor) metaThemeColor.setAttribute("content", "#090909");
    }
    localStorage.setItem("three_bugs_theme", theme);
  }, [theme]);

  const handleThemeToggle = (e?: React.MouseEvent) => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    const isMobile = typeof window !== "undefined" && window.innerWidth < 768;

    // Fast direct toggle on Mobile to bypass heavy GPU screen captures and guarantee zero lag
    if (isMobile || !(document as any).startViewTransition) {
      setTheme(nextTheme);
      if (nextTheme === "light") {
        document.documentElement.classList.add("light");
        document.documentElement.classList.remove("dark");
      } else {
        document.documentElement.classList.add("dark");
        document.documentElement.classList.remove("light");
      }
      return;
    }

    const x = e ? e.clientX : window.innerWidth / 2;
    const y = e ? e.clientY : window.innerHeight / 2;

    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const transition = (document as any).startViewTransition(() => {
      setTheme(nextTheme);
      if (nextTheme === "light") {
        document.documentElement.classList.add("light");
        document.documentElement.classList.remove("dark");
      } else {
        document.documentElement.classList.add("dark");
        document.documentElement.classList.remove("light");
      }
    });

    transition.ready.then(() => {
      const clipPath = [
        `circle(0px at ${x}px ${y}px)`,
        `circle(${endRadius}px at ${x}px ${y}px)`,
      ];
      document.documentElement.animate(
        {
          clipPath: clipPath,
        },
        {
          duration: 500,
          easing: "cubic-bezier(0.16, 1, 0.3, 1)",
          pseudoElement: "::view-transition-new(root)",
        }
      );
    });
  };

  const [isTransitioning, setIsTransitioning] = useState(false);
  // Global Interaction Sound Effects (Tactile Web Audio API feedback)
  useEffect(() => {
    const handleGlobalClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      // If clicked on an interactive element (button, link, select, role="button", .interactive class)
      const isInteractive = target.closest("a, button, select, [role='button'], .interactive");
      if (isInteractive) {
        audioManager.playPress();
      } else {
        audioManager.playClick();
      }
    };

    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      // Ignore modifier keys to prevent duplicate/annoying double triggers
      if (["Shift", "Control", "Alt", "Meta", "CapsLock", "Escape"].includes(e.key)) return;
      audioManager.playClick();
    };

    window.addEventListener("click", handleGlobalClick, { passive: true });
    window.addEventListener("keydown", handleGlobalKeyDown, { passive: true });

    return () => {
      window.removeEventListener("click", handleGlobalClick);
      window.removeEventListener("keydown", handleGlobalKeyDown);
    };
  }, []);

  // Global Keyboard Shortcuts (M: mute/unmute, L: toggle language, H: scroll to top)
  useEffect(() => {
    const handleShortcuts = (e: KeyboardEvent) => {
      // Ignore if typing in an input, textarea, select, or editable element
      const target = e.target as HTMLElement | null;
      if (target) {
        const tagName = target.tagName.toUpperCase();
        if (tagName === "INPUT" || tagName === "TEXTAREA" || target.isContentEditable || tagName === "SELECT") {
          return;
        }
      }

      // Avoid blocking default browser combinations (Ctrl+M, Cmd+L, etc.)
      if (e.ctrlKey || e.metaKey || e.altKey) return;

      const key = e.key.toLowerCase();
      if (key === "m") {
        e.preventDefault();
        audioManager.toggleHum();
      } else if (key === "l") {
        e.preventDefault();
        const nextLang = lang === "vi" ? "en" : "vi";
        handleLangChange(nextLang);
      } else if (key === "h") {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    };

    window.addEventListener("keydown", handleShortcuts);
    return () => {
      window.removeEventListener("keydown", handleShortcuts);
    };
  }, [lang, isTransitioning]);

  const handleLangChange = (newLang: "vi" | "en") => {
    if (newLang === lang || isTransitioning) return;
    
    // Begin high-end portal transition overlay
    setIsTransitioning(true);
    audioManager.playSweep();
    
    // Switch language state midway through the animation sweep (when screen is fully covered)
    setTimeout(() => {
      startTransition(() => {
        setLang(newLang);
        localStorage.setItem("three_bugs_lang", newLang);
      });

      // Keep overlay slightly longer to let layout settle, then fade out smoothly
      setTimeout(() => {
        setIsTransitioning(false);
      }, 300);
    }, 250);
  };

  // Dynamic SEO Metadata and Document Title Updates
  useEffect(() => {
    // 1. Update HTML language attribute
    document.documentElement.setAttribute("lang", lang);

    // 2. Define SEO variables based on language
    const seoData = {
      vi: {
        title: "Three Bugs Studio | Xây Dựng Hệ Thống Phần Mềm Cho Doanh Nghiệp tại TP.HCM",
        description: "Three Bugs Studio xây dựng hệ thống phần mềm đầy đủ cho từng doanh nghiệp: ứng dụng web, trang quản trị, backend, máy chủ và bảo trì sau bàn giao.",
        keywords: "xây dựng hệ thống phần mềm, phần mềm quản lý doanh nghiệp, hệ thống bán hàng, hệ thống đặt lịch, crm, erp, web app, thiết kế website, three bugs studio, tphcm"
      },
      en: {
        title: "Three Bugs Studio | Custom Business Systems & Software Engineering",
        description: "Three Bugs Studio builds complete software systems for each business: web apps, admin panels, backends, servers and aftercare. Based in Ho Chi Minh City.",
        keywords: "custom business systems, management software, sales and booking systems, crm, erp, custom software development vietnam, web app, three bugs studio"
      }
    };

    const currentSeo = seoData[lang];

    // 3. Set page title
    document.title = currentSeo.title;

    // 4. Update Meta Description
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement("meta");
      metaDesc.setAttribute("name", "description");
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute("content", currentSeo.description);

    // 5. Update Meta Keywords
    let metaKeywords = document.querySelector('meta[name="keywords"]');
    if (!metaKeywords) {
      metaKeywords = document.createElement("meta");
      metaKeywords.setAttribute("name", "keywords");
      document.head.appendChild(metaKeywords);
    }
    metaKeywords.setAttribute("content", currentSeo.keywords);

    // 6. Update Open Graph Title & Description for social sharing
    let ogTitle = document.querySelector('meta[property="og:title"]');
    if (!ogTitle) {
      ogTitle = document.createElement("meta");
      ogTitle.setAttribute("property", "og:title");
      document.head.appendChild(ogTitle);
    }
    ogTitle.setAttribute("content", currentSeo.title);

    let ogDesc = document.querySelector('meta[property="og:description"]');
    if (!ogDesc) {
      ogDesc = document.createElement("meta");
      ogDesc.setAttribute("property", "og:description");
      document.head.appendChild(ogDesc);
    }
    ogDesc.setAttribute("content", currentSeo.description);

    let ogType = document.querySelector('meta[property="og:type"]');
    if (!ogType) {
      ogType = document.createElement("meta");
      ogType.setAttribute("property", "og:type");
      document.head.appendChild(ogType);
    }
    ogType.setAttribute("content", "website");
  }, [lang]);

  const sectionAnimation = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-canvas text-ink font-sans selection:bg-brand-orange selection:text-[#090909]" id="root-app-container">

      {/* Floating Direct Consultation & Zalo Quick Connect Widget */}
      <QuickContactWidget lang={lang} theme={theme} />

      {/* Grid Alignment Matrix Overlay (subtle background layout grid lines) */}
      <div className="fixed inset-0 pointer-events-none z-0 swiss-grid opacity-[0.1]" />

      {/* Glassmorphism Navigation Bar */}
      <Navbar lang={lang} onLangChange={handleLangChange} theme={theme} onThemeToggle={handleThemeToggle} />

      {/* Elegant Fixed Left Sidebar (Swiss Alignment Rail) */}
      <aside className="hidden lg:flex fixed top-0 left-0 bottom-0 w-20 border-r border-line flex-col justify-center items-center z-30 pointer-events-none" id="swiss-alignment-aside">
        <span className="writing-mode-vertical select-none font-mono text-xs tracking-[0.3em] uppercase text-ink-muted flex items-center gap-6">
          <span>THREE BUGS STUDIO</span>
          <span className="w-px h-6 bg-line" />
          <span>{lang === "vi" ? "HỒ CHÍ MINH · VN" : "HO CHI MINH CITY · VN"}</span>
          <span className="w-px h-6 bg-line" />
          <span>EST. 2026</span>
        </span>
      </aside>

      {/* Full Orchestration flow with smooth route-like language page transitions */}
      <AnimatePresence mode="wait">
        <motion.div
          key={lang}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          id="main-transition-container"
        >
          <main className="relative z-10 lg:pl-20" id="main-content">
            
            {/* Hero Section */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.45 }}
              >
                <Hero lang={lang} />
              </motion.div>

            {/* Services ticker */}
            <Marquee
              className="border-y border-line bg-canvas py-4 font-mono text-xs uppercase tracking-[0.25em] text-ink-muted"
              items={lang === "vi"
                ? ["Hệ thống quản lý", "Bán hàng & đặt lịch", "CRM / ERP", "Backend & máy chủ", "Tích hợp AI", "Bảo trì & vận hành", "Website & mẫu từ 1,5 triệu"]
                : ["Management systems", "Sales & booking", "CRM / ERP", "Backends & servers", "AI integration", "Maintenance & operations", "Websites & templates from 1.5M VND"]}
            />

            {/* Services / Capabilities Section */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.45 }}
              >
                <StaggeredSection
                  id="app-services-section"
                  sectorCode="01"
                  sectorName={lang === "vi" ? "DỊCH VỤ" : "SERVICES"}
                  lang={lang}
                >
                  <Suspense fallback={<ServicesSkeleton lang={lang} />}>
                    <Services lang={lang} />
                  </Suspense>
                </StaggeredSection>
              </motion.div>

            {/* Selected Works Editorial Section */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.45 }}
              >
                <StaggeredSection
                  id="app-work-section"
                  sectorCode="02"
                  sectorName={lang === "vi" ? "DỰ ÁN TIÊU BIỂU" : "SELECTED WORK"}
                  lang={lang}
                >
                  <Suspense fallback={<SelectedWorkSkeleton lang={lang} />}>
                    <SelectedWork lang={lang} />
                  </Suspense>
                </StaggeredSection>
              </motion.div>

            {/* Pricing Section */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45 }}
            >
              <StaggeredSection
                id="app-pricing-section"
                sectorCode="03"
                sectorName={lang === "vi" ? "BÁO GIÁ" : "PRICING"}
                lang={lang}
              >
                <Suspense fallback={null}>
                  <Pricing lang={lang} />
                </Suspense>
              </StaggeredSection>
            </motion.div>

            {/* Ready-made templates: the budget entry point, after the systems offer and its pricing */}
              <StaggeredSection
                id="app-templates-section"
                sectorCode="04"
                sectorName={lang === "vi" ? "MẪU WEBSITE CÓ SẴN" : "READY-MADE TEMPLATES"}
                lang={lang}
              >
                <Suspense fallback={null}>
                  <TemplatesShowcase lang={lang} />
                </Suspense>
              </StaggeredSection>

            {/* Process Timeline Section */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.45 }}
              >
                <StaggeredSection
                  id="app-process-section"
                  sectorCode="05"
                  sectorName={lang === "vi" ? "QUY TRÌNH LÀM VIỆC" : "HOW WE WORK"}
                  lang={lang}
                >
                  <Suspense fallback={<ProcessSkeleton lang={lang} />}>
                    <Process lang={lang} />
                  </Suspense>
                </StaggeredSection>
              </motion.div>

            {/* Testimonials Review Slider */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.45 }}
              >
                <StaggeredSection
                  id="app-testimonials-section"
                  sectorCode="06"
                  sectorName={lang === "vi" ? "KHÁCH HÀNG NÓI GÌ" : "CLIENT REVIEWS"}
                  lang={lang}
                >
                  <Suspense fallback={<TestimonialsSkeleton lang={lang} />}>
                    <Testimonials lang={lang} />
                  </Suspense>
                </StaggeredSection>
              </motion.div>

            {/* Founders / Team Section */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.45 }}
              >
                <StaggeredSection
                  id="app-team-section"
                  sectorCode="07"
                  sectorName={lang === "vi" ? "ĐỘI NGŨ" : "THE TEAM"}
                  lang={lang}
                >
                  <Suspense fallback={<TeamSkeleton lang={lang} />}>
                    <Team lang={lang} />
                  </Suspense>
                </StaggeredSection>
              </motion.div>

            {/* About Section */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.45 }}
              >
                <StaggeredSection
                  id="app-about-section"
                  sectorCode="08"
                  sectorName={lang === "vi" ? "VỀ STUDIO" : "ABOUT THE STUDIO"}
                  lang={lang}
                >
                  <Suspense fallback={<AboutSkeleton lang={lang} />}>
                    <About lang={lang} />
                  </Suspense>
                </StaggeredSection>
              </motion.div>

            {/* Technology / System Stack Section */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.45 }}
              >
                <StaggeredSection
                  id="app-technology-section"
                  sectorCode="09"
                  sectorName={lang === "vi" ? "CÔNG NGHỆ SỬ DỤNG" : "TECH STACK"}
                  lang={lang}
                >
                  <Suspense fallback={<TechnologySkeleton lang={lang} />}>
                    <Technology lang={lang} />
                  </Suspense>
                </StaggeredSection>
              </motion.div>

            {/* Studio products: 3BCAD and 3B Infrastructure */}
              <StaggeredSection
                id="app-opensource-section"
                sectorCode="10"
                sectorName={lang === "vi" ? "SẢN PHẨM CỦA STUDIO" : "STUDIO PRODUCTS"}
                lang={lang}
              >
                <Suspense fallback={null}>
                  <OpenSource lang={lang} />
                </Suspense>
              </StaggeredSection>

            {/* FAQ Section */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.45 }}
              >
                <StaggeredSection
                  id="app-faq-section"
                  sectorCode="11"
                  sectorName={lang === "vi" ? "CÂU HỎI THƯỜNG GẶP" : "FAQ"}
                  lang={lang}
                >
                  <Suspense fallback={<FAQSkeleton lang={lang} />}>
                    <FAQ lang={lang} />
                  </Suspense>
                </StaggeredSection>
              </motion.div>

            {/* Interactive Inquiries Form Panel */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.45 }}
              >
                <StaggeredSection
                  id="app-contact-section"
                  sectorCode="12"
                  sectorName={lang === "vi" ? "LIÊN HỆ" : "CONTACT"}
                  lang={lang}
                >
                  <Suspense fallback={<ContactSkeleton lang={lang} />}>
                    <Contact lang={lang} />
                  </Suspense>
                </StaggeredSection>
              </motion.div>

          </main>

          {/* Grid Aligned Footer Section */}
          <div className="lg:pl-20" id="footer-alignment-wrapper">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.45 }}
              >
                <Suspense fallback={<FooterSkeleton lang={lang} />}>
                  <Footer lang={lang} />
                </Suspense>
              </motion.div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Cinematic Route-like Transition Curtain Overlay */}
      <AnimatePresence>
        {isTransitioning && (
          <div
            id="route-transition-overlay"
            className="fixed inset-0 z-[100] select-none overflow-hidden flex flex-col justify-between pointer-events-auto"
          >
            {/* Background Staggered Pillars */}
            <div className="absolute inset-0 flex z-0 pointer-events-none">
              <motion.div 
                className="flex-1 bg-surface border-r border-line"
                initial={{ y: "-100%" }}
                animate={{ y: "0%" }}
                exit={{ y: "100%" }}
                transition={{ duration: 0.45, ease: [0.76, 0, 0.24, 1] }}
              />
              <motion.div 
                className="flex-1 bg-canvas border-r border-line"
                initial={{ y: "-100%" }}
                animate={{ y: "0%" }}
                exit={{ y: "100%" }}
                transition={{ duration: 0.45, ease: [0.76, 0, 0.24, 1], delay: 0.05 }}
              />
              <motion.div 
                className="flex-1 bg-canvas"
                initial={{ y: "-100%" }}
                animate={{ y: "0%" }}
                exit={{ y: "100%" }}
                transition={{ duration: 0.45, ease: [0.76, 0, 0.24, 1], delay: 0.1 }}
              />
            </div>

            {/* Dynamic Content Overlay fading in over the pillars */}
            <motion.div 
              className="absolute inset-0 flex flex-col justify-between p-8 md:p-16 z-10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25, delay: 0.15 }}
            >
              {/* Background layout dots & accent glows */}
              <div className="absolute inset-0 swiss-grid opacity-20 pointer-events-none" />

              <div className="flex justify-between items-center font-mono text-xs tracking-[0.3em] text-ink-muted relative z-10">
                <span>THREE BUGS STUDIO</span>
                <span>LANG_STATE: SWITCHING</span>
              </div>

              <div className="flex flex-col items-center justify-center text-center my-auto relative z-10">
                {/* Code-Loader Animated Brackets */}
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.1, duration: 0.4 }}
                  className="code-loader mb-2 select-none"
                >
                  <span>{'{'}</span><span>{'}'}</span>
                </motion.div>
                
                <motion.h2 
                  className="font-display font-medium text-xl md:text-3xl tracking-tight text-ink-muted"
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.15, duration: 0.5 }}
                >
                  {lang === "vi" ? "ĐANG TẢI GIAO DIỆN MỚI..." : "SWITCHING LANGUAGE..."}
                </motion.h2>

                <motion.p 
                  className="font-mono text-xs tracking-widest text-brand-ink uppercase mt-3"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                >
                  {lang === "vi" ? "KHỞI TẠO HỆ THỐNG GIAO DIỆN" : "CONFIGURING INTERFACE ARCHITECTURE"}
                </motion.p>
              </div>

              <div className="flex justify-between items-end font-mono text-xs text-ink-muted relative z-10">
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-[#27C93F] rounded-full " />
                  <span>TRANSITION_PORTAL_ACTIVE</span>
                </div>
                <span>© 2026 THREE BUGS STUDIO</span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
