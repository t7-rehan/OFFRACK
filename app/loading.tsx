export default function Loading() {
  return (
    <main role="status" aria-label="Loading" className="min-h-[70svh] flex-1">
      <div className="h-1 bg-butter motion-safe:animate-pulse" />
    </main>
  );
}
