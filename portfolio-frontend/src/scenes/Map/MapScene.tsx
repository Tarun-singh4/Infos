import { Link } from "react-router-dom";
import { mapLocations } from "@/config/site";
import { usePageMeta } from "@/hooks/usePageMeta";


// Nodes positioned radially, computed from index — add/remove a
// location in config/site.ts and the map reflows automatically.
export default function MapScene() {
  usePageMeta("Home", "An interactive personal portfolio.");
  const radius = 240;
  const centerX = 320;
  const centerY = 320;

  return (
    <main className="min-h-screen bg-base-bg text-base-text font-body flex items-center justify-center px-4 pt-16">
      <div className="relative w-[640px] max-w-full aspect-square">
        <svg viewBox="0 0 640 640" className="absolute inset-0 w-full h-full" aria-hidden="true">
          {mapLocations.map((loc, i) => {
            const angle = (i / mapLocations.length) * 2 * Math.PI - Math.PI / 2;
            const x = centerX + radius * Math.cos(angle);
            const y = centerY + radius * Math.sin(angle);
            return (
              <line key={loc.id} x1={centerX} y1={centerY} x2={x} y2={y} stroke="var(--color-surface)" strokeWidth={1} />
            );
          })}
        </svg>

        <div
          className="absolute w-16 h-16 -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent-primary flex items-center justify-center text-xs text-base-muted"
          style={{ left: centerX, top: centerY }}
        >
          YOU
        </div>

        {mapLocations.map((loc, i) => {
          const angle = (i / mapLocations.length) * 2 * Math.PI - Math.PI / 2;
          const x = centerX + radius * Math.cos(angle);
          const y = centerY + radius * Math.sin(angle);
          return (
            <Link
              key={loc.id}
              to={loc.route}
              className="group absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1 focus:outline-none"
              style={{ left: x, top: y }}
            >
              <span className="w-4 h-4 rounded-full bg-base-surface border border-base-muted transition-transform duration-200 group-hover:scale-150 group-focus:scale-150 group-focus:ring-2 group-focus:ring-base-text" />
              <span className="text-xs text-base-muted group-hover:text-base-text group-focus:text-base-text transition-colors">
                {loc.label}
              </span>
            </Link>
          );
        })}
      </div>
    </main>
  );
}