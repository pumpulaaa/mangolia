import { AnimatePresence, motion } from "framer-motion";
import { BorjgaliIcon } from "./GeorgianEmblems";

interface BorjgaliTransitionProps {
  visible: boolean;
  label: string;
  variant?: "fullscreen" | "language";
}

export function BorjgaliTransition({
  visible,
  label,
  variant = "fullscreen",
}: BorjgaliTransitionProps) {
  if (variant === "language") {
    return (
      <AnimatePresence>
        {visible && (
          <motion.div
            className="pointer-events-none fixed top-24 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2.5 rounded-full border border-primary/30 bg-cave-deep/95 px-4 py-2.5 shadow-2xl"
            initial={{ opacity: 0, y: -8, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -5, scale: 0.97 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            aria-hidden="true"
          >
            <motion.div
              initial={{ rotate: -45 }}
              animate={{ rotate: 45 }}
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            >
              <BorjgaliIcon className="h-6 w-6 text-primary" />
            </motion.div>
            <span className="font-display text-[11px] tracking-[0.22em] text-parchment/95 uppercase">
              {label}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    );
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="pointer-events-none fixed inset-0 z-40 flex items-center justify-center bg-cave-deep/78 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: "easeOut" }}
          aria-hidden="true"
        >
          <motion.div
            className="flex flex-col items-center gap-3"
            initial={{ scale: 0.84, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 1.08, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="relative flex h-20 w-20 items-center justify-center">
              <motion.div
                className="absolute inset-0 rounded-full border border-primary/40"
                initial={{ scale: 0.75, opacity: 0.2 }}
                animate={{ scale: 1.25, opacity: [0.65, 0.15] }}
                transition={{ duration: 0.65, ease: "easeOut" }}
              />
              <motion.div
                initial={{ rotate: -70 }}
                animate={{ rotate: 110 }}
                transition={{ duration: 0.68, ease: [0.22, 1, 0.36, 1] }}
              >
                <BorjgaliIcon className="h-14 w-14 text-primary drop-shadow-[0_0_22px_oklch(0.72_0.125_75/60%)]" />
              </motion.div>
            </div>
            <span className="font-display text-xs tracking-[0.34em] text-parchment/95 uppercase">
              {label}
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
