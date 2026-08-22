import type { ComponentType } from "react";
import { CursorTrail } from "./CursorTrail";

export interface Experiment {
  id: string;
  title: string;
  description: string;
  Component: ComponentType;
}

export const experiments: Experiment[] = [
  {
    id: "cursor-trail",
    title: "Cursor trail",
    description: "A small canvas-free particle trail that follows the pointer.",
    Component: CursorTrail,
  },
  // ADD_MORE: e.g.
  // { id: "my-experiment", title: "My experiment", description: "...", Component: MyExperiment },
];