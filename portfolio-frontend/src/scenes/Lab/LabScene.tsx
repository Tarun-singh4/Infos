import { Link, useSearchParams } from "react-router-dom";
import { projects } from "@/data/projects";
import { ImageWithFallback } from "@/components/media/ImageWithFallback";
import { usePageMeta } from "@/hooks/usePageMeta";
import { useSceneAccent } from "@/hooks/useSceneAccent";
import { filterProjectsByTech, getAllTechnologies } from "@/lib/filterProjects";

export default function LabScene() {
  usePageMeta("Lab", "Projects, in the order they happened.");
  useSceneAccent("#d97b66");

  const [searchParams, setSearchParams] = useSearchParams();
  const activeTech = searchParams.get("tech");

  const allTech = getAllTechnologies(projects);
  const filtered = filterProjectsByTech(projects, activeTech);

  function setTech(tech: string | null) {
    if (tech) {
      setSearchParams({ tech });
    } else {
      setSearchParams({});
    }
  }

  return (
    <main className="min-h-screen bg-base-bg text-base-text font-body pt-28 sm:pt-20 pb-24 px-6">
      <div className="max-w-3xl mx-auto">
        <Link
          to="/"
          className="text-base-muted text-sm hover:text-base-text focus:text-base-text focus:outline-none focus:underline"
        >
          ← Back to map
        </Link>

        <h1 className="font-display text-3xl mt-6 mb-2">Lab</h1>
        <p className="text-base-muted mb-6">Projects, in the order they happened.</p>

        {allTech.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-10" role="group" aria-label="Filter projects by technology">
            <button
              onClick={() => setTech(null)}
              aria-pressed={!activeTech}
              className={`border px-3 py-1 text-xs uppercase tracking-wide transition-colors ${
                !activeTech
                  ? "border-base-text bg-base-text text-base-bg"
                  : "border-base-surface text-base-muted hover:text-base-text focus:outline-none focus:text-base-text"
              }`}
            >
              All
            </button>
            {allTech.map((tech) => {
              const isActive = activeTech === tech;
              return (
                <button
                  key={tech}
                  onClick={() => setTech(tech)}
                  aria-pressed={isActive}
                  className={
                    isActive
                      ? "border px-3 py-1 text-xs uppercase tracking-wide transition-colors border-transparent"
                      : "border px-3 py-1 text-xs uppercase tracking-wide transition-colors border-base-surface text-base-muted hover:text-base-text focus:outline-none focus:text-base-text"
                  }
                  style={
                    isActive
                      ? { backgroundColor: "var(--current-accent)", color: "var(--color-bg)" }
                      : undefined
                  }
                >
                  {tech}
                </button>
              );
            })}
          </div>
        )}

        {filtered.length === 0 ? (
          <p className="text-base-muted text-sm italic">
            {activeTech ? `No projects use ${activeTech} yet.` : "No projects added yet."}
          </p>
        ) : (
          <ul className="divide-y divide-base-surface">
            {filtered.map((project, i) => (
              <li key={project.id}>
                <Link to={`/lab/${project.id}`} className="group flex items-center gap-6 py-6 focus:outline-none">
                  <span className="font-mono text-xs w-6 shrink-0" style={{ color: "var(--current-accent)" }}>
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  <ImageWithFallback
                    src={project.thumbnail}
                    alt=""
                    fallbackLabel="Preview"
                    className="w-20 h-14 object-cover shrink-0 grayscale group-hover:grayscale-0 group-focus:grayscale-0 transition-[filter] duration-300"
                  />

                  <div className="flex-1 min-w-0">
                    <h2 className="font-display text-lg group-hover:underline group-focus:underline underline-offset-4">
                      {project.title}
                    </h2>
                    <p className="text-base-muted text-sm truncate">{project.tagline}</p>
                  </div>

                  <span
                    className="text-base-muted group-hover:text-base-text group-hover:translate-x-1 group-focus:text-base-text group-focus:translate-x-1 transition-all duration-200"
                    aria-hidden="true"
                  >
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}