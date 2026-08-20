import { SceneShell } from "@/components/layout/SceneShell";
import { projects } from "@/data/projects";

export default function LabScene() {
  return (
    <SceneShell title="Lab" description="Projects">
      {projects.map((p) => (
        <div key={p.id} className="border-t border-base-surface pt-3">
          <h2 className="font-display text-lg">{p.title}</h2>
          <p className="text-base-muted text-sm">{p.tagline}</p>
        </div>
      ))}
    </SceneShell>
  );
}