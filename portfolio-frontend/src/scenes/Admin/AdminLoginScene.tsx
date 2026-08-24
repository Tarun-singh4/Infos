import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { adminLogin } from "@/lib/adminClient";

export default function AdminLoginScene() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await adminLogin(email, password);
      navigate("/admin");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-base-bg text-base-text font-body flex items-center justify-center px-6">
      <div className="w-full max-w-sm">
        <Link to="/" className="text-base-muted text-sm hover:text-base-text focus:text-base-text focus:outline-none focus:underline">
          ← Back to map
        </Link>

        <h1 className="font-display text-2xl mt-6 mb-8">Admin</h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="email" className="block text-sm mb-1">Email</label>
            <input
              id="email"
              type="email"
              autoComplete="username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full bg-transparent border border-base-surface px-3 py-2 text-sm focus:outline-none focus:border-base-text"
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm mb-1">Password</label>
            <input
              id="password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full bg-transparent border border-base-surface px-3 py-2 text-sm focus:outline-none focus:border-base-text"
            />
          </div>

          {error && <p role="alert" className="text-red-400 text-sm">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full border border-base-text px-4 py-2.5 text-sm disabled:opacity-40 disabled:cursor-not-allowed hover:bg-base-text hover:text-base-bg focus:outline-none focus:bg-base-text focus:text-base-bg transition-colors"
          >
            {loading ? "Signing in…" : "Sign in"}
          </button>
        </form>
      </div>
    </main>
  );
}