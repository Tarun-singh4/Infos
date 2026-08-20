import { SceneShell } from "@/components/layout/SceneShell";
import { timeline } from "@/data/timeline";
import { experience } from "@/data/experience";

export default function JourneyScene() {
  return (
    <SceneShell title="Journey" description="Experience and timeline">
      {timeline.map((m) => (
        <p key={m.id} className="text-base-muted text-sm">
          {m.date} — {m.title}
        </p>
      ))}
      {experience.length === 0 && (
        <p className="text-base-muted text-sm italic">No formal experience listed yet.</p>
      )}
    </SceneShell>
  );
}