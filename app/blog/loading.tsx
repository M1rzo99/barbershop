export default function BlogLoading() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div className="mb-14 space-y-3">
        <div className="h-3 w-24 animate-pulse rounded-sm bg-surface-raised" />
        <div className="h-8 w-48 animate-pulse rounded-sm bg-surface-raised" />
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="border border-border bg-surface p-6 space-y-3">
            <div className="h-3 w-20 animate-pulse rounded-sm bg-surface-raised" />
            <div className="h-6 w-full animate-pulse rounded-sm bg-surface-raised" />
            <div className="h-16 w-full animate-pulse rounded-sm bg-surface-raised" />
          </div>
        ))}
      </div>
    </div>
  );
}
