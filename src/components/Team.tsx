import React, { useState, useEffect } from "react";
import { TEAM_DATA, TRANSLATIONS } from "../data";
import { motion, AnimatePresence } from "motion/react";
import { 
  UsersIcon, 
  ArrowUpRightIcon, 
  CloseIcon 
} from "./ui/MajesticIcon";
import { SiGithub, SiZalo } from "react-icons/si";
import { TeamMember } from "../types";
import TeamPortrait from "./TeamPortrait";

interface TeamProps {
  lang: "vi" | "en";
}

export default function Team({ lang }: TeamProps) {
  const t = TRANSLATIONS[lang];
  const teamList = TEAM_DATA[lang];
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);
  const [pointed, setPointed] = useState<string | null>(null);

  // Codename and meaning per member; portraits live in TeamPortrait. Minh Thu is the only woman on the team.
  const CHAR: Record<string, { codename: string; klass: { vi: string; en: string }; meaning: { vi: string; en: string } }> = {
    "Duong Phu Dong": {
      codename: "VANGUARD", klass: { vi: "Người dẫn đường", en: "Pathfinder" },
      meaning: { vi: "Tầm nhìn & dẫn đường: chốt hướng đi của sản phẩm và kiến trúc cho cả đội.", en: "Vision & direction: setting the course for the product and its architecture." },
    },
    "Minh Thu": {
      codename: "PRISM", klass: { vi: "Nhà thiết kế ánh sáng", en: "Light designer" },
      meaning: { vi: "Màu sắc, bố cục & cân bằng: thiết kế đẹp và sổ sách minh bạch đều cần sự hài hòa.", en: "Colour, composition & balance: good design and clean books both need harmony." },
    },
    "Huynh Quang Dong": {
      codename: "SENTINEL", klass: { vi: "Người gác chất lượng", en: "Quality sentinel" },
      meaning: { vi: "Chuẩn mực & kiểm định: mọi tính năng đều qua kiểm thử trước khi tới tay khách.", en: "Standards & testing: every feature is checked before it reaches the client." },
    },
    "Ho Quang Huy": {
      codename: "RUNNER", klass: { vi: "Người vận hành hạ tầng", en: "Infrastructure runner" },
      meaning: { vi: "Tốc độ & hạ tầng: giữ cho máy chủ và pipeline triển khai chạy không ngừng.", en: "Speed & infrastructure: keeping servers and the deploy pipeline running." },
    },
    "Hao Vu": {
      codename: "BEDROCK", klass: { vi: "Kiến trúc sư dữ liệu", en: "Data architect" },
      meaning: { vi: "Kiến trúc sâu & nền móng: những tầng cấu trúc vững chắc bên dưới mọi hệ thống.", en: "Deep architecture & foundations: the solid layers beneath every system." },
    },
    "Hoang Do": {
      codename: "LINK", klass: { vi: "Cầu nối khách hàng", en: "Client link" },
      meaning: { vi: "Cây cầu kết nối: đưa khách hàng đến với studio một cách nhẹ nhàng, rõ ràng.", en: "A connecting bridge: bringing clients and the studio together, calmly and clearly." },
    },
    "Minh Duc": {
      codename: "BEACON", klass: { vi: "Ngọn đèn dẫn lối", en: "Beacon" },
      meaning: { vi: "Ánh đèn chào đón: lắng nghe khách hàng và soi rõ con đường triển khai.", en: "A welcoming light: listening to clients and lighting up the road ahead." },
    },
    "Do Khang": {
      codename: "RELAY", klass: { vi: "Người tiếp sức", en: "Relay" },
      meaning: { vi: "Tiếp nối liền mạch: nhận yêu cầu và giữ liên lạc với khách hàng suốt dự án.", en: "A seamless hand-off: taking requests and keeping clients in the loop throughout the project." },
    },
  };

  // Keyboard Escape listener & body scroll lock for member modal
  useEffect(() => {
    if (!selectedMember) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedMember(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [selectedMember]);

  const handleScrollToContact = () => {
    const element = document.getElementById("app-contact-section") || document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="team" className="py-16 md:py-20 bg-canvas border-t border-line relative overflow-hidden">
      {/* Background Tech Grid */}
      <div className="absolute inset-0 swiss-grid opacity-5 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 relative z-10">
        
        <div className="max-w-2xl mx-auto">
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-brand-ink font-semibold flex items-center gap-2 mb-6">
            <UsersIcon size={14} className="w-3.5 h-3.5" />
            {t.teamLabel}
          </span>
          <h2 className="font-display font-semibold text-4xl md:text-6xl tracking-tight leading-[1.1] text-ink">
            <span className="block text-ink-muted">{lang === "vi" ? "Những con người" : "The humans"}</span>
            <span className="text-brand-ink">{lang === "vi" ? "đằng sau hệ thống" : "behind the systems"}</span>
          </h2>

          <div className="mt-8 space-y-5 text-base text-ink-muted font-light leading-relaxed">
            <p>
              {lang === "vi"
                ? "Làm hệ thống qua nhiều tầng trung gian thường chậm: yêu cầu bị truyền sai, tiến độ khó nắm, và thứ nhận về không đúng cách bạn vận hành."
                : "Building a system through layers of middlemen is slow: requirements get lost, progress is hard to follow, and what you receive does not match how you work."}
            </p>
            <p>
              {lang === "vi"
                ? "Three Bugs Studio là đội nhỏ làm việc trực tiếp với bạn: 5 thành viên nòng cốt tại TP.HCM, cùng 3 chuyên viên Client Relations đồng hành từ tư vấn đến bảo trì."
                : "Three Bugs Studio is a small team that works with you directly: 5 core members in Ho Chi Minh City, plus 3 Client Relations leads from first call to aftercare."}
            </p>
          </div>

          {/* Overlapping avatar stack: each one opens that member's profile */}
          <ul className="mt-10 flex flex-wrap pl-3">
            {teamList.map((member) => (
              <li key={member.name} className="-ml-3 relative hover:z-10 focus-within:z-10">
                <button
                  type="button"
                  onClick={() => setSelectedMember(member)}
                  onMouseEnter={() => setPointed(member.name)}
                  onMouseLeave={() => setPointed(null)}
                  onFocus={() => setPointed(member.name)}
                  onBlur={() => setPointed(null)}
                  aria-label={`${member.name} - ${member.role} (${lang === "vi" ? "Nhấn để xem chi tiết" : "Click to view profile"})`}
                  className="relative block w-16 h-16 rounded-full border-2 border-canvas ring-1 ring-brand-orange/60 bg-surface cursor-pointer interactive focus-terminal transition-transform duration-300 hover:-translate-y-1.5 hover:ring-2 hover:ring-brand-orange focus-visible:-translate-y-1.5"
                >
                  <TeamPortrait
                    name={member.name}
                    color={member.colorTag?.hex || "#FF6A00"}
                    title=""
                    className="block w-full h-full rounded-full"
                  />
                </button>
              </li>
            ))}
          </ul>
          <p className="mt-3 font-mono text-xs uppercase tracking-[0.2em] text-ink-muted">
            {pointed ? (
              <>
                <span className="text-ink">{pointed}</span>
                {CHAR[pointed] && <span className="text-brand-ink"> · {CHAR[pointed].codename}</span>}
              </>
            ) : lang === "vi" ? "Bấm vào ảnh để xem hồ sơ" : "Select a face to view the profile"}
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={handleScrollToContact}
              className="btn-stacked font-mono text-xs uppercase tracking-widest px-6 py-4 bg-brand-orange text-[#090909] font-bold inline-flex items-center justify-center gap-2 interactive focus-terminal cursor-pointer"
            >
              {lang === "vi" ? "Đặt lịch tư vấn" : "Book a call"}
              <ArrowUpRightIcon size={14} className="w-3.5 h-3.5" />
            </button>
            <a
              href="https://zalo.me/0392996307"
              target="_blank"
              rel="noreferrer"
              className="btn-stacked font-mono text-xs uppercase tracking-widest px-6 py-4 border border-line text-ink inline-flex items-center justify-center gap-2 interactive focus-terminal"
            >
              <SiZalo className="w-3.5 h-3.5" />
              {lang === "vi" ? "Chat Zalo" : "Chat on Zalo"}
            </a>
          </div>
        </div>

        {/* Member Profile Detail Drawer Modal */}
        <AnimatePresence>
          {selectedMember && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 md:p-6"
              onClick={() => setSelectedMember(null)}
            >
              <motion.div
                initial={{ scale: 0.95, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 20 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="bg-surface border border-line  p-6 md:p-8 max-w-lg w-full relative overflow-hidden shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Top Accent Orange Border Line */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-brand-orange" />

                <button
                  onClick={() => setSelectedMember(null)}
                  className="absolute top-4 right-4 text-ink-muted hover:text-ink transition-colors p-1.5 focus-terminal rounded-sm outline-none"
                  aria-label="Close detail modal"
                >
                  <CloseIcon size={20} className="w-5 h-5" />
                </button>

                <div className="flex items-center gap-4 mb-6">
                  {CHAR[selectedMember.name] && (
                    <TeamPortrait
                      name={selectedMember.name}
                      color={selectedMember.colorTag?.hex || "#FF6A00"}
                      title={`${lang === "vi" ? "Chân dung minh họa" : "Illustrated portrait of"} ${selectedMember.name}`}
                      className="w-16 h-16 shrink-0"
                    />
                  )}
                  <div>
                    <h3 className="font-display font-bold text-xl text-ink">
                      {selectedMember.name}
                    </h3>
                    <p className="font-sans text-xs text-brand-ink font-medium mt-0.5">
                      {selectedMember.role}
                    </p>
                    <span className="font-mono text-xs text-ink-muted uppercase tracking-wider block mt-1">
                      {selectedMember.diagramRole}
                    </span>
                  </div>
                </div>

                {CHAR[selectedMember.name] && (
                  <blockquote className="mb-5 pl-3 border-l-2 border-brand-orange/60">
                    <p className="font-sans text-xs md:text-sm text-ink italic leading-relaxed">
                      {CHAR[selectedMember.name].meaning[lang]}
                    </p>
                    <cite className="block not-italic font-mono text-xs uppercase tracking-wider text-ink-muted mt-1.5">
                      {CHAR[selectedMember.name].codename} · {CHAR[selectedMember.name].klass[lang]}
                    </cite>
                  </blockquote>
                )}

                <p className="font-sans text-xs md:text-sm text-ink-muted leading-relaxed mb-6 font-light">
                  {selectedMember.bio}
                </p>

                {/* Enterprise Showcase Credentials Box */}
                {selectedMember.showcaseUrl && (
                  <div className="mb-6 p-3.5  bg-cyan-950/20 border border-cyan-500/30">
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="font-mono text-xs font-bold text-cyan-400 uppercase tracking-wider flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-sm bg-cyan-400" />
                        {selectedMember.showcaseLabel || "RMIT Vietnam Enterprise Showcase"}
                      </span>
                      <a
                        href={selectedMember.showcaseUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-xs text-cyan-300 hover:text-ink bg-cyan-500/20 hover:bg-cyan-500/40 px-2 py-0.5 rounded border border-cyan-500/40 transition-colors"
                      >
                        <span>{lang === "vi" ? "Xem Dự Án" : "View Showcase"}</span>
                        <ArrowUpRightIcon size={10} className="w-2.5 h-2.5" />
                      </a>
                    </div>
                    <p className="font-sans text-xs text-ink-muted leading-relaxed">
                      {lang === "vi"
                        ? "Dự án Luvcraft (Nights Watch): Nền tảng AI & Fandom Intelligence quy mô doanh nghiệp thực tế phối hợp cùng Project Pluto và RMIT Vietnam (FastAPI, RabbitMQ, Celery, PostgreSQL, Next.js)."
                        : "Project Luvcraft (Nights Watch): Enterprise-grade AI & Fandom Intelligence platform built with Project Pluto & RMIT Vietnam (FastAPI, RabbitMQ, Celery, PostgreSQL, Next.js)."}
                    </p>
                  </div>
                )}

                {/* Studio Financial Operations Box for Minh Thu */}
                {selectedMember.name === "Minh Thu" && (
                  <div className="mb-6 p-3.5  bg-purple-950/20 border border-purple-500/30">
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="font-mono text-xs font-bold text-purple-400 uppercase tracking-wider flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-sm bg-purple-400" />
                        {lang === "vi" ? "Quản Lý Tài Chính & Sổ Sách Studio" : "Studio Financial Operations"}
                      </span>
                      <span className="font-mono text-xs text-purple-300/80 bg-purple-500/10 px-2 py-0.5 rounded border border-purple-500/20">
                        {lang === "vi" ? "Minh Bạch 100%" : "100% Transparent"}
                      </span>
                    </div>
                    <p className="font-sans text-xs text-ink-muted leading-relaxed">
                      {lang === "vi"
                        ? "Phụ trách kiểm soát ngân sách hợp đồng, tiến độ giải ngân theo từng cột mốc (milestones), báo cáo sổ sách thu chi rõ ràng nhằm đảm bảo an toàn tài chính tuyệt đối cho khách hàng."
                        : "Oversees studio contract budgets, milestone-based disbursements, and transparent financial bookkeeping to ensure zero financial ambiguity for clients."}
                    </p>
                  </div>
                )}

                {/* Technical Stack / Specialties Tags */}
                <div className="mb-6">
                  <span className="font-mono text-xs uppercase tracking-widest text-brand-ink block mb-2 font-bold">
                    SPECIALIZED SKILLS & STACK
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {(selectedMember.specialties || []).map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-xs bg-surface border border-line px-2.5 py-1 rounded-sm text-ink"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Modal Footer Link */}
                <div className="pt-4 border-t border-line flex justify-between items-center gap-2">
                  <span className="font-mono text-xs text-ink-muted">
                    THREE BUGS STUDIO
                  </span>
                  <div className="flex items-center gap-2">
                    {selectedMember.showcaseUrl && (
                      <a
                        href={selectedMember.showcaseUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="font-mono text-xs text-cyan-400 hover:text-ink border border-cyan-500/40 hover:bg-cyan-500/20 px-3 py-2 rounded-sm font-bold flex items-center gap-1.5 transition-colors"
                      >
                        <ArrowUpRightIcon size={12} className="w-3.5 h-3.5" />
                        <span>RMIT SHOWCASE</span>
                      </a>
                    )}
                    {selectedMember.socials.github && (
                      <a
                        href={selectedMember.socials.github}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-stacked font-mono text-xs bg-brand-orange text-[#090909] hover:bg-white hover:text-black px-4 py-2 rounded-sm font-bold flex items-center gap-2 transition-colors"
                      >
                        <SiGithub className="w-4 h-4" />
                        <span>GITHUB</span>
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
