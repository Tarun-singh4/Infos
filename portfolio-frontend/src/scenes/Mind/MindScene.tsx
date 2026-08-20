import { SceneShell } from "@/components/layout/SceneShell";
import { skills } from "@/data/skills";
import type { SkillCategory } from "@/types/content";

const categories: SkillCategory[] = ["frontend", "backend", "programming", "tools", "data"];

export default function MindScene() {
  return (
    <SceneShell title="Mind" description="Skills and technical knowledge">
      {categories.map((cat) => {
        const items = skills.filter((s) => s.category === cat);
        if (items.length === 0) return null;
        return (
          <div key={cat}>
            <h2 className="font-display text-lg mb-1 capitalize">{cat}</h2>
            <p className="text-base-muted text-sm">{items.map((s) => s.name).join(", ")}</p>
          </div>
        );
      })}
    </SceneShell>
  );
}