import { useEffect, useRef, useState } from "react";

export function CursorTrail() {
  const containerRef = useRef<HTMLDivElement>(null);
  const dotsRef = useRef<HTMLDivElement[]>([]);
  const [hasTouched, setHasTouched] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const dotCount = 8;
    dotsRef.current = Array.from({ length: dotCount }, (_, i) => {
      const dot = document.createElement("div");
      dot.className = "absolute w-2 h-2 rounded-full bg-base-text pointer-events-none";
      dot.style.opacity = String(1 - i / dotCount);
      container.appendChild(dot);
      return dot;
    });

    const positions = Array.from({ length: dotCount }, () => ({ x: 0, y: 0 }));

    function updateTarget(clientX: number, clientY: number) {
      const rect = container!.getBoundingClientRect();
      positions[0] = { x: clientX - rect.left, y: clientY - rect.top };
    }

    function handleMove(e: MouseEvent) {
      updateTarget(e.clientX, e.clientY);
    }

    function handleTouch(e: TouchEvent) {
      setHasTouched(true);
      const touch = e.touches[0];
      if (touch) updateTarget(touch.clientX, touch.clientY);
    }

    let raf: number;
    function animate() {
      for (let i = positions.length - 1; i > 0; i--) {
        positions[i].x += (positions[i - 1].x - positions[i].x) * 0.35;
        positions[i].y += (positions[i - 1].y - positions[i].y) * 0.35;
      }
      dotsRef.current.forEach((dot, i) => {
        dot.style.transform = `translate(${positions[i].x - 4}px, ${positions[i].y - 4}px)`;
      });
      raf = requestAnimationFrame(animate);
    }

    container.addEventListener("mousemove", handleMove);
    container.addEventListener("touchmove", handleTouch, { passive: true });
    raf = requestAnimationFrame(animate);

    return () => {
      container.removeEventListener("mousemove", handleMove);
      container.removeEventListener("touchmove", handleTouch);
      cancelAnimationFrame(raf);
      dotsRef.current.forEach((dot) => dot.remove());
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative h-64 border border-base-surface overflow-hidden"
      aria-label={
        hasTouched
          ? "Drag your finger inside this box to see a trail effect"
          : "Move your pointer inside this box to see a trail effect"
      }
    >
      <p className="absolute inset-0 flex items-center justify-center text-base-muted text-sm pointer-events-none text-center px-4">
        {hasTouched ? "Drag your finger here" : "Move your pointer here"}
      </p>
    </div>
  );
}