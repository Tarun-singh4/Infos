import { useEffect, useRef, useState } from "react";

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const hoveringRef = useRef(false);
  const [enabled] = useState(() => {
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    return !isTouch && !prefersReducedMotion;
  });

  useEffect(() => {
    if (!enabled) return;

    document.documentElement.classList.add("custom-cursor-active");

    function applyPosition(x: number, y: number) {
      const dot = dotRef.current;
      if (!dot) return;
      const size = hoveringRef.current ? 24 : 12;
      dot.style.width = `${size}px`;
      dot.style.height = `${size}px`;
      dot.style.transform = `translate(${x - size / 2}px, ${y - size / 2}px)`;
    }

    function handleMove(e: MouseEvent) {
      const target = e.target as HTMLElement;
      hoveringRef.current = Boolean(target.closest("a, button, input, textarea, [role='tab']"));
      applyPosition(e.clientX, e.clientY);
    }

    window.addEventListener("mousemove", handleMove);
    return () => {
      window.removeEventListener("mousemove", handleMove);
      document.documentElement.classList.remove("custom-cursor-active");
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={dotRef}
      aria-hidden="true"
      className="fixed top-0 left-0 pointer-events-none z-[100] rounded-full bg-base-text transition-[width,height] duration-150"
      style={{ width: 12, height: 12 }}
    />
  );
}