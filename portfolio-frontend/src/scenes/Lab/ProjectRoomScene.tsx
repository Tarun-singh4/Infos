import { Link, useParams } from "react-router-dom";
import { projects } from "@/data/projects";
import { ImageWithFallback } from "@/components/media/ImageWithFallback";
import { Suspense, lazy } from "react";
import { usePageMeta } from "@/hooks/usePageMeta";

const ProjectCenterpiece = lazy(() =>
  import("@/components/three/ProjectCenterpiece").then((m) => ({ default: m.ProjectCenterpiece }))
);
export default function ProjectRoomScene() {
  const { id } = useParams<{ id: string }>();
  const project = projects.find((p) => p.id === id);

  usePageMeta(project?.title ?? "Project not found", project?.tagline ?? "This project doesn't exist.");

  
  

  if (!project) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-base-bg text-base-text font-body">
        <div className="text-center space-y-4">
          <h1 className="font-display text-2xl">Project not found</h1>
          <Link
            to="/lab"
            className="inline-block text-base-text underline underline-offset-4 hover:text-base-muted focus:outline-none focus:ring-2 focus:ring-base-text rounded"
          >
            Back to the Lab
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-base-bg text-base-text font-body pt-20 pb-24 px-6">
      <div className="max-w-3xl mx-auto">
        <Link
          to="/lab"
          className="text-base-muted text-sm hover:text-base-text focus:text-base-text focus:outline-none focus:underline"
        >
          ← Back to Lab
        </Link>

        <div className="mt-6 mb-8">
          <h1 className="font-display text-3xl mb-2">{project.title}</h1>
          <p className="text-base-muted text-lg">{project.tagline}</p>
        </div>

      {project.featured ? (
  <div className="mb-10">
    <Suspense fallback={<div className="w-full aspect-video bg-base-surface" />}>
      <ProjectCenterpiece />
    </Suspense>
    <p className="text-xs text-base-muted mt-2">Move your pointer over the shape above.</p>
  </div>
) : (
  <ImageWithFallback
    src={project.thumbnail}
    alt={`${project.title} preview`}
    fallbackLabel="Project preview"
    className="w-full aspect-video object-cover mb-10 border border-base-surface"
  />
)}

        <div className="flex flex-wrap gap-4 mb-10 text-sm">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 decoration-base-surface hover:decoration-base-text focus:outline-none focus:decoration-base-text"
            >
              View on GitHub
            </a>
          )}
          {project.liveDemoUrl && (
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 decoration-base-surface hover:decoration-base-text focus:outline-none focus:decoration-base-text"
            >
              Live demo
            </a>
          )}
        </div>

        <div className="space-y-10">
          <p className="text-lg leading-relaxed max-w-prose">{project.description}</p>

          <div className="grid sm:grid-cols-2 gap-8">
            <div>
              <h2 className="font-display text-sm uppercase tracking-widest text-base-muted mb-2">
                Problem
              </h2>
              <p className="text-sm leading-relaxed">{project.problem}</p>
            </div>
            <div>
              <h2 className="font-display text-sm uppercase tracking-widest text-base-muted mb-2">
                Solution
              </h2>
              <p className="text-sm leading-relaxed">{project.solution}</p>
            </div>
          </div>

          <div>
            <h2 className="font-display text-sm uppercase tracking-widest text-base-muted mb-3">
              Technologies
            </h2>
            <ul className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <li key={tech} className="border border-base-surface px-3 py-1 text-sm font-mono">
                  {tech}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-display text-sm uppercase tracking-widest text-base-muted mb-2">
              My role
            </h2>
            <p className="text-sm leading-relaxed">{project.myRole}</p>
          </div>

          {project.challenges && (
            <div>
              <h2 className="font-display text-sm uppercase tracking-widest text-base-muted mb-2">
                Challenges
              </h2>
              <p className="text-sm leading-relaxed">{project.challenges}</p>
            </div>
          )}

          {project.lessonsLearned && (
            <div>
              <h2 className="font-display text-sm uppercase tracking-widest text-base-muted mb-2">
                Lessons learned
              </h2>
              <p className="text-sm leading-relaxed">{project.lessonsLearned}</p>
            </div>
          )}

          {project.gallery.length > 1 && (
            <div>
              <h2 className="font-display text-sm uppercase tracking-widest text-base-muted mb-3">
                Gallery
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {project.gallery.map((img, i) => (
                  <ImageWithFallback
                    key={img + i}
                    src={img}
                    alt={`${project.title} screenshot ${i + 1}`}
                    fallbackLabel="Screenshot"
                    className="w-full aspect-video object-cover border border-base-surface"
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}