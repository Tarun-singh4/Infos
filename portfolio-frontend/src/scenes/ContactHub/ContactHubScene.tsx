import { SceneShell } from "@/components/layout/SceneShell";
import { contactInfo } from "@/data/contact";

export default function ContactHubScene() {
  return (
    <SceneShell title="Contact Hub" description="Get in touch">
      <p className="text-base-muted text-sm">{contactInfo.email}</p>
      <p className="text-base-muted text-sm italic">Working contact form coming soon.</p>
    </SceneShell>
  );
}