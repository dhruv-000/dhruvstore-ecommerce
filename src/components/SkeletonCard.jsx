export default function SkeletonCard() {
  return (
    <div className="surface-panel animate-pulse overflow-hidden rounded-3xl p-3 shadow-soft">
      <div className="h-56 rounded-2xl bg-[var(--surface-soft)]" />
      <div className="space-y-3 px-1 pb-2 pt-4">
        <div className="h-4 w-20 rounded bg-[var(--surface-soft)]" />
        <div className="h-4 w-4/5 rounded bg-[var(--surface-soft)]" />
        <div className="h-4 w-3/5 rounded bg-[var(--surface-soft)]" />
        <div className="h-10 rounded-xl bg-[var(--surface-soft)]" />
      </div>
    </div>
  )
}
