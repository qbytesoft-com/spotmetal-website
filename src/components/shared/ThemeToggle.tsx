"use client";

import { Moon, Sun } from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { useThemeMode } from '../../lib/themeMode';

interface ThemeToggleProps {
  className?: string;
}

export function ThemeToggle({ className = '' }: ThemeToggleProps) {
  const [theme, setTheme] = useThemeMode();
  const reduced = useReducedMotion();
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      aria-pressed={isDark}
      title={isDark ? 'Light mode' : 'Dark mode'}
      className={`inline-flex size-9 items-center justify-center rounded-full border border-[#E7E2D8] bg-white text-[#141413] shadow-[0_1px_2px_rgba(20,20,19,0.06)] transition-colors hover:border-[#C5B9A3] hover:bg-[#F3EFE8] dark:border-[#262422] dark:bg-[#131315] dark:text-[#F5F2EB] dark:hover:border-[#3D3934] dark:hover:bg-[#1C1B19] cursor-pointer ${className}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        {isDark ? (
          <motion.span
            key="sun"
            initial={reduced ? undefined : { opacity: 0, rotate: -45, scale: 0.7 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={reduced ? undefined : { opacity: 0, rotate: 45, scale: 0.7 }}
            transition={{ duration: reduced ? 0 : 0.18 }}
            className="grid place-items-center"
          >
            <Sun className="size-4 text-[#D4AF37]" aria-hidden="true" />
          </motion.span>
        ) : (
          <motion.span
            key="moon"
            initial={reduced ? undefined : { opacity: 0, rotate: 45, scale: 0.7 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={reduced ? undefined : { opacity: 0, rotate: -45, scale: 0.7 }}
            transition={{ duration: reduced ? 0 : 0.18 }}
            className="grid place-items-center"
          >
            <Moon className="size-4 text-[#141413]" aria-hidden="true" />
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}
