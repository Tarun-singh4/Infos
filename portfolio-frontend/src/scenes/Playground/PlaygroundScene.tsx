import { useState } from "react";
import { Link } from "react-router-dom";
import { experiments } from "./experiments/registry";
import { usePageMeta } from "@/hooks/usePageMeta";
import { useSceneAccent } from "@/hooks/useSceneAccent";

export default function PlaygroundScene() {
  usePageMeta("Playground", "Small things built for the fun of building them.");
  useSceneAccent("#a8c86b");
  const [activeId, setActiveId] = useState(experiments[0]?.id ?? null);
  const active = experiments.find((e) => e.id === activeId);

  return (
    <main className="min-h-screen bg-base-bg text-base-text font-body pt-20 pb-24 px-6">
      <div className="max-w-2xl mx-auto">
        <Link to="/" className="text-base-muted text-sm hover:text-base-text focus:text-base-text focus:outline-none focus:underline">
          ← Back to map
        </Link>

        <h1 className="font-display text-3xl mt-6 mb-2">Playground</h1>
        <p className="text-base-muted mb-8">Small things built for the fun of building them.</p>

        {experiments.length === 0 ? (
          <p className="text-base-muted text-sm italic">Nothing here yet — check back soon.</p>
        ) : (
          <>
            <div className="flex flex-wrap gap-2 mb-6" role="tablist" aria-label="Experiments">
              {experiments.map((exp) => (
                <button
                  key={exp.id}
                  role="tab"
                  aria-selected={activeId === exp.id}
                  onClick={() => setActiveId(exp.id)}
                  className={`border px-3 py-1.5 text-sm transition-colors ${
                    activeId === exp.id
                      ? "bg-base-text text-base-bg border-base-text"
                      : "border-base-surface text-base-muted hover:text-base-text focus:text-base-text focus:outline-none"
                  }`}
                >
                  {exp.title}
                </button>
              ))}
            </div>

            {active && (
              <div>
                <p className="text-base-muted text-sm mb-4">{active.description}</p>
                <active.Component />
              </div>
            )}
          </>
        )}
      </div>
    </main>
  );
}