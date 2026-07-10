import React from "react";
import { Link } from "react-router-dom";
import { FiHome, FiChevronRight } from "react-icons/fi";

// ─── Types ───────────────────────────────────────────────────────────────────
export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  /** Extra wrapper class */
  className?: string;
}

// ─── Component ────────────────────────────────────────────────────────────────
const Breadcrumb: React.FC<BreadcrumbProps> = ({ items, className = "" }) => {
  return (
    <nav
      aria-label="Breadcrumb"
      className={`flex items-center flex-wrap gap-1 text-sm ${className}`}
    >
      {/* Home crumb */}
      <Link
        to="/"
        className="flex items-center gap-1 text-gray-400 hover:text-violet-400 transition-colors"
        aria-label="Home"
      >
        <FiHome size={14} />
      </Link>

      {items.map((item, index) => {
        const isLast = index === items.length - 1;

        return (
          <React.Fragment key={index}>
            {/* Separator */}
            <FiChevronRight size={13} className="text-gray-600 flex-shrink-0" />

            {isLast || !item.href ? (
              /* Current / non-linkable crumb */
              <span
                className={`
                  font-medium truncate max-w-[180px]
                  ${isLast ? "text-white" : "text-gray-400 hover:text-violet-400"}
                `}
                aria-current={isLast ? "page" : undefined}
                title={item.label}
              >
                {item.label}
              </span>
            ) : (
              /* Linkable crumb */
              <Link
                to={item.href}
                className="text-gray-400 hover:text-violet-400 transition-colors truncate max-w-[180px]"
                title={item.label}
              >
                {item.label}
              </Link>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
};

export default Breadcrumb;
