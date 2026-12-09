import { cn } from '@/shared/utils/cn'

type PaginationProps = {
  page: number
  pages: number
  hrefFor: (page: number) => string
}

const baseItem =
  'inline-flex min-w-9 items-center justify-center rounded-lg border px-3 py-1.5 text-sm transition-colors duration-150'

export function Pagination({ page, pages, hrefFor }: PaginationProps) {
  const numbers = Array.from({ length: pages }, (_, index) => index + 1)

  return (
    <nav
      aria-label="Navigasi halaman"
      className="mt-8 flex flex-wrap items-center justify-center gap-2"
    >
      {page > 1 ? (
        <a
          className={cn(
            baseItem,
            'border-line bg-surface-raised text-ink-muted hover:border-brand hover:text-brand-strong',
          )}
          href={hrefFor(page - 1)}
        >
          Sebelumnya
        </a>
      ) : (
        <span
          aria-disabled="true"
          className={cn(baseItem, 'border-line bg-surface-muted text-ink-muted opacity-50')}
        >
          Sebelumnya
        </span>
      )}

      {numbers.map((number) =>
        number === page ? (
          <span
            key={number}
            aria-current="page"
            className={cn(
              baseItem,
              'border-brand bg-brand font-semibold text-on-brand',
            )}
          >
            {number}
          </span>
        ) : (
          <a
            key={number}
            className={cn(
              baseItem,
              'border-line bg-surface-raised text-ink-muted hover:border-brand hover:text-brand-strong',
            )}
            href={hrefFor(number)}
          >
            {number}
          </a>
        ),
      )}

      {page < pages ? (
        <a
          className={cn(
            baseItem,
            'border-line bg-surface-raised text-ink-muted hover:border-brand hover:text-brand-strong',
          )}
          href={hrefFor(page + 1)}
        >
          Berikutnya
        </a>
      ) : (
        <span
          aria-disabled="true"
          className={cn(baseItem, 'border-line bg-surface-muted text-ink-muted opacity-50')}
        >
          Berikutnya
        </span>
      )}
    </nav>
  )
}
