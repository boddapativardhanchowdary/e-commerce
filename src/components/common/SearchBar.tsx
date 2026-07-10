import React, { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiSearch, FiX } from "react-icons/fi";

// ─── Types ───────────────────────────────────────────────────────────────────
interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit?: (value: string) => void;
  placeholder?: string;
  /** Show the bar in "expanded always" mode vs collapsible icon-first */
  alwaysExpanded?: boolean;
  className?: string;
}

// ─── Component ────────────────────────────────────────────────────────────────
const SearchBar: React.FC<SearchBarProps> = ({
  value,
  onChange,
  onSubmit,
  placeholder = "Search products…",
  alwaysExpanded = true,
  className = "",
}) => {
  const [focused, setFocused] = useState(false);
  const [expanded, setExpanded] = useState(alwaysExpanded);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleToggle = () => {
    if (!alwaysExpanded) {
      setExpanded((prev) => {
        if (!prev) {
          setTimeout(() => inputRef.current?.focus(), 50);
        }
        return !prev;
      });
    }
  };

  const handleClear = () => {
    onChange("");
    inputRef.current?.focus();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit?.(value);
    inputRef.current?.blur();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Escape") {
      if (!alwaysExpanded) {
        setExpanded(false);
      } else {
        handleClear();
      }
      inputRef.current?.blur();
    }
  };

  const isActive = focused || value.length > 0;

  return (
    <form
      onSubmit={handleSubmit}
      className={`relative flex items-center ${className}`}
      role="search"
    >
      {/* Animated container */}
      <motion.div
        layout
        transition={{ type: "spring", stiffness: 300, damping: 28 }}
        className={`
          relative flex items-center overflow-hidden
          bg-gray-800/80 border rounded-xl
          transition-all duration-300
          ${isActive ? "border-violet-500/70 shadow-md shadow-violet-900/30" : "border-gray-700"}
          ${expanded ? "w-full" : "w-10"}
        `}
      >
        {/* Search icon / toggle button */}
        <button
          type={expanded ? "submit" : "button"}
          onClick={handleToggle}
          aria-label="Search"
          className="flex-shrink-0 w-10 h-10 flex items-center justify-center text-gray-400 hover:text-violet-400 transition-colors focus:outline-none"
        >
          <FiSearch size={17} />
        </button>

        {/* Input */}
        <AnimatePresence>
          {expanded && (
            <motion.input
              key="search-input"
              ref={inputRef}
              type="text"
              value={value}
              onChange={(e) => onChange(e.target.value)}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              onKeyDown={handleKeyDown}
              placeholder={placeholder}
              autoComplete="off"
              aria-label={placeholder}
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: "100%" }}
              exit={{ opacity: 0, width: 0 }}
              transition={{ duration: 0.25 }}
              className="flex-1 min-w-0 bg-transparent text-sm text-white placeholder-gray-500 focus:outline-none pr-2 py-2"
            />
          )}
        </AnimatePresence>

        {/* Clear button */}
        <AnimatePresence>
          {expanded && value.length > 0 && (
            <motion.button
              key="clear-btn"
              type="button"
              onClick={handleClear}
              aria-label="Clear search"
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              transition={{ duration: 0.15 }}
              className="flex-shrink-0 mr-2 p-0.5 rounded-full text-gray-500 hover:text-white hover:bg-gray-700 transition-colors focus:outline-none"
            >
              <FiX size={14} />
            </motion.button>
          )}
        </AnimatePresence>
      </motion.div>
    </form>
  );
};

export default SearchBar;
