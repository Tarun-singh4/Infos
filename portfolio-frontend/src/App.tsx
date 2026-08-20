import { personalInfo } from "@/data/personal";
import { mapLocations } from "@/config/site";

export default function App() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-base-bg text-base-text font-body">
      <div className="text-center space-y-4 max-w-md px-6">
        <h1 className="font-display text-2xl">Portfolio scaffold — Phase 1 complete</h1>
        <p className="text-base-muted text-sm">
          Loaded personalInfo.name: <span className="text-base-text">{personalInfo.name}</span>
        </p>
        <p className="text-base-muted text-sm">
          {mapLocations.length} map locations configured: {mapLocations.map((l) => l.label).join(", ")}
        </p>
      </div>
    </main>
  );
}