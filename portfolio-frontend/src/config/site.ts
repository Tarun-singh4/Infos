export interface MapLocation {
  id: string;
  label: string;
  description: string;
  route: string;
}

export const mapLocations: MapLocation[] = [
  { id: "origin", label: "Origin", description: "About me", route: "/origin" },
  { id: "mind", label: "Mind", description: "Skills & technical knowledge", route: "/mind" },
  { id: "lab", label: "Lab", description: "Projects", route: "/lab" },
  { id: "journey", label: "Journey", description: "Experience & timeline", route: "/journey" },
  { id: "playground", label: "Playground", description: "Experiments", route: "/playground" },
  { id: "ai-core", label: "AI Core", description: "AI personal assistant", route: "/ai-core" },
  { id: "contact", label: "Contact Hub", description: "Get in touch", route: "/contact" },
];

export const siteConfig = {
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL ?? "/api",
  enableSound: true,
  enableCustomCursor: true,
  enableIntro: true,
};