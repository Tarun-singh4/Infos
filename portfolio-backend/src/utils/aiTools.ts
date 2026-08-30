export const ALLOWED_AI_ACTIONS = [
  "navigate_to_location",
  "open_project",
   "filter_projects",
  "open_timeline",
  "open_contact",
  "open_skills",
] as const;

export type AiActionName = (typeof ALLOWED_AI_ACTIONS)[number];

export interface AiAction {
  action: AiActionName;
  target?: string;
}

export function isAllowedAiAction(action: string): action is AiActionName {
  return (ALLOWED_AI_ACTIONS as readonly string[]).includes(action);
}