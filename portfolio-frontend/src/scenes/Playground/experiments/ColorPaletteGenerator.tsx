import { useState } from "react";

function randomPalette(): string[] {
  const baseHue = Math.floor(Math.random() * 360);
  return Array.from({ length: 5 }, (_, i) => {
    const hue = (baseHue + i * (360 / 5)) % 360;
    const sat = 35 + Math.random() * 25;
    const light = 45 + Math.random() * 20;
    return hslToHex(hue, sat, light);
  });
}

function hslToHex(h: number, s: number, l: number): string {
  s /= 100;
  l /= 100;
  const k = (n: number) => (n + h / 30) % 12;
  const a = s * Math.min(l, 1 - l);
  const f = (n: number) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  const toHex = (n: number) =>
    Math.round(255 * f(n)).toString(16).padStart(2, "0");
  return `#${toHex(0)}${toHex(8)}${toHex(4)}`;
}

export function ColorPaletteGenerator() {
  const [palette, setPalette] = useState<string[]>(randomPalette);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  function handleCopy(hex: string, index: number) {
    navigator.clipboard.writeText(hex).then(() => {
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex(null), 1200);
    });
  }

  return (
    <div>
      <div className="flex h-40 border border-base-surface overflow-hidden mb-3">
        {palette.map((hex, i) => (
          <button
            key={hex + i}
            onClick={() => handleCopy(hex, i)}
            className="flex-1 flex items-end justify-center pb-2 text-xs font-mono transition-transform hover:flex-[1.3] focus:outline-none"
            style={{ backgroundColor: hex, color: "#00000099" }}
          >
            {copiedIndex === i ? "Copied!" : hex}
          </button>
        ))}
      </div>
      <button
        onClick={() => setPalette(randomPalette())}
        className="border border-base-surface px-3 py-1.5 text-sm text-base-muted hover:text-base-text hover:border-base-text focus:outline-none focus:text-base-text transition-colors"
      >
        Generate new palette
      </button>
    </div>
  );
}