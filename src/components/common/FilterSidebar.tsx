import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiChevronDown, FiStar, FiX } from "react-icons/fi";

// ─── Types ───────────────────────────────────────────────────────────────────
export interface FilterState {
  categories: string[];
  conditions: string[];
  priceMin: string;
  priceMax: string;
  minRating: number;
}

interface FilterSidebarProps {
  onFilterChange: (filters: FilterState) => void;
  className?: string;
}

// ─── Data ─────────────────────────────────────────────────────────────────────
const CATEGORIES = [
  "Electronics",
  "Clothing",
  "Books",
  "Home & Garden",
  "Sports",
  "Toys & Games",
  "Health & Beauty",
  "Automotive",
  "Jewelry",
  "Music",
];

const CONDITIONS = ["New", "Like New", "Good", "Fair", "For Parts"];

const INITIAL_FILTERS: FilterState = {
  categories: [],
  conditions: [],
  priceMin: "",
  priceMax: "",
  minRating: 0,
};

// ─── Sub-components ───────────────────────────────────────────────────────────
const SectionHeader: React.FC<{
  label: string;
  open: boolean;
  onToggle: () => void;
}> = ({ label, open, onToggle }) => (
  <button
    onClick={onToggle}
    className="w-full flex items-center justify-between py-3 text-sm font-semibold text-gray-200 hover:text-violet-400 transition-colors focus:outline-none"
    aria-expanded={open}
  >
    <span>{label}</span>
    <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.2 }}>
      <FiChevronDown size={16} />
    </motion.span>
  </button>
);

const Divider = () => <div className="border-t border-gray-700/60 my-1" />;

const CheckboxItem: React.FC<{
  label: string;
  checked: boolean;
  onChange: () => void;
}> = ({ label, checked, onChange }) => (
  <label className="flex items-center gap-2.5 cursor-pointer group">
    <div
      onClick={onChange}
      role="checkbox"
      aria-checked={checked}
      tabIndex={0}
      onKeyDown={(e) => e.key === " " && onChange()}
      className={`
        w-4 h-4 rounded border flex-shrink-0 flex items-center justify-center
        transition-all duration-150 cursor-pointer
        ${checked
          ? "bg-violet-600 border-violet-600"
          : "bg-gray-800 border-gray-600 group-hover:border-violet-500"
        }
      `}
    >
      {checked && (
        <svg viewBox="0 0 12 12" fill="none" className="w-3 h-3">
          <path d="M2 6l3 3 5-5" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </div>
    <span
      onClick={onChange}
      className={`text-sm transition-colors ${checked ? "text-violet-300" : "text-gray-400 group-hover:text-gray-200"}`}
    >
      {label}
    </span>
  </label>
);

// ─── Main Component ───────────────────────────────────────────────────────────
const FilterSidebar: React.FC<FilterSidebarProps> = ({
  onFilterChange,
  className = "",
}) => {
  const [filters, setFilters] = useState<FilterState>(INITIAL_FILTERS);
  const [open, setOpen] = useState({
    category: true,
    price: true,
    condition: true,
    rating: true,
  });

  const toggle = (section: keyof typeof open) =>
    setOpen((prev) => ({ ...prev, [section]: !prev[section] }));

  const update = (partial: Partial<FilterState>) => {
    const next = { ...filters, ...partial };
    setFilters(next);
    onFilterChange(next);
  };

  const toggleList = (key: "categories" | "conditions", value: string) => {
    const current = filters[key];
    update({
      [key]: current.includes(value)
        ? current.filter((v) => v !== value)
        : [...current, value],
    });
  };

  const reset = () => {
    setFilters(INITIAL_FILTERS);
    onFilterChange(INITIAL_FILTERS);
  };

  const hasActiveFilters =
    filters.categories.length > 0 ||
    filters.conditions.length > 0 ||
    filters.priceMin !== "" ||
    filters.priceMax !== "" ||
    filters.minRating > 0;

  // ─── Section body animation ─────────────────────────────────────────────
  const sectionBodyVariants = {
    open: { height: "auto", opacity: 1, marginBottom: 8 },
    closed: { height: 0, opacity: 0, marginBottom: 0 },
  };

  return (
    <aside
      className={`w-full bg-gray-900 border border-gray-700/60 rounded-2xl p-5 shadow-lg ${className}`}
      aria-label="Product filters"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-base font-bold text-white">Filters</h3>
        {hasActiveFilters && (
          <button
            onClick={reset}
            className="flex items-center gap-1 text-xs text-violet-400 hover:text-violet-300 transition-colors"
            aria-label="Clear all filters"
          >
            <FiX size={13} />
            Clear all
          </button>
        )}
      </div>

      <Divider />

      {/* ── Category ─────────────────────────────────────────────────────── */}
      <SectionHeader
        label="Category"
        open={open.category}
        onToggle={() => toggle("category")}
      />
      <AnimatePresence initial={false}>
        {open.category && (
          <motion.div
            key="cat"
            variants={sectionBodyVariants}
            initial="closed"
            animate="open"
            exit="closed"
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="flex flex-col gap-2.5 pb-1">
              {CATEGORIES.map((cat) => (
                <CheckboxItem
                  key={cat}
                  label={cat}
                  checked={filters.categories.includes(cat)}
                  onChange={() => toggleList("categories", cat)}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <Divider />

      {/* ── Price Range ───────────────────────────────────────────────────── */}
      <SectionHeader
        label="Price Range"
        open={open.price}
        onToggle={() => toggle("price")}
      />
      <AnimatePresence initial={false}>
        {open.price && (
          <motion.div
            key="price"
            variants={sectionBodyVariants}
            initial="closed"
            animate="open"
            exit="closed"
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="flex items-center gap-2 pb-3">
              <div className="flex-1 relative">
                <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-500 text-xs">$</span>
                <input
                  type="number"
                  min={0}
                  placeholder="Min"
                  value={filters.priceMin}
                  onChange={(e) => update({ priceMin: e.target.value })}
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg pl-6 pr-2 py-2 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-violet-500 transition-colors"
                  aria-label="Minimum price"
                />
              </div>
              <span className="text-gray-600 text-xs flex-shrink-0">to</span>
              <div className="flex-1 relative">
                <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-500 text-xs">$</span>
                <input
                  type="number"
                  min={0}
                  placeholder="Max"
                  value={filters.priceMax}
                  onChange={(e) => update({ priceMax: e.target.value })}
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg pl-6 pr-2 py-2 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-violet-500 transition-colors"
                  aria-label="Maximum price"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <Divider />

      {/* ── Condition ─────────────────────────────────────────────────────── */}
      <SectionHeader
        label="Condition"
        open={open.condition}
        onToggle={() => toggle("condition")}
      />
      <AnimatePresence initial={false}>
        {open.condition && (
          <motion.div
            key="cond"
            variants={sectionBodyVariants}
            initial="closed"
            animate="open"
            exit="closed"
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="flex flex-col gap-2.5 pb-1">
              {CONDITIONS.map((cond) => (
                <CheckboxItem
                  key={cond}
                  label={cond}
                  checked={filters.conditions.includes(cond)}
                  onChange={() => toggleList("conditions", cond)}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <Divider />

      {/* ── Rating ────────────────────────────────────────────────────────── */}
      <SectionHeader
        label="Minimum Rating"
        open={open.rating}
        onToggle={() => toggle("rating")}
      />
      <AnimatePresence initial={false}>
        {open.rating && (
          <motion.div
            key="rating"
            variants={sectionBodyVariants}
            initial="closed"
            animate="open"
            exit="closed"
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="flex flex-col gap-2 pb-3">
              {[4, 3, 2, 1].map((stars) => (
                <button
                  key={stars}
                  onClick={() =>
                    update({ minRating: filters.minRating === stars ? 0 : stars })
                  }
                  aria-pressed={filters.minRating === stars}
                  className={`
                    flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm transition-all
                    ${filters.minRating === stars
                      ? "bg-violet-600/30 border border-violet-500/60 text-violet-300"
                      : "border border-gray-700 text-gray-400 hover:border-violet-500/40 hover:text-gray-200"
                    }
                  `}
                >
                  <div className="flex gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <FiStar
                        key={i}
                        size={12}
                        className={i < stars ? "text-yellow-400 fill-yellow-400" : "text-gray-600"}
                        style={i < stars ? { fill: "#facc15" } : undefined}
                      />
                    ))}
                  </div>
                  <span>& up</span>
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Apply button */}
      {hasActiveFilters && (
        <motion.button
          layout
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-3 w-full py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-purple-700 text-white text-sm font-semibold hover:from-violet-500 hover:to-purple-600 transition-all duration-200 shadow-lg shadow-violet-900/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
          onClick={() => onFilterChange(filters)}
        >
          Apply Filters
        </motion.button>
      )}
    </aside>
  );
};

export default FilterSidebar;

