import { motion, AnimatePresence } from "motion/react";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

export function ThemeToggle() {
  const { toggleTheme, isDark } = useTheme();

  return (
    <motion.button
      onClick={toggleTheme}
      aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.92 }}
      className="relative w-[52px] h-7 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e91e8c]/60 shrink-0 overflow-hidden"
      style={{
        background: isDark
          ? "linear-gradient(135deg, #e91e8c 0%, #7c3aed 100%)"
          : "linear-gradient(135deg, #f59e0b 0%, #fb923c 100%)",
        boxShadow: isDark
          ? "0 0 14px rgba(233,30,140,0.45), inset 0 1px 0 rgba(255,255,255,0.15)"
          : "0 0 14px rgba(245,158,11,0.45), inset 0 1px 0 rgba(255,255,255,0.25)",
        transition: "background 0.5s ease, box-shadow 0.5s ease",
      }}
    >
      {/* Track icons */}
      <span className="absolute inset-0 flex items-center justify-between px-[6px] pointer-events-none select-none">
        <Sun className="w-3 h-3 text-white/80" />
        <Moon className="w-3 h-3 text-white/80" />
      </span>

      {/* Sliding thumb */}
      <motion.div
        className="absolute top-[3px] w-[22px] h-[22px] bg-white rounded-full shadow-md flex items-center justify-center"
        animate={{ x: isDark ? 25 : 3 }}
        transition={{ type: "spring", stiffness: 500, damping: 35 }}
      >
        <AnimatePresence mode="wait" initial={false}>
          {isDark ? (
            <motion.div
              key="moon"
              initial={{ rotate: -90, opacity: 0, scale: 0.4 }}
              animate={{ rotate: 0, opacity: 1, scale: 1 }}
              exit={{ rotate: 90, opacity: 0, scale: 0.4 }}
              transition={{ duration: 0.18 }}
            >
              <Moon className="w-[11px] h-[11px] text-[#7c3aed]" />
            </motion.div>
          ) : (
            <motion.div
              key="sun"
              initial={{ rotate: 90, opacity: 0, scale: 0.4 }}
              animate={{ rotate: 0, opacity: 1, scale: 1 }}
              exit={{ rotate: -90, opacity: 0, scale: 0.4 }}
              transition={{ duration: 0.18 }}
            >
              <Sun className="w-[11px] h-[11px] text-[#f59e0b]" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.button>
  );
}
