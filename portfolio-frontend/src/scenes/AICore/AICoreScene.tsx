import { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { sendAiMessage } from "@/lib/aiClient";
//import { mapLocations } from "@/config/site";
import { usePageMeta } from "@/hooks/usePageMeta";
import { useSceneAccent } from "@/hooks/useSceneAccent";
import { resolveAction } from "@/lib/resolveAiAction";


interface ChatMessage {
  role: "user" | "assistant";
  text: string;
}

const SUGGESTED_QUESTIONS = [
  "Tell me about his projects.",
  "What technologies does he use?",
  "Show me his strongest project.",
  "How can I contact him?",
];

// function resolveAction(action: string, target?: string): string | null {
//   switch (action) {
//     case "navigate_to_location": {
//       const loc = mapLocations.find((l) => l.id === target);
//       return loc?.route ?? null;
//     }
//     case "open_project":
//       return target ? `/lab/${target}` : "/lab";
//     case "open_timeline":
//       return "/journey";
//     case "open_contact":
//       return "/contact";
//     case "open_skills":
//       return "/mind";
//     default:
//       return null;
//   }
// }

export default function AICoreScene() {

  usePageMeta("AI Core", "Ask the AI assistant about this portfolio.");
   useSceneAccent("#7ba8d9");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  async function handleSend(text: string) {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    setMessages((prev) => [...prev, { role: "user", text: trimmed }]);
    setInput("");
    setLoading(true);
    setError(null);

    try {
      const res = await sendAiMessage(trimmed);
      setMessages((prev) => [...prev, { role: "assistant", text: res.reply }]);
      if (res.action) {
        const route = resolveAction(res.action.action, res.action.target);
        if (route) navigate(route);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-base-bg text-base-text font-body pt-20 pb-8 px-6 flex flex-col">
      <div className="max-w-2xl mx-auto w-full flex flex-col flex-1">
        <div className="flex items-center justify-between mb-6">
          <div>
            <Link to="/" className="text-base-muted text-sm hover:text-base-text focus:text-base-text focus:outline-none focus:underline">
              ← Back to map
            </Link>
            <h1 className="font-display text-3xl mt-2">AI Core</h1>
          </div>
          {messages.length > 0 && (
            <button
              onClick={() => {
                setMessages([]);
                setError(null);
              }}
              className="text-xs text-base-muted hover:text-base-text focus:text-base-text focus:outline-none underline underline-offset-4"
            >
              Reset conversation
            </button>
          )}
        </div>

        <div className="flex-1 overflow-y-auto space-y-4 mb-4 min-h-[300px]">
          {messages.length === 0 && (
            <div>
              <p className="text-base-muted text-sm mb-3">Try asking:</p>
              <div className="flex flex-wrap gap-2">
                {SUGGESTED_QUESTIONS.map((q) => (
                  <button
                    key={q}
                    onClick={() => handleSend(q)}
                    className="border border-base-surface px-3 py-1.5 text-sm text-base-muted hover:text-base-text hover:border-base-text focus:outline-none focus:text-base-text focus:border-base-text transition-colors"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>
          )}

          {messages.map((m, i) => (
            <div
              key={i}
              className={`max-w-[85%] px-4 py-2.5 text-sm leading-relaxed ${
                m.role === "user" ? "ml-auto bg-base-text text-base-bg" : "mr-auto bg-base-surface text-base-text"
              }`}
            >
              {m.text}
            </div>
          ))}

          {loading && (
            <div className="mr-auto bg-base-surface text-base-muted px-4 py-2.5 text-sm w-fit" aria-live="polite">
              Thinking…
            </div>
          )}

          {error && (
            <p role="alert" className="text-sm text-red-400">
              {error}
            </p>
          )}

          <div ref={endRef} />
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend(input);
          }}
          className="flex gap-2 border-t border-base-surface pt-4"
        >
          <label htmlFor="ai-input" className="sr-only">
            Message
          </label>
          <input
            id="ai-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about the projects, skills, or experience…"
            className="flex-1 bg-transparent border border-base-surface px-3 py-2 text-sm focus:outline-none focus:border-base-text"
            disabled={loading}
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="border border-base-text px-4 py-2 text-sm disabled:opacity-40 disabled:cursor-not-allowed hover:bg-base-text hover:text-base-bg focus:outline-none focus:bg-base-text focus:text-base-bg transition-colors"
          >
            Send
          </button>
        </form>
      </div>
    </main>
  );
}