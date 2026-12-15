import { useLanguage } from "@/lib/language";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { RESTAURANT_INFO } from "@/data/magnolia-data";

interface QvevriPreloaderProps {
  onComplete?: () => void;
}

const SPARKLES = [
  { cx: 48, cy: 36, r: 1.8, delay: 0.2 },
  { cx: 61, cy: 26, r: 1.4, delay: 0.5 },
  { cx: 74, cy: 34, r: 2.0, delay: 0.35 },
  { cx: 56, cy: 18, r: 1.3, delay: 0.7 },
  { cx: 66, cy: 15, r: 1.6, delay: 0.85 },
];

export function QvevriPreloader({ onComplete }: QvevriPreloaderProps) {
  const { t } = useLanguage();
  const [phase, setPhase] = useState<"filling" | "parting" | "done">("filling");

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setPhase("done");
      onComplete?.();
      return;
    }

    const partTimer = window.setTimeout(() => setPhase("parting"), 1550);
    const doneTimer = window.setTimeout(() => {
      setPhase("done");
      onComplete?.();
    }, 2450);

    return () => {
      window.clearTimeout(partTimer);
      window.clearTimeout(doneTimer);
    };
  }, [onComplete]);

  const handleSkip = () => {
    setPhase("done");
    onComplete?.();
  };

  return (
    <AnimatePresence>
      {phase !== "done" && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.25 } }}
          aria-label={t("Opening Georgian Cuisine Magnolia")}
          role="status"
        >
          {/* Left Cave Stone Door */}
          <motion.div
            className="absolute inset-y-0 left-0 w-1/2 border-r border-primary/30 bg-cave-deep"
            style={{
              backgroundImage:
                "radial-gradient(circle at 100% 50%, oklch(0.72 0.125 75 / 14%), transparent 60%), linear-gradient(125deg, oklch(0.145 0.01 52) 0%, oklch(0.185 0.018 48) 100%)",
            }}
            initial={{ x: "0%" }}
            animate={phase === "parting" ? { x: "-104%" } : { x: "0%" }}
            transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
          />

          {/* Right Cave Stone Door */}
          <motion.div
            className="absolute inset-y-0 right-0 w-1/2 border-l border-primary/30 bg-cave-deep"
            style={{
              backgroundImage:
                "radial-gradient(circle at 0% 50%, oklch(0.72 0.125 75 / 14%), transparent 60%), linear-gradient(235deg, oklch(0.145 0.01 52) 0%, oklch(0.185 0.018 48) 100%)",
            }}
            initial={{ x: "0%" }}
            animate={phase === "parting" ? { x: "104%" } : { x: "0%" }}
            transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
          />

          {/* Central Golden Firelight Seam as Doors Part */}
          <motion.div
            className="pointer-events-none absolute inset-y-0 left-1/2 w-[2px] -translate-x-1/2 bg-gradient-to-b from-transparent via-gold-glow to-transparent"
            initial={{ opacity: 0.25, scaleY: 0.3 }}
            animate={
              phase === "parting"
                ? { opacity: [0.95, 0], scaleX: [1, 18], scaleY: 1 }
                : { opacity: 0.45, scaleY: 0.7 }
            }
            transition={{ duration: 0.65, ease: "easeOut" }}
          />

          {/* Animated Qvevri Vessel & Restaurant Wordmark */}
          <motion.div
            className="relative z-10 flex flex-col items-center px-6 text-center"
            animate={
              phase === "parting"
                ? { opacity: 0, scale: 1.08, y: -12 }
                : { opacity: 1, scale: 1, y: 0 }
            }
            transition={{ duration: 0.45, ease: "easeInOut" }}
          >
            <div className="relative mb-5">
              <div className="candle-aura pointer-events-none absolute inset-0 -m-6 rounded-full bg-primary/15 blur-2xl" />
              <svg
                viewBox="0 0 120 175"
                className="relative h-40 w-28 sm:h-44 sm:w-32"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <defs>
                  <clipPath id="qvevri-inner-clip">
                    <path d="M46 48 C44 58, 22 72, 22 103 C22 132, 42 152, 60 164 C78 152, 98 132, 98 103 C98 72, 76 58, 74 48 Z" />
                  </clipPath>
                  <linearGradient id="qvevri-wine-gold" x1="0" y1="1" x2="0" y2="0">
                    <stop offset="0%" stopColor="oklch(0.35 0.12 18)" />
                    <stop offset="48%" stopColor="oklch(0.58 0.14 48)" />
                    <stop offset="100%" stopColor="oklch(0.81 0.125 78)" />
                  </linearGradient>
                </defs>

                {/* Rising Golden Steam Wisps */}
                <motion.path
                  d="M52 40 C48 31, 56 24, 52 14"
                  stroke="oklch(0.81 0.125 78)"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: [0, 0.8, 0.25] }}
                  transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
                />
                <motion.path
                  d="M68 38 C73 29, 64 22, 68 11"
                  stroke="oklch(0.72 0.125 75)"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: [0, 0.75, 0.2] }}
                  transition={{ duration: 1.6, delay: 0.25, repeat: Infinity, ease: "easeInOut" }}
                />

                {/* Floating Ember Sparkles */}
                {SPARKLES.map((dot, idx) => (
                  <motion.circle
                    key={idx}
                    cx={dot.cx}
                    cy={dot.cy}
                    r={dot.r}
                    fill="oklch(0.85 0.12 78)"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: [0, 0.9, 0], y: [12, -16] }}
                    transition={{ duration: 1.35, delay: dot.delay, repeat: Infinity }}
                  />
                ))}

                {/* Glowing Amber & Saperavi Liquid Filling the Qvevri */}
                <g clipPath="url(#qvevri-inner-clip)">
                  <motion.rect
                    x="18"
                    width="84"
                    height="126"
                    fill="url(#qvevri-wine-gold)"
                    initial={{ y: 168 }}
                    animate={{ y: 46 }}
                    transition={{ duration: 1.45, ease: [0.22, 1, 0.36, 1] }}
                  />
                </g>

                {/* Qvevri Rim & Sculpted Amphora Line-Art */}
                <ellipse
                  cx="60"
                  cy="46"
                  rx="18"
                  ry="5"
                  stroke="oklch(0.81 0.125 78)"
                  strokeWidth="2.2"
                />
                <path
                  d="M46 48 C44 58, 22 72, 22 103 C22 132, 42 152, 60 164 C78 152, 98 132, 98 103 C98 72, 76 58, 74 48"
                  stroke="oklch(0.81 0.125 78)"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* Traditional Clay Relief Bands */}
                <path
                  d="M27 96 Q60 105 93 96"
                  stroke="oklch(0.945 0.018 82 / 45%)"
                  strokeWidth="1.2"
                />
                <path
                  d="M29 116 Q60 125 91 116"
                  stroke="oklch(0.945 0.018 82 / 35%)"
                  strokeWidth="1.2"
                />
              </svg>
            </div>

            <motion.p
              className="font-sans text-[11px] font-medium uppercase tracking-[0.38em] text-primary"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              {t("Georgian Cuisine")}
            </motion.p>
            <motion.h1
              className="mt-1.5 font-display text-3xl font-semibold tracking-[0.22em] text-parchment sm:text-4xl"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.65 }}
            >
              {t("MAGNOLIA")}
            </motion.h1>
            <motion.p
              className="mt-1.5 font-serif text-sm italic text-muted-foreground"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.65, duration: 0.55 }}
            >
              {t(RESTAURANT_INFO.name)} ·{" "}
              {t("Kutaisi")}
            </motion.p>

            <button
              type="button"
              onClick={handleSkip}
              className="mt-7 cursor-pointer text-[11px] uppercase tracking-[0.26em] text-muted-foreground/75 transition-colors hover:text-primary"
            >
              {t("Enter Sanctuary")}
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
