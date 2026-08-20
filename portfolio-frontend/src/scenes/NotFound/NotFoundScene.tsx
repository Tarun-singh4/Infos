import { Link } from "react-router-dom";

export default function NotFoundScene() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-base-bg text-base-text font-body">
      <div className="text-center space-y-4">
        <h1 className="font-display text-2xl">Lost in the void</h1>
        <p className="text-base-muted text-sm">This coordinate doesn't exist in this universe.</p>
        <Link
          to="/"
          className="inline-block text-base-text underline underline-offset-4 hover:text-base-muted focus:outline-none focus:ring-2 focus:ring-base-text rounded"
        >
          Return to the map
        </Link>
      </div>
    </main>
  );
}