import React, { useEffect, useState } from "react";
import Logo from "./Logo";
import { TRANSLATIONS } from "../data";
import { ArrowUpIcon, CloseIcon } from "./ui/MajesticIcon";
import { motion, AnimatePresence } from "motion/react";

interface FooterProps {
  lang: "vi" | "en";
}

// [heading, body] pairs. Keep this in step with what Contact.tsx actually sends and where.
const PRIVACY = {
  vi: [
    ["Dữ liệu thu thập", "Khi bạn gửi form liên hệ: họ tên, email, tên công ty (nếu có), gói dịch vụ quan tâm và nội dung yêu cầu. Vui lòng không nhập thông tin nhạy cảm như số tài khoản ngân hàng hay số CCCD vào form."],
    ["Mục đích", "Chỉ dùng để trả lời yêu cầu, tư vấn và báo giá dự án. Chúng tôi không bán dữ liệu và không chia sẻ cho bên khác để quảng cáo."],
    ["Nơi lưu và bên xử lý", "Nội dung form được gửi qua Google Apps Script và lưu trong tài khoản Google của studio. Website chạy trên hạ tầng của Vercel. Máy chủ của Google và Vercel đặt ở nước ngoài, nên dữ liệu của bạn được xử lý ngoài Việt Nam."],
    ["Thống kê truy cập", "Chúng tôi dùng Vercel Web Analytics để đếm lượt xem trang. Công cụ này không dùng cookie và không ghi nhận tên hay email của bạn. Vercel có thể ghi nhật ký kỹ thuật như địa chỉ IP để vận hành và bảo vệ website. Website không dùng công cụ quảng cáo hay theo dõi nào khác."],
    ["Lưu trên trình duyệt", "Lựa chọn giao diện, ngôn ngữ, âm thanh và bản nháp form được lưu ngay trên trình duyệt của bạn, không gửi về studio. Bản nháp tự xóa khi bạn gửi form hoặc đóng tab."],
    ["Zalo và email", "Khi bạn bấm nút Zalo hoặc email, cuộc trò chuyện diễn ra trên Zalo hoặc dịch vụ email bạn dùng, theo chính sách của các dịch vụ đó."],
    ["Thời gian lưu", "Tối đa 24 tháng kể từ lần trao đổi cuối nếu hai bên không ký hợp đồng. Nếu có hợp đồng, dữ liệu được lưu theo thời hạn hợp đồng và quy định về lưu trữ hồ sơ. Bạn có thể yêu cầu xóa sớm hơn bất cứ lúc nào."],
    ["Quyền của bạn", "Bạn có quyền được biết, xem, chỉnh sửa, yêu cầu xóa dữ liệu, rút lại sự đồng ý, hạn chế hoặc phản đối việc xử lý, và khiếu nại. Gửi yêu cầu tới threebugstudio@gmail.com. Chúng tôi phản hồi trong 2 ngày làm việc; hoàn tất việc xem hoặc chỉnh sửa trong 10 ngày, rút đồng ý trong 15 ngày và xóa dữ liệu trong 20 ngày."],
  ],
  en: [
    ["What we collect", "When you send the contact form: your name, email, company (optional), the plan you are interested in and your message. Please do not enter sensitive details such as bank account or ID numbers."],
    ["Why", "Only to reply to your enquiry, advise on and quote your project. We do not sell your data or share it with anyone for advertising."],
    ["Where it is stored", "Form submissions are sent through Google Apps Script and stored in the studio's Google account. The website runs on Vercel. Google and Vercel servers are outside Vietnam, so your data is processed abroad."],
    ["Visitor statistics", "We use Vercel Web Analytics to count page views. It does not use cookies and does not record your name or email. Vercel may keep technical logs such as IP addresses to run and protect the site. The site uses no other advertising or tracking tools."],
    ["Stored in your browser", "Your theme, language and sound choices and your form draft are kept in your own browser and are not sent to us. The draft is cleared when you send the form or close the tab."],
    ["Zalo and email", "If you use the Zalo or email buttons, the conversation happens on Zalo or your email service under their own policies."],
    ["How long we keep it", "Up to 24 months after our last exchange if no contract is signed. If we sign a contract, data is kept for the contract term and as record-keeping rules require. You can ask us to delete it sooner at any time."],
    ["Your rights", "You can ask to know about, see, correct or delete your data, withdraw consent, restrict or object to processing, and complain. Email threebugstudio@gmail.com. We reply within 2 working days and complete access or correction within 10 days, consent withdrawal within 15 days and deletion within 20 days."],
  ],
};

type FooterLink = { label: string; href: string; section?: string; external?: boolean };

const clock = (timeZone: string) =>
  new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", timeZone });

const EMAIL = "threebugstudio@gmail.com";

export default function Footer({ lang }: FooterProps) {
  const t = TRANSLATIONS[lang];
  const vi = lang === "vi";
  const [times, setTimes] = useState({ hcmc: clock("Asia/Ho_Chi_Minh"), utc: clock("UTC") });
  const [isTermsOpen, setIsTermsOpen] = useState(false);

  // The contact form's consent line opens this modal
  useEffect(() => {
    const open = () => setIsTermsOpen(true);
    window.addEventListener("three_bugs_open_privacy", open);
    return () => window.removeEventListener("three_bugs_open_privacy", open);
  }, []);

  useEffect(() => {
    const id = setInterval(() => setTimes({ hcmc: clock("Asia/Ho_Chi_Minh"), utc: clock("UTC") }), 30_000);
    return () => clearInterval(id);
  }, []);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const el = document.getElementById(targetId);
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 80, behavior: "smooth" });
  };

  const columns: { title: string; links: FooterLink[] }[] = [
    {
      title: vi ? "Sản phẩm" : "Products",
      links: [
        { label: vi ? "Hệ thống theo yêu cầu" : "Custom systems", href: "#app-services-section", section: "app-services-section" },
        { label: "Workspace", href: "#workspace", section: "workspace" },
        { label: "3BCAD", href: "#app-opensource-section", section: "app-opensource-section" },
        { label: "3B Infrastructure", href: "#open-source-3binfrastructure", section: "open-source-3binfrastructure" },
        { label: vi ? "Mẫu website" : "Website templates", href: "/templates" },
      ],
    },
    {
      title: vi ? "Tài nguyên" : "Resources",
      links: [
        { label: vi ? "Dự án tiêu biểu" : "Selected work", href: "#app-work-section", section: "app-work-section" },
        { label: vi ? "Quy trình" : "Process", href: "#app-process-section", section: "app-process-section" },
        { label: vi ? "Bảng giá" : "Pricing", href: "#app-pricing-section", section: "app-pricing-section" },
        { label: vi ? "Câu hỏi thường gặp" : "FAQ", href: "#app-faq-section", section: "app-faq-section" },
      ],
    },
    {
      title: vi ? "Studio" : "Company",
      links: [
        { label: vi ? "Giới thiệu" : "About", href: "#app-about-section", section: "app-about-section" },
        { label: vi ? "Đội ngũ" : "Team", href: "#app-team-section", section: "app-team-section" },
        { label: vi ? "Liên hệ" : "Contact", href: "#app-contact-section", section: "app-contact-section" },
      ],
    },
    {
      title: vi ? "Mạng xã hội" : "Socials",
      links: [
        { label: "GitHub", href: "https://github.com/Three-Bugs-Studio", external: true },
        { label: "LinkedIn", href: "https://www.linkedin.com/company/three-bugs-studio", external: true },
        { label: "Facebook", href: "https://www.facebook.com/profile.php?id=61595572553695&locale=vi_VN", external: true },
        { label: "TikTok", href: "https://www.tiktok.com/@threebugsstudio", external: true },
        { label: "Instagram", href: "https://www.instagram.com/threebugstudio/", external: true },
        { label: "Discord", href: "https://discord.gg/WDfhFdtqwv", external: true },
      ],
    },
  ];

  const linkCls = "text-sm text-ink-muted hover:text-ink transition-colors focus-terminal";

  return (
    <footer className="bg-canvas border-t border-line pt-14 md:pt-20 overflow-hidden" id="main-footer">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8">
          {/* Left: mark, promise, one way to start */}
          <div className="lg:col-span-5 flex flex-col items-start gap-8" id="footer-logo-brand">
            <Logo wordmark className="h-10 md:h-12" />
            <p className="font-display font-medium text-3xl md:text-4xl tracking-tight text-ink leading-[1.15] max-w-md [text-wrap:balance]">
              {vi ? "Một hệ thống trọn gói, từ ý tưởng đến vận hành." : "One complete system, from idea to operation."}
            </p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md">
              <a
                href={`mailto:${EMAIL}`}
                className="flex-1 min-w-0 truncate rounded-full border border-ink/70 px-5 py-3 text-sm text-ink-muted hover:text-ink hover:border-ink transition-colors focus-terminal"
              >
                {EMAIL}
              </a>
              <a
                href="#app-contact-section"
                onClick={(e) => scrollToSection(e, "app-contact-section")}
                className="rounded-full border border-ink/70 bg-ink px-6 py-3 text-sm text-canvas text-center hover:bg-brand-orange hover:border-brand-orange hover:text-[#090909] transition-colors focus-terminal"
              >
                {vi ? "Gửi yêu cầu dự án" : "Start a project"}
              </a>
            </div>
          </div>

          {/* Right: place and time, then link columns */}
          <div className="lg:col-span-7 flex flex-col gap-10 md:gap-14">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-3 font-mono text-xs uppercase tracking-[0.18em] text-ink">
              <div className="md:col-span-2">
                <div>{vi ? "TP. Hồ Chí Minh, VN" : "Ho Chi Minh City, VN"}</div>
                <div className="mt-3 tabular-nums">{times.hcmc}</div>
              </div>
              <div>
                <div>UTC</div>
                <div className="mt-3 tabular-nums">{times.utc}</div>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-10">
              {columns.map((col) => (
                <nav key={col.title} aria-label={col.title} className="flex flex-col gap-4">
                  <h3 className="text-sm text-ink">{col.title}</h3>
                  <ul className="flex flex-col gap-2.5">
                    {col.links.map((l) => (
                      <li key={l.label}>
                        <a
                          href={l.href}
                          {...(l.external ? { target: "_blank", rel: "noreferrer" } : {})}
                          onClick={l.section ? (e) => scrollToSection(e, l.section!) : undefined}
                          className={linkCls}
                        >
                          {l.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              ))}
            </div>
          </div>
        </div>

        {/* Oversized wordmark, the signature of the reference footer */}
        <div
          aria-hidden="true"
          className="mt-16 md:mt-24 font-display font-semibold text-ink leading-[0.8] tracking-[-0.05em] whitespace-nowrap select-none text-[20vw] lg:text-[17vw] xl:text-[14.5rem] -mx-1"
        >
          Three Bugs
        </div>

        <div className="mt-8 py-6 border-t border-line flex flex-col lg:flex-row items-center justify-between gap-4 font-mono text-xs tracking-wider text-ink-muted uppercase">
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-4 gap-y-2 text-center lg:text-left">
            <span>{t.footerCopyright}</span>
            <span className="hidden md:inline text-line">|</span>
            {/* Owner contact: the studio is not a registered business yet, so there is no tax ID to show */}
            <span className="normal-case">TP. Hồ Chí Minh · {EMAIL} · 0392.996.307</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
            <button onClick={() => setIsTermsOpen(true)} className="whitespace-nowrap hover:text-brand-ink transition-colors cursor-pointer font-mono text-xs uppercase focus-terminal">
              {vi ? "Bảo mật & Điều khoản" : "Privacy & Terms"}
            </button>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="whitespace-nowrap flex items-center gap-2 hover:text-brand-ink text-ink transition-colors cursor-pointer border border-line px-3.5 py-2 rounded-sm bg-surface/50 focus-terminal"
              aria-label="Scroll to top"
              id="scroll-to-top-btn"
            >
              <span>{t.footerBackToTop}</span>
              <ArrowUpIcon size={12} className="w-3 h-3 text-brand-ink" />
            </button>
          </div>
        </div>
      </div>

      {/* Privacy Policy & Terms of Service Modal */}
      <AnimatePresence>
        {isTermsOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsTermsOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-2xl bg-surface border border-line rounded-sm p-6 md:p-8 shadow-2xl z-10 flex flex-col max-h-[85vh] overflow-y-auto"
            >
              {/* Close Button */}
              <button
                onClick={() => setIsTermsOpen(false)}
                className="absolute top-4 right-4 text-ink-muted hover:text-ink transition-colors p-1 cursor-pointer"
                aria-label="Close modal"
              >
                <CloseIcon size={20} className="w-5 h-5" />
              </button>

              {/* Title */}
              <h3 className="font-display font-medium text-xl md:text-2xl text-ink mb-6 border-b border-line pb-4">
                {lang === "vi" ? "Chính sách Bảo mật & Điều khoản" : "Privacy Policy & Terms"}
              </h3>

              {/* Scrollable Document Content */}
              <div className="space-y-6 text-left font-sans text-xs text-ink-muted leading-relaxed">
                {/* 1. Privacy Section */}
                <section className="space-y-2">
                  <h4 className="font-mono text-xs text-brand-ink uppercase tracking-wider font-semibold">
                    {lang === "vi" ? "1. CHÍNH SÁCH BẢO MẬT (PRIVACY POLICY)" : "1. PRIVACY POLICY"}
                  </h4>
                  <ul className="space-y-2">
                    {PRIVACY[lang].map(([heading, body]) => (
                      <li key={heading}>
                        <strong className="font-semibold text-ink-muted">{heading}:</strong> {body}
                      </li>
                    ))}
                  </ul>
                  <p>{lang === "vi" ? "Cập nhật: 03/11/2026." : "Last updated: 3 November 2026."}</p>
                </section>

                {/* 2. Terms Section */}
                <section className="space-y-2">
                  <h4 className="font-mono text-xs text-brand-ink uppercase tracking-wider font-semibold">
                    {lang === "vi" ? "2. ĐIỀU KHOẢN SỬ DỤNG (TERMS OF SERVICE)" : "2. TERMS OF SERVICE"}
                  </h4>
                  <p>
                    {lang === "vi"
                      ? "Mọi nội dung, hình ảnh thiết kế giao diện và mã nguồn hiển thị trên trang web này đều thuộc bản quyền sở hữu của Three Bugs Studio. Nghiêm cấm mọi hành vi sao chép, sao chép cấu trúc hoặc tái sử dụng tài nguyên của studio cho mục đích thương mại khi chưa có sự đồng ý bằng văn bản."
                      : "All content, interface layouts, and source code displayed on this portfolio are the intellectual property of Three Bugs Studio. Unauthorized duplication, structural cloning, or redistribution of these assets for commercial purposes without written consent is strictly prohibited."}
                  </p>
                  <p>
                    {lang === "vi"
                      ? "Chúng tôi cam kết cung cấp thông tin trung thực về dịch vụ và năng lực. Các ước tính chi phí, lộ trình và kết quả dự án trên trang này mang tính chất tham khảo trực tiếp và sẽ được quy định cụ thể bằng hợp đồng kinh tế khi hai bên chính thức hợp tác."
                      : "We strive to present clear and factual descriptions of our services. All timeline, cost, and output specifications listed on this portfolio are guides. Final terms and bounds will be governed solely by formal services agreements."}
                  </p>
                </section>
              </div>

              {/* Modal Footer Close Action */}
              <div className="mt-8 pt-4 border-t border-line flex justify-end">
                <button
                  onClick={() => setIsTermsOpen(false)}
                  className="btn-stacked bg-surface border border-line hover:border-brand-orange/30 text-ink font-mono text-xs uppercase tracking-widest px-5 py-2.5 rounded-sm transition-all duration-300 interactive cursor-pointer"
                >
                  {lang === "vi" ? "ĐÓNG LẠI" : "CLOSE"}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </footer>
  );
}
