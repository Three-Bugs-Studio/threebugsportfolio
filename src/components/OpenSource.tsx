import React, { useEffect, useState } from "react";
import TwoTone from "./ui/TwoTone";
import sketchImg from "@/assets/3bcad/sketch.webp";
import demoImg from "@/assets/3binfrastructure/demo.webp";
import workspaceImg from "@/assets/workspace/dashboard.webp";

const WORKSPACE_URL = "https://workspace.3bstudio.me/";

const CAD_REPO = "https://github.com/Three-Bugs-Studio/3bcad";

type Release = { tag: string; date: string; url: string };

// Latest GitHub release, read in the browser so a new 3BCAD release shows up without redeploying
// this site. On any failure (offline, rate limit of 60 req/h per visitor IP) it stays null and
// the card simply shows no version.
function useLatestRelease(repo?: string) {
  const [release, setRelease] = useState<Release | null>(null);
  useEffect(() => {
    if (!repo) return;
    const ctrl = new AbortController();
    fetch(`https://api.github.com/repos/${repo}/releases/latest`, {
      signal: ctrl.signal,
      headers: { Accept: "application/vnd.github+json" },
    })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d?.tag_name) setRelease({ tag: d.tag_name, date: d.published_at, url: d.html_url });
      })
      .catch(() => {});
    return () => ctrl.abort();
  }, [repo]);
  return release;
}

type Copy = { name: string; heading: string; primaryLabel: string; note: string; alt: string; features: string[] };
type Product = {
  id: string;
  primaryHref: string;
  repo: string;
  /** User guide site: shows a "Guide" button next to GitHub. */
  docs?: string;
  releases?: string;
  /** Unikorn.vn product slug: shows the daily, weekly and vote badges. */
  unikorn?: string;
  /** Product Hunt ids: shows the featured, review and follow badges. */
  productHunt?: { slug: string; productId: number; postId: number };
  image: string;
  stack: string[];
  vi: Copy;
  en: Copy;
};

const PRODUCTS: Product[] = [
  {
    id: "open-source",
    primaryHref: `${CAD_REPO}/releases/latest`,
    repo: CAD_REPO,
    docs: "https://three-bugs-studio.github.io/3bcad/",
    releases: "Three-Bugs-Studio/3bcad",
    unikorn: "3bcad",
    productHunt: { slug: "3bcad", productId: 1369756, postId: 1307529 },
    image: sketchImg,
    stack: ["Rust", "wgpu", "egui", "truck"],
    vi: {
      name: "3BCAD",
      heading: "Phần mềm CAD 3D tham số, viết bằng Rust.",
      primaryLabel: "Tải bản mới nhất",
      note: "Bản phát triển sớm, tính năng và định dạng file có thể còn thay đổi.",
      alt: "Giao diện 3BCAD khi vẽ sketch trên mặt phẳng Top",
      features: ["Sketch tham số", "Dựng khối", "Cây tính năng", "Xuất STL, 3MF, STEP"],
    },
    en: {
      name: "3BCAD",
      heading: "Parametric 3D CAD, written in Rust.",
      primaryLabel: "Download latest",
      note: "Early release: features and file formats may still change.",
      alt: "3BCAD while sketching on the Top plane",
      features: ["Parametric sketching", "Solid modelling", "Feature history", "STL, 3MF, STEP export"],
    },
  },
  {
    id: "open-source-3binfrastructure",
    primaryHref: "https://3binfrastructure.vercel.app",
    repo: "https://github.com/Three-Bugs-Studio/3binfrastructure",
    image: demoImg,
    stack: ["SvelteKit", "TypeScript", "SVG", "Vercel"],
    vi: {
      name: "3B Infrastructure",
      heading: "Sổ tay kỹ thuật phần mềm vẽ tay, có demo động.",
      primaryLabel: "Mở website",
      note: "Nội dung bằng tiếng Anh. Mã nguồn mở theo giấy phép MIT.",
      alt: "Trang chủ 3B Infrastructure với sơ đồ vẽ tay và demo động",
      features: ["123 demo động", "Triển khai VPS", "Sơ đồ C4", "16 môn học"],
    },
    en: {
      name: "3B Infrastructure",
      heading: "A hand-drawn software engineering notebook with animated demos.",
      primaryLabel: "Open the site",
      note: "Open source under the MIT licence.",
      alt: "The 3B Infrastructure home page with a hand-drawn system diagram",
      features: ["123 animated demos", "VPS deployment", "C4 diagrams", "16 subjects"],
    },
  },
];

type Badge = { label: string; href: string; src: (theme: "dark" | "light") => string; w: number; h: number; cls: string };

// One badge as two images; the theme CSS (unikorn-badge-dark/-light) shows the one matching the site theme.
function BadgeLink({ badge, name }: { badge: Badge; name: string }) {
  const alt = `${name} - ${badge.label}`;
  return (
    <a
      href={badge.href}
      target="_blank"
      rel="noreferrer"
      title={alt}
      className="inline-flex items-center transition-transform hover:scale-[1.03] focus-terminal"
    >
      <img src={badge.src("dark")} alt={alt} width={badge.w} height={badge.h} loading="lazy" className={`unikorn-badge-dark w-auto ${badge.cls}`} />
      <img src={badge.src("light")} alt={alt} width={badge.w} height={badge.h} loading="lazy" className={`unikorn-badge-light w-auto ${badge.cls}`} />
    </a>
  );
}

// "Launched on" panel: Product Hunt first (the headline launch), Unikorn.vn below.
function LaunchPanel({ product, name, vi }: { product: Product; name: string; vi: boolean }) {
  const ph = product.productHunt;
  const phBadges: Badge[] = ph
    ? [
        {
          label: vi ? "Nổi bật trên Product Hunt" : "Featured on Product Hunt",
          href: `https://www.producthunt.com/products/${ph.slug}?embed=true&utm_source=badge-featured&utm_medium=badge&utm_campaign=badge-${ph.slug}`,
          src: (t) => `https://api.producthunt.com/widgets/embed-image/v1/featured.svg?post_id=${ph.postId}&theme=${t}`,
          w: 250, h: 54, cls: "h-12",
        },
        {
          label: vi ? "Viết đánh giá trên Product Hunt" : "Review on Product Hunt",
          href: `https://www.producthunt.com/products/${ph.slug}/reviews/new?utm_source=badge-product_review&utm_medium=badge&utm_campaign=badge-${ph.slug}`,
          src: (t) => `https://api.producthunt.com/widgets/embed-image/v1/product_review.svg?product_id=${ph.productId}&theme=${t}`,
          w: 250, h: 54, cls: "h-12",
        },
        {
          label: vi ? "Theo dõi trên Product Hunt" : "Follow on Product Hunt",
          href: `https://www.producthunt.com/products/${ph.slug}?utm_source=badge-follow&utm_medium=badge&utm_campaign=badge-${ph.slug}`,
          src: (t) => `https://api.producthunt.com/widgets/embed-image/v1/follow.svg?product_id=${ph.productId}&theme=${t}&size=small`,
          w: 86, h: 32, cls: "h-8",
        },
      ]
    : [];
  const uk = product.unikorn;
  const ukBadges: Badge[] = uk
    ? ([
        ["rank", "daily", vi ? "Hàng ngày" : "Daily"],
        ["rank", "weekly", vi ? "Hàng tuần" : "Weekly"],
        ["", "", vi ? "Bình chọn trên Unikorn.vn" : "Vote on Unikorn.vn"],
      ] as const).map(([path, type, label]) => ({
        label,
        href: `https://unikorn.vn/p/${uk}?ref=embed-${uk}`,
        src: (t) => `https://unikorn.vn/api/widgets/badge/${uk}${path ? `/${path}` : ""}?theme=${t}${type ? `&type=${type}` : ""}`,
        w: 250, h: 64, cls: "h-9",
      }))
    : [];

  const group = (title: string, badges: Badge[], divided = false) => (
    <div className={`p-4 flex flex-col gap-3 ${divided ? "border-t border-line" : ""}`}>
      <span className="font-mono text-xs uppercase tracking-[0.2em] text-ink-muted">{title}</span>
      <div className="flex flex-wrap items-center gap-2.5">
        {badges.map((b) => (
          <BadgeLink key={b.label} badge={b} name={name} />
        ))}
      </div>
    </div>
  );

  return (
    <div className="relative border border-brand-orange/30 bg-surface/60 overflow-hidden">
      <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-brand-orange to-transparent" aria-hidden="true" />
      <div className="flex items-center justify-between gap-3 px-4 py-2.5 border-b border-line font-mono text-xs uppercase tracking-[0.2em]">
        <span className="text-brand-ink font-semibold">// {vi ? "Đã ra mắt trên" : "Launched on"}</span>
        <span className="flex items-center gap-2 text-ink-muted">
          <span className="relative flex w-2 h-2" aria-hidden="true">
            <span className="absolute inset-0 rounded-full bg-brand-orange opacity-75 animate-ping motion-reduce:animate-none" />
            <span className="relative w-2 h-2 rounded-full bg-brand-orange" />
          </span>
          Live
        </span>
      </div>
      {phBadges.length > 0 && group("Product Hunt", phBadges)}
      {ukBadges.length > 0 && group("Unikorn.vn", ukBadges, phBadges.length > 0)}
    </div>
  );
}

const CARD = "bg-surface border border-line rounded-3xl overflow-hidden scroll-mt-24";
const BTN = "font-mono text-xs uppercase tracking-widest text-center px-6 py-3.5 rounded-full focus-terminal";
const BTN_MAIN = `btn-stacked ${BTN} bg-brand-orange text-[#090909] font-semibold`;
const BTN_LINE = `btn-stacked ${BTN} border border-line text-ink`;

function Features({ items }: { items: string[] }) {
  return (
    <ul className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm text-ink-muted leading-relaxed">
      {items.map((f) => (
        <li key={f} className="flex gap-2">
          <span className="text-brand-ink" aria-hidden="true">—</span>
          {f}
        </li>
      ))}
    </ul>
  );
}

// Label row: "P-01 / NAME" on the left, a release tag or status on the right.
function CardLabel({ n, name, right }: { n: number; name: string; right?: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 font-mono text-xs uppercase tracking-[0.25em]">
      <span className="whitespace-nowrap">
        <span className="text-brand-ink font-semibold">P-0{n}</span>
        <span className="mx-3 text-ink-muted">/</span>
        <span className="text-ink">{name}</span>
      </span>
      {right}
    </div>
  );
}

// `featured` puts the picture beside the text (the lead product); otherwise the picture sits on top.
function ProductCard({ product, index, lang, featured = false }: { product: Product; index: number; lang: "vi" | "en"; featured?: boolean }) {
  const vi = lang === "vi";
  const c = product[lang];
  const release = useLatestRelease(product.releases);
  const releaseDate = release
    ? new Date(release.date).toLocaleDateString(vi ? "vi-VN" : "en-GB", { day: "2-digit", month: "2-digit", year: "numeric" })
    : "";

  return (
    <article id={product.id} className={`${CARD} ${featured ? "grid lg:grid-cols-2" : "flex flex-col"}`}>
      <img
        src={product.image}
        alt={c.alt}
        loading="lazy"
        width={1400}
        height={900}
        className={
          featured
            ? "w-full h-full min-h-[16rem] object-cover object-top-left border-b lg:border-b-0 lg:border-r border-line"
            : "w-full aspect-[16/9] object-cover object-top border-b border-line"
        }
      />

      <div className="p-6 md:p-8 flex flex-col gap-6 flex-1">
        <CardLabel
          n={index + 1}
          name={c.name}
          right={
            release && (
              <a
                href={release.url}
                target="_blank"
                rel="noreferrer"
                title={vi ? `Phát hành ${releaseDate}` : `Released ${releaseDate}`}
                className="text-ink-muted hover:text-brand-ink transition-colors focus-terminal"
              >
                {release.tag} · {releaseDate} ↗
              </a>
            )
          }
        />

        <h3 className="font-display font-semibold text-2xl md:text-3xl tracking-tight text-ink leading-[1.2] [text-wrap:balance]">{c.heading}</h3>

        <Features items={c.features} />

        <p className="font-mono text-xs text-ink-muted">{product.stack.join(" · ")}</p>

        {(product.productHunt || product.unikorn) && <LaunchPanel product={product} name={c.name} vi={vi} />}

        <p className="mt-auto text-xs text-ink-muted leading-relaxed">{c.note}</p>
        <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 pt-2">
          <a href={release?.url ?? product.primaryHref} target="_blank" rel="noreferrer" className={BTN_MAIN}>
            {release ? (vi ? `Tải ${release.tag}` : `Download ${release.tag}`) : c.primaryLabel} ↗
          </a>
          {product.docs && (
            <a href={product.docs} target="_blank" rel="noreferrer" className={BTN_LINE}>
              {vi ? "Hướng dẫn" : "Guide"} ↗
            </a>
          )}
          <a href={product.repo} target="_blank" rel="noreferrer" className={BTN_LINE}>
            GitHub ↗
          </a>
        </div>
      </div>
    </article>
  );
}

// Three Bugs Workspace: a closed product (no repo), so it has no GitHub button.
function WorkspaceCard({ lang }: { lang: "vi" | "en" }) {
  const vi = lang === "vi";
  const features = vi
    ? ["Bảng công việc cho cả nhóm", "Khách xem tiến độ trực tiếp", "Khách duyệt bằng văn bản", "GitHub, Vercel, Netlify"]
    : ["One board for the team", "Clients follow progress live", "Written client approvals", "GitHub, Vercel, Netlify"];
  return (
    <article id="workspace" className={`${CARD} flex flex-col`}>
      <img
        src={workspaceImg}
        alt={vi ? "Bảng điều khiển của Three Bugs Workspace: việc đã xong mỗi ngày, lịch hạn chót và những việc chờ khách trả lời" : "The Three Bugs Workspace dashboard: finished tasks per day, a calendar with due dates and what waits for a client answer"}
        loading="lazy"
        width={2560}
        height={2120}
        className="w-full aspect-[16/9] object-cover object-top-left border-b border-line"
      />
      <div className="p-6 md:p-8 flex flex-col gap-6 flex-1">
        <CardLabel n={3} name="Three Bugs Workspace" right={<span className="text-ink-muted">{vi ? "Mới ra mắt" : "New"}</span>} />
        <h3 className="font-display font-semibold text-2xl md:text-3xl tracking-tight text-ink leading-[1.2] [text-wrap:balance]">
          {vi ? "Bạn quản lý dự án. Khách của bạn thấy nó chuyển động." : "You run the project. Your client sees it move."}
        </h3>
        <p className="text-sm text-ink-muted leading-relaxed">
          {vi
            ? "Một bảng cho đội ngũ, một góc nhìn rõ ràng cho khách. Bớt những tin nhắn hỏi \"có tin gì chưa?\"."
            : "One board for your team. One clear view for your client. Fewer \u201cany news?\u201d messages for everybody."}
        </p>
        <Features items={features} />
        <p className="font-mono text-xs text-ink-muted">Next.js · GitHub · Vercel · Netlify</p>
        <div className="mt-auto flex flex-col sm:flex-row sm:flex-wrap gap-3 pt-2">
          <a href={WORKSPACE_URL} target="_blank" rel="noreferrer" className={BTN_MAIN}>
            {vi ? "Mở Workspace" : "Open Workspace"} ↗
          </a>
          <a href={`${WORKSPACE_URL}register`} target="_blank" rel="noreferrer" className={BTN_LINE}>
            {vi ? "Tạo workspace" : "Create workspace"} ↗
          </a>
        </div>
      </div>
    </article>
  );
}

// Studio products: 3BCAD as the wide lead card, then 3B Infrastructure and Workspace as an even pair.
export default function OpenSource({ lang }: { lang: "vi" | "en" }) {
  const vi = lang === "vi";
  const [lead, ...rest] = PRODUCTS;
  return (
    <section className="py-16 md:py-24 bg-canvas">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 md:mb-16">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-brand-ink">
              {vi ? "Sản phẩm của studio" : "Studio products"}
            </span>
            <h2 className="font-display font-semibold text-4xl md:text-6xl tracking-[-0.03em] text-ink leading-[1.05] mt-5 max-w-3xl [text-wrap:balance]">
              <TwoTone text={vi ? "Ngoài làm cho khách, chúng tôi tự xây sản phẩm." : "Beyond client work, we build our own products."} />
            </h2>
          </div>
          <p className="text-base text-ink-muted font-light leading-relaxed max-w-sm">
            {vi ? "Hai dự án mã nguồn mở trên GitHub, và một nền tảng để studio cùng khách theo dõi dự án." : "Two open-source projects on GitHub, and a platform for studios and their clients to follow a project."}
          </p>
        </div>

        <div className="flex flex-col gap-6 md:gap-8">
          <ProductCard product={lead} index={0} lang={lang} featured />
          <div className="grid lg:grid-cols-2 gap-6 md:gap-8">
            {rest.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i + 1} lang={lang} />
            ))}
            <WorkspaceCard lang={lang} />
          </div>
        </div>
      </div>
    </section>
  );
}
