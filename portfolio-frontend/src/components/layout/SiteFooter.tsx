import { Link } from "react-router-dom";

export function SiteFooter() {
  return (
    <footer className="fixed bottom-4 left-4 z-40">
      <Link
        to="/admin"
        className="text-[10px] text-base-muted/40 hover:text-base-muted focus:text-base-muted focus:outline-none"
      >
        Admin
      </Link>
    </footer>
  );
}