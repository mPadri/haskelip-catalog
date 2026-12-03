import { cn } from '@/shared/utils/cn'

type FilterChipProps = {
  label: string
  isActive: boolean
  onSelect: () => void
}

export function FilterChip({ label, isActive, onSelect }: FilterChipProps) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={isActive}
      className={cn(
        'rounded-full border px-3 py-1.5 text-sm transition-colors duration-150',
        isActive
          ? 'border-brand bg-brand font-semibold text-on-brand'
          : 'border-line bg-surface-raised text-ink-muted hover:border-brand hover:text-brand-strong',
      )}
    >
      {label}
    </button>
  )
}
