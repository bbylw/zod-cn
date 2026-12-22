import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import Footer from "../components/Footer";
import Sidebar, { GroupChips } from "../components/Sidebar";
import { GroupHeader, DocSection } from "../components/SectionView";
import { ALL_SECTION_IDS, GROUPS } from "../content";
import { DOCS_VERSION, type Route } from "../lib/router";

function useActiveSection(ids: string[], onChange: (id: string) => void) {
  useEffect(() => {
    const visible = new Map<string, number>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) visible.set(e.target.id, e.intersectionRatio);
          else visible.delete(e.target.id);
        }
        if (visible.size > 0) {
          let best: string | null = null;
          let bestTop = Number.POSITIVE_INFINITY;
          for (const id of visible.keys()) {
            const el = document.getElementById(id);
            if (!el) continue;
            const top = el.getBoundingClientRect().top;
            if (top < bestTop) {
              bestTop = top;
              best = id;
            }
          }
          if (best) onChange(best);
        }
      },
      { rootMargin: "-96px 0px -62% 0px", threshold: [0, 0.1, 0.5] },
    );
    for (const id of ids) {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    }
    return () => io.disconnect();
  }, [ids.join(",")]);
}

function ReadingProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    mass: 0.4,
  });
  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="fixed inset-x-0 top-16 z-40 h-[2px] origin-left bg-gradient-to-r from-brand-2 via-brand to-brand-3 shadow-[0_0_8px_var(--brand)]"
    />
  );
}

function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="回到顶部"
      tabIndex={show ? 0 : -1}
      className={`glass fixed bottom-6 right-5 z-40 grid h-10 w-10 place-items-center rounded-full border border-line text-muted shadow-[var(--shadow-float)] transition-all duration-300 hover:border-brand/50 hover:text-brand-2 md:right-8 ${
        show
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-3 opacity-0"
      }`}
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M12 19V5m0 0-6 6m6-6 6 6"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}

export default function Docs({ route }: { route: Route }) {
  const [active, setActive] = useState<string>(() => {
    if (route.view === "docs" && route.anchor) {
      if (ALL_SECTION_IDS.includes(route.anchor)) return route.anchor;
      if (route.anchor.startsWith("g-")) {
        const g = GROUPS.find((x) => `g-${x.id}` === route.anchor);
        if (g?.sections[0]) return g.sections[0].id;
      }
    }
    return ALL_SECTION_IDS[0];
  });
  const [tocOpen, setTocOpen] = useState(false);

  useActiveSection(ALL_SECTION_IDS, setActive);

  useEffect(() => {
    if (route.view === "docs" && route.anchor) {
      if (ALL_SECTION_IDS.includes(route.anchor)) setActive(route.anchor);
      else if (route.anchor.startsWith("g-")) {
        const g = GROUPS.find((x) => `g-${x.id}` === route.anchor);
        if (g?.sections[0]) setActive(g.sections[0].id);
      }
    }
  }, [route]);

  const sectionCount = ALL_SECTION_IDS.length;
  let counter = 0;

  return (
    <main id="main" tabIndex={-1} className="relative outline-none">
      <ReadingProgress />

      <div className="mx-auto flex max-w-[1200px] gap-10 px-5 sm:px-8">
        {/* 桌面侧栏 */}
        <aside className="scrollbar-none sticky top-16 hidden h-[calc(100dvh-4rem)] w-64 shrink-0 overflow-y-auto pb-6 pt-10 lg:block">
          <Sidebar active={active} />
        </aside>

        <div className="min-w-0 flex-1 pb-8 pt-8 lg:pt-10">
          {/* 文档页头 */}
          <header className="relative overflow-hidden rounded-2xl border border-line bg-panel p-6 shadow-[var(--shadow-card)] sm:p-8">
            <div
              aria-hidden
              className="blueprint pointer-events-none absolute inset-0 opacity-40"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-brand/25 blur-3xl"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -bottom-24 -left-10 h-48 w-48 rounded-full bg-brand-2/10 blur-3xl"
            />
            <div className="relative">
              <div className="flex flex-wrap items-center gap-2 font-mono text-[0.7rem] text-faint">
                <a href="#/" className="transition-colors hover:text-brand-2">
                  首页
                </a>
                <span aria-hidden>/</span>
                <span className="text-muted">文档</span>
                <span aria-hidden>/</span>
                <span className="text-brand-2">v{DOCS_VERSION}</span>
              </div>
              <h1 className="mt-3 font-display text-[2rem] font-bold tracking-tight text-ink-strong md:text-[2.5rem]">
                Zod <span className="grad-text">API 参考</span>
              </h1>
              <p className="mt-2.5 max-w-[62ch] text-pretty text-[0.95rem] leading-[1.85] text-muted">
                以 TypeScript 为先的 schema 校验库。从基础类型到 AOT 编译、布尔快检、JSON
                Schema 导入与 Zod Mini，示例可运行。
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="chip">{GROUPS.length} 个分组</span>
                <span className="chip">{sectionCount} 个章节</span>
                <span className="chip">同步上游 v{DOCS_VERSION}</span>
                <a
                  href="#playground"
                  className="chip !border-brand/30 !text-brand-2 hover:!bg-wash"
                >
                  去演练场试试 →
                </a>
              </div>
            </div>
          </header>

          {/* 移动端目录 */}
          <div className="mt-6 lg:hidden">
            <button
              type="button"
              onClick={() => setTocOpen((v) => !v)}
              aria-expanded={tocOpen}
              aria-controls="mobile-toc"
              className="flex w-full items-center justify-between rounded-xl border border-line bg-panel px-4 py-3 text-[0.9rem] font-medium text-ink-strong transition-colors hover:border-brand/40"
            >
              <span className="flex items-center gap-2">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path
                    d="M4 6h16M4 12h10M4 18h13"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
                文档目录
                <span className="font-mono text-[0.68rem] font-normal text-faint">
                  {sectionCount} 节
                </span>
              </span>
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden
                className={`text-faint transition-transform duration-200 ${
                  tocOpen ? "rotate-180" : ""
                }`}
              >
                <path
                  d="m6 9 6 6 6-6"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            {tocOpen && (
              <div
                id="mobile-toc"
                className="mt-3 rounded-xl border border-line bg-panel p-4"
              >
                <Sidebar active={active} onNavigate={() => setTocOpen(false)} />
              </div>
            )}
            <GroupChips onNavigate={() => setTocOpen(false)} />
          </div>

          {/* 正文 */}
          <div className="mt-4">
            {GROUPS.map((group, gi) => (
              <section key={group.id}>
                <GroupHeader group={group} index={gi} />
                <div>
                  {group.sections.map((section) => {
                    counter += 1;
                    return (
                      <DocSection
                        key={section.id}
                        section={section}
                        number={counter}
                      />
                    );
                  })}
                </div>
              </section>
            ))}
          </div>
        </div>
      </div>

      <BackToTop />
      <Footer />
    </main>
  );
}
