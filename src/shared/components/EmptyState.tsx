export function EmptyState({ message }: { message: string }) {
  return (
    <p
      role="status"
      className="rounded-2xl border border-dashed border-line bg-surface-raised px-6 py-12 text-center text-sm text-ink-muted"
    >
      {message}
    </p>
  )
}
