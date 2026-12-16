import { ChevronLeft, ChevronRight } from 'lucide-react';

export interface PaginationProps {
  page: number;
  pageCount: number;
  onPageChange: (page: number) => void;
  ariaLabel?: string;
}

export function Pagination({
  page,
  pageCount,
  onPageChange,
  ariaLabel = 'Pagination'
}: PaginationProps) {
  if (!Number.isInteger(pageCount) || pageCount < 1 || !Number.isInteger(page) || page < 1 || page > pageCount) {
    throw new RangeError('Pagination requires a page between 1 and pageCount, with pageCount of at least 1.');
  }

  const visiblePages = [...new Set([1, page - 1, page, page + 1, pageCount])]
    .filter((pageNumber) => pageNumber >= 1 && pageNumber <= pageCount)
    .sort((left, right) => left - right);
  const pages: Array<number | string> = [];
  visiblePages.forEach((pageNumber, index) => {
    const previousPage = visiblePages[index - 1];
    if (previousPage !== undefined && pageNumber - previousPage > 1) {
      pages.push(`ellipsis-${previousPage}-${pageNumber}`);
    }
    pages.push(pageNumber);
  });

  return (
    <nav aria-label={ariaLabel} className="flex items-center justify-between gap-3">
      <button
        type="button"
        onClick={() => onPageChange(page - 1)}
        disabled={page === 1}
        aria-label="Go to previous page"
        className="inline-flex items-center gap-1 rounded-lg border border-slate-700 px-3 py-2 text-sm text-slate-200 hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-40"
      >
        <ChevronLeft className="h-4 w-4" aria-hidden="true" />
        Previous
      </button>
      <div className="flex items-center gap-1" aria-label={`Page ${page} of ${pageCount}`}>
        {pages.map((pageNumber) => typeof pageNumber === 'number' ? (
          <button
            key={pageNumber}
            type="button"
            onClick={() => onPageChange(pageNumber)}
            aria-label={`Go to page ${pageNumber}`}
            aria-current={pageNumber === page ? 'page' : undefined}
            className="h-9 min-w-9 rounded-lg px-2 text-sm text-slate-300 hover:bg-slate-800 aria-current:bg-blue-600 aria-current:text-white"
          >
            {pageNumber}
          </button>
        ) : (
          <span key={pageNumber} aria-hidden="true" className="px-1 text-slate-500">...</span>
        ))}
      </div>
      <button
        type="button"
        onClick={() => onPageChange(page + 1)}
        disabled={page === pageCount}
        aria-label="Go to next page"
        className="inline-flex items-center gap-1 rounded-lg border border-slate-700 px-3 py-2 text-sm text-slate-200 hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-40"
      >
        Next
        <ChevronRight className="h-4 w-4" aria-hidden="true" />
      </button>
    </nav>
  );
}
