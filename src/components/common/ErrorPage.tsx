import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { FiHome, FiAlertCircle } from "react-icons/fi";

// ─── Floating particle helper ─────────────────────────────────────────────────
interface Particle {
  id: number;
  size: number;
  x: number;
  y: number;
  duration: number;
  delay: number;
}

const generateParticles = (count: number): Particle[] =>
  Array.from({ length: count }, (_, i) => ({
    id: i,
    size: Math.random() * 4 + 2,
    x: Math.random() * 100,
    y: Math.random() * 100,
    duration: Math.random() * 8 + 6,
    delay: Math.random() * 4,
  }));

const particles = generateParticles(20);

// ─── Component ────────────────────────────────────────────────────────────────
interface ErrorPageProps {
  /** HTTP status code to display. Defaults to 404. */
  code?: number;
  title?: string;
  message?: string;
}

const ErrorPage: React.FC<ErrorPageProps> = ({
  code = 404,
  title = "Page Not Found",
  message = "Oops! The page you're looking for seems to have wandered off into the digital void.",
}) => {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen bg-gray-950 flex items-center justify-center overflow-hidden">
      {/* Ambient background blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-violet-900/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-pink-900/15 rounded-full blur-3xl" />
      </div>

      {/* Floating particles */}
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-violet-500/20"
          style={{
            width: p.size,
            height: p.size,
            left: `${p.x}%`,
            top: `${p.y}%`,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.2, 0.6, 0.2],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-lg">
        {/* Alert icon */}
        <motion.div
          initial={{ scale: 0, rotate: -20 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.1 }}
          className="mb-6 w-16 h-16 rounded-full bg-violet-900/40 border border-violet-700/50 flex items-center justify-center text-violet-400"
        >
          <FiAlertCircle size={28} />
        </motion.div>

        {/* Giant 404 number */}
        <div className="relative select-none mb-4">
          {/* Shadow / echo layers */}
          <span
            className="absolute inset-0 flex items-center justify-center text-[10rem] sm:text-[13rem] font-black text-violet-800/20 blur-sm translate-y-2"
            aria-hidden="true"
          >
            {code}
          </span>

          <motion.span
            initial={{ opacity: 0, y: 40, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: "spring", stiffness: 150, damping: 18, delay: 0.2 }}
            className="relative block text-[10rem] sm:text-[13rem] font-black leading-none bg-gradient-to-b from-violet-300 via-violet-500 to-purple-800 bg-clip-text text-transparent"
          >
            {code}
          </motion.span>
        </div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="text-2xl sm:text-3xl font-bold text-white mb-3"
        >
          {title}
        </motion.h1>

        {/* Message */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="text-gray-400 text-sm sm:text-base leading-relaxed mb-8"
        >
          {message}
        </motion.p>

        {/* Action buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => navigate("/")}
            className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-purple-700 text-white font-semibold text-sm shadow-xl shadow-violet-900/40 hover:from-violet-500 hover:to-purple-600 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
          >
            <FiHome size={16} />
            Back to Home
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => navigate(-1)}
            className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gray-800 border border-gray-700 text-gray-300 font-semibold text-sm hover:bg-gray-700 hover:text-white transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-gray-500"
          >
            Go Back
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
};

export default ErrorPage;
