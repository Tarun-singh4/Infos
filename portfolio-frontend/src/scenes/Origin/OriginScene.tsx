import { Link } from "react-router-dom";
import { personalInfo } from "@/data/personal";
import { education } from "@/data/education";
import { ImageWithFallback } from "@/components/media/ImageWithFallback";
import { usePageMeta } from "@/hooks/usePageMeta";
import { useSceneAccent } from "@/hooks/useSceneAccent";


export default function OriginScene() {
  usePageMeta("Origin", personalInfo.tagline);
  useSceneAccent("#d9a066");

  return (
    <main className="min-h-screen bg-base-bg text-base-text font-body pt-20 pb-24 px-6 overflow-hidden">
      <div className="max-w-5xl mx-auto">
        <Link
          to="/"
          className="text-base-muted text-sm hover:text-base-text focus:text-base-text focus:outline-none focus:underline"
        >
          ← Back to map
        </Link>

        <div className="relative mt-6 mb-10">
          <h1
            aria-hidden="true"
            className="font-display font-bold leading-[0.85] select-none text-base-surface"
            style={{ fontSize: "clamp(3.5rem, 12vw, 9rem)" }}
          >
            {personalInfo.name}
          </h1>
          <p className="sr-only">{personalInfo.name}</p>

          <ImageWithFallback
            src={personalInfo.profileImage}
            alt={personalInfo.name}
            fallbackLabel="Profile photo"
            className="absolute top-1/2 right-0 -translate-y-1/2 w-40 h-52 md:w-56 md:h-72 object-cover grayscale hover:grayscale-0 transition-[filter] duration-500"
            style={{ clipPath: "polygon(15% 0%, 100% 0%, 85% 100%, 0% 100%)" }}
          />
        </div>

        <div className="grid md:grid-cols-[2fr_1fr] gap-12">
          <div className="space-y-8">
            <p className="text-lg leading-relaxed max-w-prose">{personalInfo.introduction}</p>

            {personalInfo.location && (
              <p className="text-base-muted text-sm font-mono">{personalInfo.location}</p>
            )}

            {education.length > 0 && (
              <div>
                <h2 className="font-display text-sm uppercase tracking-widest text-base-muted mb-3">
                  Education
                </h2>
                <div className="space-y-3">
                  {education.map((e) => (
                    <div key={e.institution} className="border-l border-base-surface pl-4">
                      <p className="text-base-text">
                        {e.degree} · {e.field}
                      </p>
                      <p className="text-base-muted text-sm">
                        {e.institution} — {e.startDate} to {e.endDate}
                      </p>
                      {e.details && <p className="text-base-muted text-sm mt-1">{e.details}</p>}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="space-y-8">
            {personalInfo.currentGoals.length > 0 && (
              <div>
                <h2 className="font-display text-sm uppercase tracking-widest text-base-muted mb-3">
                  Currently
                </h2>
                <ul className="space-y-2">
                  {personalInfo.currentGoals.map((goal) => (
                    <li key={goal} className="text-sm flex gap-2">
                      <span className="text-accent-primary" aria-hidden="true">→</span>
                      {goal}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {personalInfo.socialLinks.length > 0 && (
              <div>
                <h2 className="font-display text-sm uppercase tracking-widest text-base-muted mb-3">
                  Elsewhere
                </h2>
                <div className="flex flex-col gap-1">
                  {personalInfo.socialLinks.map((link) => (
                    <a
                      key={link.label}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm underline underline-offset-4 decoration-base-surface hover:decoration-base-text focus:outline-none focus:decoration-base-text w-fit"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>
            )}
            {personalInfo.resumeUrl && (
  <a
    href={personalInfo.resumeUrl}
    download
    className="inline-flex items-center gap-2 border border-base-surface px-4 py-2 text-sm hover:border-base-text focus:outline-none focus:border-base-text transition-colors w-fit"
  >
    <span aria-hidden="true">↓</span>
    Download résumé
  </a>
)}
          </div>
        </div>
      </div>
    </main>
  );
}