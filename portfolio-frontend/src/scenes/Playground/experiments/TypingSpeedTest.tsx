import { useState, useRef } from "react";

const SAMPLE_TEXTS = [
  `The best software is not always the most complicated.
It is often the software that quietly solves a real problem,
gets out of the user's way, and makes everyday work easier.`,

  `A developer's journey is rarely a straight line.
Sometimes you build something that works perfectly.
Sometimes you spend three hours fixing one tiny bug.
Both experiences teach you something valuable.`,

  `Technology moves quickly, but good fundamentals never become useless.
Understanding how things work is more important than simply knowing
which framework is popular today. Build, experiment, break things,
fix them, and keep learning along the way.`,

  `Imagine opening a website and discovering something unexpected.
Instead of another collection of cards and buttons,
you find an environment that responds to your actions.
The interface moves, the content changes, and every interaction
feels intentional. That is what makes a digital experience memorable.`,

  `Great products usually begin with a simple question:
What problem are we actually trying to solve?

From there, everything else follows.
The design, the technology, the features, and even the animations
should have a purpose. A beautiful interface is useful,
but a useful interface that people enjoy using is even better.
That is the difference between building a website
and building an experience.`,];

export function TypingSpeedTest() {
  const [sample] = useState(() => SAMPLE_TEXTS[Math.floor(Math.random() * SAMPLE_TEXTS.length)]);
  const [input, setInput] = useState("");
  const [startTime, setStartTime] = useState<number | null>(null);
  const [result, setResult] = useState<{ wpm: number; accuracy: number } | null>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  function handleChange(value: string) {
  if (result) return;

  if (startTime === null && value.length > 0) {
    setStartTime(Date.now());
  }

  setInput(value);

  // Calculate accuracy based only on characters typed so far
  let correct = 0;

  for (let i = 0; i < value.length; i++) {
    if (value[i] === sample[i]) {
      correct++;
    }
  }

  const accuracy =
    value.length > 0
      ? Math.round((correct / value.length) * 100)
      : 100;

  // Finish when the complete sample has been typed
  if (value.length >= sample.length) {
    const elapsedMinutes =
      (Date.now() - (startTime ?? Date.now())) / 60000;

    const words = sample.trim().split(/\s+/).length;

    const wpm = Math.round(
      words / Math.max(elapsedMinutes, 0.01)
    );

    setResult({
      wpm,
      accuracy,
    });
  }
}

  function reset() {
    setInput("");
    setStartTime(null);
    setResult(null);
    inputRef.current?.focus();
  }

  return (
    <div>
      <p className="font-mono text-sm leading-relaxed mb-4 p-3 border border-base-surface">
  {sample.split("").map((char, i) => {
    const typedChar = input[i];

    let color = "text-base-muted";

    if (typedChar !== undefined) {
      if (typedChar === char) {
        color = "text-base-text";
      } else {
        color = "text-red-400 underline";
      }
    }

    return (
      <span key={i} className={color}>
        {char}
      </span>
    );
  })}
</p>-

      <textarea
        ref={inputRef}
        value={input}
        onChange={(e) => handleChange(e.target.value)}
        disabled={Boolean(result)}
        rows={2}
        placeholder="Start typing to begin…"
        className="w-full bg-transparent border border-base-surface px-3 py-2 text-sm font-mono focus:outline-none focus:border-base-text resize-none disabled:opacity-50"
      />

      {result && (
        <div className="mt-3 flex items-center gap-4">
          <p className="text-sm">
            {result.wpm} WPM · {result.accuracy}% accuracy
          </p>
          <button
            onClick={reset}
            className="text-sm underline underline-offset-4 text-base-muted hover:text-base-text focus:outline-none focus:text-base-text"
          >
            Try again
          </button>
        </div>
      )}
    </div>
  );
}