export function ProductGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 gap-x-3 gap-y-10 md:grid-cols-3 md:gap-x-5 lg:grid-cols-4">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="animate-pulse">
          <div className="aspect-[4/5] rounded-2xl bg-sand md:rounded-3xl" />
          <div className="mt-4 h-4 w-3/4 rounded bg-sand" />
          <div className="mt-2 h-3.5 w-1/3 rounded bg-sand" />
        </div>
      ))}
    </div>
  );
}
