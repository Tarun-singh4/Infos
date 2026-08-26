import { Link } from "react-router-dom";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { timeline } from "@/data/timeline";
import { experience } from "@/data/experience";
import type { TimelineMilestone } from "@/types/content";
import { usePageMeta } from "@/hooks/usePageMeta";
import { useSceneAccent } from "@/hooks/useSceneAccent";
gsap.registerPlugin(ScrollTrigger);
const categoryLabel: Record<TimelineMilestone["category"], string> = {
  education: "Education",
  project: "Project",
  work: "Work",
  achievement: "Achievement",
  goal: "Goal",
  experience: "Experience",
};

export default function JourneyScene() {
usePageMeta("Journey", "The path so far — experience and milestones.");
useSceneAccent("#a68fd9");
  const listRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion || !listRef.current) return;

    const items = listRef.current.querySelectorAll("li");
    const triggers = Array.from(items).map((item) =>
      gsap.fromTo(
        item,
        { opacity: 0, x: -12 },
        {
          opacity: 1,
          x: 0,
          duration: 0.5,
          ease: "power2.out",
          scrollTrigger: {
            trigger: item,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      )
    );

    return () => {
      triggers.forEach((t) => t.scrollTrigger?.kill());
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <main className="min-h-screen bg-base-bg text-base-text font-body pt-20 pb-24 px-6">
      <div className="max-w-2xl mx-auto">
        <Link
          to="/"
          className="text-base-muted text-sm hover:text-base-text focus:text-base-text focus:outline-none focus:underline"
        >
          ← Back to map
        </Link>

        <h1 className="font-display text-3xl mt-6 mb-2">Journey</h1>
        <p className="text-base-muted mb-12">The path so far.</p>

        {timeline.length > 0 && (
          <ol ref={listRef} className="relative border-l border-base-surface ml-1.5">
            {timeline.map((milestone) => (
              <li key={milestone.id} className="relative pl-8 pb-10 last:pb-0">
                <span
                  className="absolute -left-[5px] top-1.5 w-[9px] h-[9px] rounded-full bg-base-bg border border-base-text"
                  aria-hidden="true"
                />
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-1">
                  <span className="font-mono text-xs text-base-muted">{milestone.date}</span>
                  <span className="text-xs uppercase tracking-widest text-base-muted border border-base-surface px-2 py-0.5">
                    {categoryLabel[milestone.category]}
                  </span>
                </div>
                <h2 className="font-display text-lg mb-1">{milestone.title}</h2>
                <p className="text-sm text-base-muted leading-relaxed max-w-prose">
                  {milestone.description}
                </p>
              </li>
            ))}
          </ol>
        )}

        {timeline.length === 0 && (
          <p className="text-base-muted text-sm italic mb-12">No milestones added yet.</p>
        )}

        <div className="mt-16">
          <h2 className="font-display text-sm uppercase tracking-widest text-base-muted mb-4">
            Experience
          </h2>
          {experience.length === 0 ? (
            <p className="text-base-muted text-sm italic">
              No formal work experience yet — currently focused on independent projects.
            </p>
          ) : (
            <div className="space-y-6">
              {experience.map((entry) => (
                <div key={entry.title + entry.organization} className="border-l border-base-surface pl-4">
                  <p className="text-base-text">
                    {entry.title} · {entry.organization}
                  </p>
                  <p className="text-base-muted text-sm mb-2">
                    {entry.startDate} to {entry.endDate}
                  </p>
                  <ul className="list-disc list-inside text-sm text-base-muted space-y-1">
                    {entry.responsibilities.map((r) => (
                      <li key={r}>{r}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}