import { useEffect, useState } from "react";
import { ALL_SECTION_IDS, GROUPS } from "../content";

export type Route =
  | { view: "landing"; anchor?: string }
  | { view: "docs"; anchor?: string };

const GROUP_IDS = new Set(GROUPS.map((g) => `g-${g.id}`));
const SECTION_IDS = new Set(ALL_SECTION_IDS);

function parse(hash: string): Route {
  const raw = hash.replace(/^#/, "");
  if (raw === "" || raw === "/" || raw === "top") return { view: "landing" };

  if (raw === "/docs" || raw === "/docs/") return { view: "docs" };

  if (raw.startsWith("/docs/")) {
    const anchor = raw.slice("/docs/".length).replace(/^#/, "");
    return { view: "docs", anchor: anchor || undefined };
  }

  // 兼容旧锚点：章节 / 分组 id 直接进入文档对应位置
  if (SECTION_IDS.has(raw) || GROUP_IDS.has(raw)) {
    return { view: "docs", anchor: raw };
  }

  return { view: "landing", anchor: raw };
}

export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(() =>
    parse(window.location.hash),
  );

  useEffect(() => {
    const onHash = () => setRoute(parse(window.location.hash));
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  useEffect(() => {
    if (route.view === "docs" && route.anchor) {
      const id = route.anchor;
      requestAnimationFrame(() => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
      return;
    }
    if (route.view === "landing" && route.anchor) {
      const id = route.anchor;
      requestAnimationFrame(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      });
      return;
    }
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [route]);

  return route;
}

export const DOCS_VERSION = "4.6.7";
export const UPSTREAM_REPO = "https://github.com/colinhacks/zod";
export const LATEST_BLOG = "https://zod.dev/blog/zod-4-6";
