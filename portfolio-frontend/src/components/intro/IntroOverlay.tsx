import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { personalInfo } from "@/data/personal";

const SESSION_KEY = "portfolio:intro-seen";
const AUTO_DISMISS_MS = 2800;

export function IntroOverlay() {
  const [visible, setVisible] = useState(false);
  const [dismissing, setDismissing] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const dotsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const alreadySeen = sessionStorage.getItem(SESSION_KEY) === "true";
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (alreadySeen || prefersReducedMotion) {
      sessionStorage.setItem(SESSION_KEY, "true");
      return;
    }

    setVisible(true);
  }, []);

  useEffect(() => {
    if (!visible || !containerRef.current) return;

    const tl = gsap.timeline();
    tl.fromTo(containerRef.current, { opacity: 1 }, { opacity: 1, duration: 0 });

    if (dotsRef.current) {
      const dots = dotsRef.current.querySelectorAll(".intro-dot");
      tl.fromTo(
        dots,
        { opacity: 0, scale: 0 },
        { opacity: 0.6, scale: 1, duration: 0.6, stagger: 0.015, ease: "power1.out" }
      );
    }

    const timer = setTimeout(() => handleDismiss(), AUTO_DISMISS_MS);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible]);

  function handleDismiss() {
    if (dismissing) return;
    setDismissing(true);
    sessionStorage.setItem(SESSION_KEY, "true");

    if (containerRef.current) {
      gsap.to(containerRef.current, {
        opacity: 0,
        duration: 0.5,
        ease: "power2.out",
        onComplete: () => setVisible(false),
      });
    } else {
      setVisible(false);
    }
  }

  if (!visible) return null;

  const gridDots = Array.from({ length: 48 });

  return (
    <div
      ref={containerRef}
      role="dialog"
      aria-label="Intro"
      className="fixed inset-0 z-[200] bg-base-bg flex flex-col items-center justify-center px-6"
    >
      <button
        onClick={handleDismiss}
        onKeyDown={(e) => e.key === "Escape" && handleDismiss()}
        className="absolute top-6 right-6 text-xs text-base-muted hover:text-base-text focus:text-base-text focus:outline-none underline underline-offset-4"
        autoFocus
      >
        Skip intro
      </button>

      <div ref={dotsRef} className="grid grid-cols-8 gap-3 mb-8" aria-hidden="true">
        {gridDots.map((_, i) => (
          <div key={i} className="intro-dot w-1.5 h-1.5 rounded-full bg-base-muted opacity-0" />
        ))}
      </div>

      <p className="text-base-muted text-sm tracking-widest uppercase">{personalInfo.name}</p>
    </div>
  );
}