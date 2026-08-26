import { useEffect } from "react";

export function useSceneAccent(hex: string) {
  useEffect(() => {
    document.documentElement.style.setProperty("--current-accent", hex);
    return () => {
      document.documentElement.style.setProperty("--current-accent", "var(--color-accent-primary)");
    };
  }, [hex]);
}