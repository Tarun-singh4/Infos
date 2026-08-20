import { SceneShell } from "@/components/layout/SceneShell";
import { personalInfo } from "@/data/personal";
import { education } from "@/data/education";

export default function OriginScene() {
  return (
    <SceneShell title="Origin" description={personalInfo.tagline}>
      <p>{personalInfo.introduction}</p>
      <div>
        <h2 className="font-display text-lg mb-2">Education</h2>
        {education.map((e) => (
          <p key={e.institution} className="text-base-muted text-sm">
            {e.degree}, {e.institution} ({e.startDate} – {e.endDate})
          </p>
        ))}
      </div>
    </SceneShell>
  );
}