import type { ComponentType } from "react";
import { CursorTrail } from "./CursorTrail";
import { ColorPaletteGenerator } from "./ColorPaletteGenerator";
import { TypingSpeedTest } from "./TypingSpeedTest";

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
    description: "A small canvas-free particle trail that follows the pointer (or your finger on touch).",
    Component: CursorTrail,
  },
  {
    id: "color-palette",
    title: "Palette generator",
    description: "Generates a random 5-color palette. Click a swatch to copy its hex code.",
    Component: ColorPaletteGenerator,
  },
  {
    id: "typing-test",
    title: "Typing speed test",
    description: "Type the sample sentence to measure your words-per-minute and accuracy.",
    Component: TypingSpeedTest,
  },
];