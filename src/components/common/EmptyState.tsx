import React from "react";
import { motion } from "framer-motion";

// ─── Types ───────────────────────────────────────────────────────────────────
interface EmptyStateProps {
  /** A React node for the icon (e.g. a react-icons component) */
  icon?: React.ReactNode;
  title: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
  /** Extra class on the root element */
  className?: string;
}

// ─── Component ────────────────────────────────────────────────────────────────
const EmptyState: React.FC<EmptyStateProps> = ({
  icon,
  title,
  description,
  actionLabel,
  onAction,
  className = "",
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`flex flex-col items-center justify-center text-center py-20 px-6 ${className}`}
    >
      {/* Glowing icon container */}
      {icon && (
        <motion.div
          initial={{ scale: 0.7, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.1, type: "spring", stiffness: 220, damping: 18 }}
          className="relative mb-6"
        >
          {/* Background glow */}
          <div className="absolute inset-0 rounded-full bg-violet-600/20 blur-2xl scale-150" />

          <div className="relative w-24 h-24 rounded-full bg-gray-800 border border-gray-700 flex items-center justify-center text-violet-400 shadow-lg shadow-violet-900/30">
            <span className="text-4xl">{icon}</span>
          </div>
        </motion.div>
      )}

      {/* Title */}
      <motion.h3
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="text-xl font-bold text-white mb-2"
      >
        {title}
      </motion.h3>

      {/* Description */}
      {description && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-gray-400 text-sm max-w-sm leading-relaxed"
        >
          {description}
        </motion.p>
      )}

      {/* Action button */}
      {actionLabel && onAction && (
        <motion.button
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          onClick={onAction}
          className="mt-7 px-6 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-purple-700 text-white text-sm font-semibold shadow-lg shadow-violet-900/40 hover:from-violet-500 hover:to-purple-600 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
        >
          {actionLabel}
        </motion.button>
      )}
    </motion.div>
  );
};

export default EmptyState;
