import { Link } from "react-router-dom";
import { skills } from "@/data/skills";
import type { Skill, SkillCategory } from "@/types/content";
import { usePageMeta } from "@/hooks/usePageMeta";
import { useSceneAccent } from "@/hooks/useSceneAccent";

const categoryLabels: Record<SkillCategory, string> = {
  frontend: "Frontend",
  backend: "Backend",
  programming: "Programming",
  tools: "Tools",
  data: "Data",
};

const categoryOrder: SkillCategory[] = ["frontend", "backend", "programming", "tools", "data"];

function ProficiencyDots({ level }: { level: Skill["proficiencyLevel"] }) {
  if (!level) return null;
  const filled = level === "learning" ? 1 : level === "comfortable" ? 2 : 3;
  return (
    <span className="inline-flex gap-0.5 ml-2 align-middle" aria-hidden="true">
      {[1, 2, 3].map((i) => (
        <span
          key={i}
          className={`w-1 h-1 rounded-full ${i <= filled ? "bg-base-text" : "bg-base-surface"}`}
        />
      ))}
    </span>
  );
}

export default function MindScene() {
  usePageMeta("Mind", "Skills and technical knowledge, grouped by what they're for.");
  useSceneAccent("#7fb8ad")

  const grouped = categoryOrder
    .map((cat) => ({ cat, items: skills.filter((s) => s.category === cat) }))
    .filter((g) => g.items.length > 0);

  return (
    <main className="min-h-screen bg-base-bg text-base-text font-body pt-20 pb-24 px-6">
      <div className="max-w-3xl mx-auto">
        <Link
          to="/"
          className="text-base-muted text-sm hover:text-base-text focus:text-base-text focus:outline-none focus:underline"
        >
          ← Back to map
        </Link>

        <h1 className="font-display text-3xl mt-6 mb-2">Mind</h1>
        <p className="text-base-muted mb-12">
          Technologies and tools, grouped by what they're for — not scored.
        </p>

        <div className="space-y-10">
          {grouped.map(({ cat, items }, i) => (
            <section key={cat} aria-labelledby={`mind-cat-${cat}`}>
              <div className="flex items-baseline gap-3 mb-4">
                <span className="font-mono text-xs text-base-muted">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h2 id={`mind-cat-${cat}`} className="font-display text-sm uppercase tracking-widest">
                  {categoryLabels[cat]}
                </h2>
                <span className="flex-1 border-t border-base-surface" aria-hidden="true" />
              </div>
              <ul className="flex flex-wrap gap-2">
                {items.map((skill) => (
                  <li key={skill.name}>
                    <span className="inline-flex items-center border border-base-surface px-3 py-1.5 text-sm hover:bg-base-text hover:text-base-bg focus-within:bg-base-text focus-within:text-base-bg transition-colors duration-150">
                      {skill.name}
                      <ProficiencyDots level={skill.proficiencyLevel} />
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}