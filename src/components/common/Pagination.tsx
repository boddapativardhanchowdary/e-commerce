import React, { useMemo } from "react";
import { FiChevronLeft, FiChevronRight, FiMoreHorizontal } from "react-icons/fi";

// ─── Types ───────────────────────────────────────────────────────────────────
interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  /** Number of page buttons to show around the current page. Default: 1 */
  siblingCount?: number;
}

// ─── Helper: generate page range with ellipsis ───────────────────────────────
const DOTS = "DOTS";

function generateRange(start: number, end: number): number[] {
  const length = end - start + 1;
  return Array.from({ length }, (_, i) => i + start);
}

function usePagination(
  currentPage: number,
  totalPages: number,
  siblingCount: number
): (number | typeof DOTS)[] {
  return useMemo(() => {
    const totalPageNumbers = siblingCount * 2 + 5; // siblings + first + last + 2 dots + current

    if (totalPageNumbers >= totalPages) {
      return generateRange(1, totalPages);
    }

    const leftSiblingIndex = Math.max(currentPage - siblingCount, 1);
    const rightSiblingIndex = Math.min(currentPage + siblingCount, totalPages);

    const showLeftDots = leftSiblingIndex > 2;
    const showRightDots = rightSiblingIndex < totalPages - 1;

    if (!showLeftDots && showRightDots) {
      const leftItemCount = 3 + 2 * siblingCount;
      return [...generateRange(1, leftItemCount), DOTS, totalPages];
    }

    if (showLeftDots && !showRightDots) {
      const rightItemCount = 3 + 2 * siblingCount;
      return [1, DOTS, ...generateRange(totalPages - rightItemCount + 1, totalPages)];
    }

    return [
      1,
      DOTS,
      ...generateRange(leftSiblingIndex, rightSiblingIndex),
      DOTS,
      totalPages,
    ];
  }, [currentPage, totalPages, siblingCount]);
}

// ─── Component ────────────────────────────────────────────────────────────────
const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  onPageChange,
  siblingCount = 1,
}) => {
  const pages = usePagination(currentPage, totalPages, siblingCount);

  if (totalPages <= 1) return null;

  const handlePrev = () => {
    if (currentPage > 1) onPageChange(currentPage - 1);
  };

  const handleNext = () => {
    if (currentPage < totalPages) onPageChange(currentPage + 1);
  };

  // ── Button styles ──────────────────────────────────────────────────────────
  const baseBtn =
    "flex items-center justify-center w-9 h-9 rounded-lg text-sm font-medium transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500";
  const activeBtn =
    "bg-gradient-to-br from-violet-600 to-purple-700 text-white shadow-md shadow-violet-900/50";
  const inactiveBtn =
    "bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-white border border-gray-700";
  const disabledBtn =
    "bg-gray-800/50 text-gray-600 cursor-not-allowed border border-gray-700/50";
  const navBtn =
    "px-3 bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-white border border-gray-700 gap-1";

  return (
    <nav
      aria-label="Pagination"
      className="flex items-center gap-1.5 flex-wrap justify-center"
    >
      {/* Previous */}
      <button
        onClick={handlePrev}
        disabled={currentPage === 1}
        aria-label="Previous page"
        className={`${baseBtn} ${navBtn} ${currentPage === 1 ? disabledBtn : ""}`}
      >
        <FiChevronLeft size={16} />
        <span className="hidden sm:inline text-xs">Prev</span>
      </button>

      {/* Page numbers */}
      {pages.map((page, idx) =>
        page === DOTS ? (
          <span
            key={`dots-${idx}`}
            className="w-9 h-9 flex items-center justify-center text-gray-500"
            aria-hidden="true"
          >
            <FiMoreHorizontal size={16} />
          </span>
        ) : (
          <button
            key={page}
            onClick={() => onPageChange(page as number)}
            aria-label={`Page ${page}`}
            aria-current={page === currentPage ? "page" : undefined}
            className={`${baseBtn} ${page === currentPage ? activeBtn : inactiveBtn}`}
          >
            {page}
          </button>
        )
      )}

      {/* Next */}
      <button
        onClick={handleNext}
        disabled={currentPage === totalPages}
        aria-label="Next page"
        className={`${baseBtn} ${navBtn} ${currentPage === totalPages ? disabledBtn : ""}`}
      >
        <span className="hidden sm:inline text-xs">Next</span>
        <FiChevronRight size={16} />
      </button>
    </nav>
  );
};

export default Pagination;
