import { Link } from "react-router-dom";
import type { ReactNode } from "react";

export function SceneShell({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children?: ReactNode;
}) {
  return (
    <main className="min-h-screen bg-base-bg text-base-text font-body px-6 py-16">
      <div className="max-w-2xl mx-auto space-y-6">
        <Link
          to="/"
          className="text-base-muted text-sm hover:text-base-text focus:text-base-text focus:outline-none focus:underline"
        >
          ← Back to map
        </Link>
        <div className="space-y-2">
          <h1 className="font-display text-3xl">{title}</h1>
          <p className="text-base-muted">{description}</p>
        </div>
        {children}
      </div>
    </main>
  );
}