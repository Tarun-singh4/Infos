import { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import {
  getCurrentAdmin,
  listMessages,
  setMessageRead,
  deleteMessage,
  adminLogout,
  type ContactMessageRecord,
} from "@/lib/adminClient";

type LoadState = "checking" | "ready" | "unauthorized";

export default function AdminDashboardScene() {
  const navigate = useNavigate();
  const [loadState, setLoadState] = useState<LoadState>("checking");
  const [adminEmail, setAdminEmail] = useState("");
  const [messages, setMessages] = useState<ContactMessageRecord[]>([]);
  const [stats, setStats] = useState({ total: 0, unread: 0 });
  const [filter, setFilter] = useState<"all" | "unread">("all");
  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const loadMessages = useCallback(async (activeFilter: "all" | "unread") => {
    try {
      const data = await listMessages(activeFilter === "unread" ? "unread" : undefined);
      setMessages(data.messages);
      setStats(data.stats);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Couldn't load messages");
    }
  }, []);

  useEffect(() => {
    (async () => {
      try {
        const me = await getCurrentAdmin();
        setAdminEmail(me.email);
        setLoadState("ready");
        
      } catch {
        setLoadState("unauthorized");
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (loadState === "ready") loadMessages(filter);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filter]);

  useEffect(() => {
    if (loadState === "unauthorized") navigate("/admin/login");
  }, [loadState, navigate]);

  async function handleToggleRead(msg: ContactMessageRecord) {
    try {
      await setMessageRead(msg._id, !msg.read);
      loadMessages(filter);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Couldn't update message");
    }
  }

  async function handleDelete(id: string) {
    try {
      await deleteMessage(id);
      if (selectedId === id) setSelectedId(null);
      loadMessages(filter);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Couldn't delete message");
    }
  }

  async function handleLogout() {
    await adminLogout().catch(() => {});
    navigate("/admin/login");
  }

  if (loadState === "checking") {
    return (
      <main className="min-h-screen flex items-center justify-center bg-base-bg text-base-muted text-sm">
        Checking session…
      </main>
    );
  }

  if (loadState === "unauthorized") return null;

  const selected = messages.find((m) => m._id === selectedId) ?? null;

  const searchLower = search.trim().toLowerCase();
const visibleMessages = searchLower
  ? messages.filter(
      (m) =>
        m.name.toLowerCase().includes(searchLower) ||
        m.email.toLowerCase().includes(searchLower) ||
        m.subject.toLowerCase().includes(searchLower)
    )
  : messages;

  return (
    <main className="min-h-screen bg-base-bg text-base-text font-body pt-10 pb-24 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-display text-2xl">Admin</h1>
            <p className="text-base-muted text-sm">{adminEmail}</p>
          </div>
          <button
            onClick={handleLogout}
            className="text-sm underline underline-offset-4 text-base-muted hover:text-base-text focus:outline-none focus:text-base-text"
          >
            Log out
          </button>
        </div>

        <div className="flex items-center gap-6 mb-6 text-sm">
          <span className="text-base-muted">{stats.total} total · {stats.unread} unread</span>
          <div className="flex gap-2">
            {(["all", "unread"] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3 py-1 border text-xs uppercase tracking-wide ${
                  filter === f
                    ? "bg-base-text text-base-bg border-base-text"
                    : "border-base-surface text-base-muted hover:text-base-text focus:outline-none focus:text-base-text"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
          <div className="mb-6">
  <label htmlFor="admin-search" className="sr-only">
    Search messages
  </label>
  <input
    id="admin-search"
    type="text"
    value={search}
    onChange={(e) => setSearch(e.target.value)}
    placeholder="Search by name, email, or subject…"
    className="w-full max-w-sm bg-transparent border border-base-surface px-3 py-1.5 text-sm focus:outline-none focus:border-base-text"
  />
</div>
        </div>

        {error && <p role="alert" className="text-red-400 text-sm mb-4">{error}</p>}

        <div className="grid md:grid-cols-[1fr_1.2fr] gap-6">
          <ul className="divide-y divide-base-surface border-t border-b border-base-surface">
            {visibleMessages.length === 0 && <li className="py-6 text-base-muted text-sm italic"> {search ? "No messages match your search." : "No messages."}</li>}
            {visibleMessages.map((msg) => (
              <li key={msg._id}>
                <button
                  onClick={() => setSelectedId(msg._id)}
                  className={`w-full text-left py-3 px-2 transition-colors ${
                    selectedId === msg._id ? "bg-base-surface" : "hover:bg-base-surface/50"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    {!msg.read && <span className="w-1.5 h-1.5 rounded-full bg-base-text shrink-0" aria-label="Unread" />}
                    <span className="text-sm truncate">{msg.subject}</span>
                  </div>
                  <p className="text-base-muted text-xs truncate">
                    {msg.name} · {new Date(msg.createdAt).toLocaleDateString()}
                  </p>
                </button>
              </li>
            ))}
          </ul>

          <div className="border border-base-surface p-4 min-h-[200px]">
            {!selected ? (
              <p className="text-base-muted text-sm italic">Select a message to read it.</p>
            ) : (
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="font-display text-lg">{selected.subject}</h2>
                    <p className="text-base-muted text-sm">{selected.name} · {selected.email}</p>
                  </div>
                  <span
                    className={`text-xs px-2 py-0.5 border shrink-0 ${
                      selected.emailDelivered ? "border-base-surface text-base-muted" : "border-red-400/40 text-red-400"
                    }`}
                  >
                    {selected.emailDelivered ? "Emailed" : "Email failed"}
                  </span>
                </div>

                {selected.company && <p className="text-sm text-base-muted">Company: {selected.company}</p>}
                {selected.reason && <p className="text-sm text-base-muted">Reason: {selected.reason}</p>}

                <p className="text-sm leading-relaxed whitespace-pre-wrap">{selected.message}</p>

                <div className="flex gap-3 pt-2 border-t border-base-surface">
                  <button
                    onClick={() => handleToggleRead(selected)}
                    className="text-sm underline underline-offset-4 text-base-muted hover:text-base-text focus:outline-none focus:text-base-text"
                  >
                    Mark as {selected.read ? "unread" : "read"}
                  </button>
                  <button
                    onClick={() => handleDelete(selected._id)}
                    className="text-sm underline underline-offset-4 text-red-400 hover:text-red-300 focus:outline-none"
                  >
                    Delete
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}