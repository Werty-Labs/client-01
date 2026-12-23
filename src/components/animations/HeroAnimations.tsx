"use client";

import { type CSSProperties, Fragment, type ReactNode, useEffect, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";


// ─── Hero parallax wrapper (background image) ───────────────────────────────
// Background scrolls slower than the page, creating depth.
// Always renders the same DOM structure to avoid hydration mismatch.
export function HeroParallax({ children }: { children: ReactNode }) {
  const { scrollY } = useScroll();
  const shouldReduce = useReducedMotion();

  // Disable scale on mobile — scale forces a repaint every frame on mobile GPUs
  // which is the primary cause of hero scroll jank on phones.
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const still = shouldReduce || isMobile;
  const y = useTransform(scrollY, [0, 1000], [0, still ? 0 : -200]);
  const scale = useTransform(scrollY, [0, 800], [1, still ? 1 : 1.15]);

  return (
    <motion.div style={{ y, scale, willChange: still ? "auto" : "transform" }} className="absolute inset-0 overflow-hidden">
      {children}
    </motion.div>
  );
}

// ─── Hero content parallax (text, buttons) ──────────────────────────────────
// Fades out, scales down, and drifts upward as user scrolls past the hero,
// creating the effect that below-content rises up and overtakes the hero.
export function HeroContentParallax({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const { scrollY } = useScroll();
  const shouldReduce = useReducedMotion();

  // Disable scale + filter on mobile to avoid per-frame repaints
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const still = shouldReduce || isMobile;
  const opacity = useTransform(scrollY, [0, 500], [1, still ? 1 : 0]);
  const y = useTransform(scrollY, [0, 600], [0, still ? 0 : -150]);
  const scale = useTransform(scrollY, [0, 600], [1, still ? 1 : 0.9]);
  const filter = useTransform(scrollY, [0, 500], ["blur(0px)", still ? "blur(0px)" : "blur(6px)"]);

  return (
    <motion.div
      style={{
        opacity,
        y,
        scale,
        filter: isMobile ? "none" : filter,
        willChange: still ? "auto" : "transform, opacity, filter",
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ─── Hero headline with staggered word reveal ───────────────────────────────
// Always renders motion.spans — reduced motion just skips the spring delay.
export function HeroHeadline({
  children,
  className,
}: {
  children: string;
  className?: string;
}) {
  const words = children.split(" ");

  return (
    <h1 className={className} style={{ overflowWrap: "break-word", wordBreak: "break-word" }}>
      {words.map((word, i) => (
        // Real space text nodes between the word spans, so the raw HTML reads
        // "Discover Sri Lanka…" instead of "DiscoverSriLanka…" for crawlers.
        <Fragment key={`${word}-${i}`}>
          {i > 0 && " "}
          <span
            className="hero-word inline-block"
            style={{ "--hero-delay": `${0.6 + i * 0.05}s` } as CSSProperties}
          >
            {word}
          </span>
        </Fragment>
      ))}
    </h1>
  );
}

// ─── Hero subtext with blur fade ────────────────────────────────────────────
export function HeroSubtext({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <p className={`hero-subtext ${className ?? ""}`}>{children}</p>
  );
}

// ─── Hero buttons with scale-in stagger ─────────────────────────────────────
export function HeroButtons({ children }: { children: ReactNode }) {
  return <div className="hero-buttons mt-8 flex flex-wrap gap-3">{children}</div>;
}

export function HeroButton({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={className}>{children}</div>;
}

// ─── Scroll progress bar ────────────────────────────────────────────────────
// Always renders the element (just 2px tall) — no conditional DOM.
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 z-[60] h-[2px] origin-left"
      style={{
        background: "#10B981",
        scaleX: scrollYProgress,
        willChange: "transform",
      }}
    />
  );
}
