import { Link, useLocation } from "react-router-dom";
import { mapLocations } from "@/config/site";

export function AccessibleNav() {
  const location = useLocation();

  return (
    <nav
      aria-label="Site sections"
        className="fixed top-0 left-0 right-0 z-50 flex flex-wrap gap-x-3 gap-y-1 px-3 py-2.5 text-[11px] sm:gap-x-4 sm:px-4 sm:py-3 sm:text-xs bg-base-bg/80 backdrop-blur-sm border-b border-base-surface">
      {mapLocations.map((loc) => {
        const isActive = location.pathname === loc.route;
        return (
          <Link
            key={loc.id}
            to={loc.route}
            aria-current={isActive ? "page" : undefined}
            className={
              isActive
                ? "text-base-text underline underline-offset-4"
                : "text-base-muted hover:text-base-text focus:text-base-text focus:outline-none focus:underline"
            }
          >
            {loc.label}
          </Link>
        );
      })}
    </nav>
  );
}