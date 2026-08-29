import { useEffect } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";

/* 阅读进度线：朱砂，贴在刊头下沿 */
export function ReadingProgress() {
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
      className="absolute inset-x-0 bottom-[-1px] h-[2px] origin-left bg-cinnabar"
    />
  );
}

/* 滚动入场：透明度+位移，reduced motion 时直接呈现 */
export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

/* 侧栏活动目录跟踪：IntersectionObserver，不监听 scroll */
export function useActiveSection(ids: string[], onChange: (id: string) => void) {
  useEffect(() => {
    const visible = new Map<string, number>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) visible.set(e.target.id, e.intersectionRatio);
          else visible.delete(e.target.id);
        }
        if (visible.size > 0) {
          // 取当前视口内最靠顶部者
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
      { rootMargin: "-88px 0px -60% 0px", threshold: [0, 0.1, 0.5] },
    );
    for (const id of ids) {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    }
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ids.join(",")]);
}
