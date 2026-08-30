export function RouteLoadingFallback() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-base-bg" aria-hidden="true">
      <div className="w-1.5 h-1.5 rounded-full bg-base-muted animate-pulse" />
    </main>
  );
}