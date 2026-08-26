import { Link } from "react-router-dom";
import { projects } from "@/data/projects";
import { ImageWithFallback } from "@/components/media/ImageWithFallback";
import { usePageMeta } from "@/hooks/usePageMeta";
import { useSceneAccent } from "@/hooks/useSceneAccent";

export default function LabScene() {
  usePageMeta("Lab", "Projects, in the order they happened.");
   useSceneAccent("#d97b66");
   
  return (
    <main className="min-h-screen bg-base-bg text-base-text font-body pt-20 pb-24 px-6">
      <div className="max-w-3xl mx-auto">
        <Link
          to="/"
          className="text-base-muted text-sm hover:text-base-text focus:text-base-text focus:outline-none focus:underline"
        >
          ← Back to map
        </Link>

        <h1 className="font-display text-3xl mt-6 mb-2">Lab</h1>
        <p className="text-base-muted mb-12">Projects, in the order they happened.</p>

        <ul className="divide-y divide-base-surface">
          {projects.map((project, i) => (
            <li key={project.id}>
              <Link
                to={`/lab/${project.id}`}
                className="group flex items-center gap-6 py-6 focus:outline-none"
              >
                <span className="font-mono text-xs text-base-muted w-6 shrink-0">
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

        {projects.length === 0 && (
          <p className="text-base-muted text-sm italic">No projects added yet.</p>
        )}
      </div>
    </main>
  );
}