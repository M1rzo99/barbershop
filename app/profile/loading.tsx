export default function ProfileLoading() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <div className="mb-10 flex items-center gap-6 border-b border-border pb-10">
        <div className="h-20 w-20 animate-pulse rounded-full bg-surface-raised" />
        <div className="space-y-2">
          <div className="h-6 w-36 animate-pulse rounded-sm bg-surface-raised" />
          <div className="h-3 w-48 animate-pulse rounded-sm bg-surface-raised" />
        </div>
      </div>
      <div className="space-y-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="h-20 w-full animate-pulse rounded-sm bg-surface-raised" />
        ))}
      </div>
    </div>
  );
}
