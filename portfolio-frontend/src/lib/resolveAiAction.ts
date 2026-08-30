import { mapLocations } from "@/config/site";

export function resolveAction(action: string, target?: string): string | null {
  switch (action) {
    case "navigate_to_location": {
      const loc = mapLocations.find((l) => l.id === target);
      return loc?.route ?? null;
    }
    case "open_project":
      return target ? `/lab/${target}` : "/lab";
    case "filter_projects":
      return target ? `/lab?tech=${encodeURIComponent(target)}` : "/lab";  
    case "open_timeline":
      return "/journey";
    case "open_contact":
      return "/contact";
    case "open_skills":
      return "/mind";
    default:
      return null;
  }
}