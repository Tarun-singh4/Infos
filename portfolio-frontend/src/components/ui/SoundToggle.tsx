import { useSound } from "@/hooks/useSound";

export function SoundToggle() {
  const { enabled, toggle } = useSound();

  return (
    <button
      onClick={toggle}
      aria-pressed={enabled}
      className="fixed bottom-4 right-4 z-50 border border-base-surface bg-base-bg/80 backdrop-blur-sm px-3 py-1.5 text-xs text-base-muted hover:text-base-text focus:text-base-text focus:outline-none focus:border-base-text transition-colors"
    >
      Sound: {enabled ? "On" : "Off"}
    </button>
  );
}