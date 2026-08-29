import { useMemo, useState } from "react";
import Masthead from "./components/Masthead";
import Hero from "./components/Hero";
import Sidebar, { GroupChips } from "./components/Sidebar";
import { GroupHeader, DocSection } from "./components/SectionView";
import Footer from "./components/Footer";
import { Reveal, useActiveSection } from "./components/motion";
import { GROUPS, ALL_SECTION_IDS } from "./content";

const HERO_STATS = [
  { k: "2kb", v: "核心包 gzip 体积" },
  { k: "0", v: "外部依赖" },
  { k: "MIT", v: "开源协议" },
];

export default function App() {
  const [active, setActive] = useState<string>(ALL_SECTION_IDS[0]);
  const ids = useMemo(() => ALL_SECTION_IDS, []);
  useActiveSection(ids, setActive);

  return (
    <div id="top" className="relative">
      <div className="paper-grain" aria-hidden />

      <div className="relative z-10">
        <Masthead />
        <Hero />

        {/* 数据带 */}
        <section className="mx-auto max-w-[1380px] px-4 sm:px-6">
          <Reveal className="grid grid-cols-3 border-y border-rule">
            {HERO_STATS.map((s) => (
              <div key={s.k} className="px-2 py-6 text-center sm:px-4">
                <p className="font-display text-3xl font-black text-cinnabar md:text-4xl">
                  {s.k}
                </p>
                <p className="mt-1 font-mono text-2xs uppercase tracking-[0.12em] text-ink-faint">
                  {s.v}
                </p>
              </div>
            ))}
          </Reveal>
        </section>

        {/* 文档主体：侧栏目录 + 正文 */}
        <div className="mx-auto flex max-w-[1380px] gap-10 px-4 sm:px-6">
          <aside className="sticky top-24 hidden h-[calc(100dvh-7rem)] w-60 shrink-0 overflow-y-auto py-14 pr-2 lg:block">
            <Sidebar active={active} />
          </aside>

          <main className="min-w-0 flex-1 py-8 lg:py-14">
            <GroupChips />
            {GROUPS.map((group) => (
              <section key={group.id}>
                <GroupHeader group={group} />
                <div className="pl-0 sm:pl-[26px]">
                  {group.sections.map((section) => (
                    <DocSection key={section.id} section={section} />
                  ))}
                </div>
              </section>
            ))}
          </main>
        </div>

        <Footer />
      </div>
    </div>
  );
}
