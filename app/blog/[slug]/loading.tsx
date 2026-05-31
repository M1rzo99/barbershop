export default function PostLoading() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 space-y-6">
      <div className="h-3 w-20 animate-pulse rounded-sm bg-surface-raised" />
      <div className="h-10 w-3/4 animate-pulse rounded-sm bg-surface-raised" />
      <div className="h-4 w-full animate-pulse rounded-sm bg-surface-raised" />
      <div className="space-y-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className={`h-4 animate-pulse rounded-sm bg-surface-raised ${i % 3 === 2 ? "w-2/3" : "w-full"}`} />
        ))}
      </div>
    </div>
  );
}
