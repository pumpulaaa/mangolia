import { useLanguage } from "@/lib/language";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronDown, ImagePlus, RotateCcw, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { HERO_DEFAULT_IMAGE, RESTAURANT_INFO, type SectionId } from "@/data/magnolia-data";

interface HeroSectionProps {
  heroImage: string;
  hasCustomHero: boolean;
  customizeMode: boolean;
  onNavigate: (section: SectionId) => void;
  onReplaceHero: (file: File) => void;
  onResetHero: () => void;
}

export function HeroSection({
  heroImage,
  hasCustomHero,
  customizeMode,
  onNavigate,
  onReplaceHero,
  onResetHero,
}: HeroSectionProps) {
  const { t } = useLanguage();
  const containerRef = useRef<HTMLElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.14]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0.18]);

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative flex min-h-screen items-center overflow-hidden bg-cave-deep pt-24 pb-20"
    >
      {/* Parallax Full-Bleed Cave & Rioni River Backdrop */}
      <motion.div
        className="pointer-events-none absolute inset-0"
        style={{ y: imageY, scale: imageScale }}
      >
        <img
          src={heroImage || HERO_DEFAULT_IMAGE}
          alt={t(
            "Candlelit stone cave dining room overlooking the Rioni River at Georgian Cuisine Magnolia",
          )}
          className="h-full w-full object-cover object-center"
        />
      </motion.div>

      {/* Dramatic Basalt & Firelight Gradient Overlays */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, oklch(0.12 0.008 50 / 72%) 0%, oklch(0.14 0.01 50 / 48%) 42%, oklch(0.16 0.01 52 / 86%) 84%, oklch(0.175 0.008 55) 100%)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 68% 58% at 28% 52%, oklch(0.12 0.01 48 / 72%) 0%, transparent 72%)",
        }}
      />

      {/* Ambient Candlelight Glow Accent */}
      <div className="candle-aura pointer-events-none absolute -bottom-24 left-1/4 h-72 w-72 rounded-full bg-primary/14 blur-3xl" />

      {/* Hero Content */}
      <motion.div
        style={{ opacity: contentOpacity }}
        className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-3xl">
          {/* Eyebrow */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="text-xs font-medium uppercase tracking-[0.3em] text-gold-glow"
          >
            {t(RESTAURANT_INFO.address)} · {t("Rioni Riverbank")}
          </motion.p>

          {/* Bold Display Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 font-serif text-5xl font-semibold leading-[1.03] tracking-tight text-parchment sm:text-6xl lg:text-7xl"
          >
            {t(RESTAURANT_INFO.tagline)}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.38 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-parchment/85 sm:text-lg"
          >
            {t(
              "Carved into dramatic rock stone beside Kutaisi's storied river, Georgian Cuisine Magnolia pairs indoor waterfalls, Qvevri Saperavi, and timeless Imeretian hospitality.",
            )}
          </motion.p>

          {/* 4.5-Star Rating Badge */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.48 }}
            className="mt-7 inline-flex flex-wrap items-center gap-3 rounded-full border border-primary/35 bg-cave-deep/75 px-4 py-2 backdrop-blur-md"
          >
            <div
              className="flex items-center gap-0.5 text-primary"
              aria-label={t("4.5 out of 5 stars")}
            >
              {[0, 1, 2, 3].map((i) => (
                <Star key={i} className="h-4 w-4 fill-primary text-primary" />
              ))}
              <Star className="h-4 w-4 fill-primary/50 text-primary" />
            </div>
            <span className="text-sm font-semibold text-parchment">
              {RESTAURANT_INFO.rating.toFixed(1)} {t("Stars")}
            </span>
            <span className="h-3.5 w-px bg-primary/30" aria-hidden="true" />
            <span className="text-xs tracking-wide text-muted-foreground">
              {t("Kutaisi Favorite")} · {t(RESTAURANT_INFO.hoursLabel)}
            </span>
          </motion.div>

          {/* Quick Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.58 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Button variant="amber" size="lg" onClick={() => onNavigate("menu")}>
              {t("Explore the Menu")}
            </Button>
            <Button variant="stone" size="lg" onClick={() => onNavigate("atmosphere")}>
              {t("View the Cave & River")}
            </Button>
          </motion.div>
        </div>
      </motion.div>

      {/* Hero Photo Replacement Slot (visible in Customize Mode) */}
      {customizeMode && (
        <div className="absolute right-4 bottom-20 z-20 flex items-center gap-2 sm:right-8">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) onReplaceHero(file);
              e.target.value = "";
            }}
          />
          <Button variant="stone" size="sm" onClick={() => fileInputRef.current?.click()}>
            <ImagePlus className="h-4 w-4 text-primary" />
            {t("Replace Hero Photo")}
          </Button>
          {hasCustomHero && (
            <Button variant="wine" size="sm" onClick={onResetHero}>
              <RotateCcw className="h-3.5 w-3.5" />
              {t("Reset")}
            </Button>
          )}
        </div>
      )}

      {/* Scroll Down Cue */}
      <button
        type="button"
        onClick={() => onNavigate("atmosphere")}
        aria-label={t("Scroll to Atmosphere and Story")}
        className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 cursor-pointer flex-col items-center gap-1.5 text-[11px] uppercase tracking-[0.28em] text-parchment/70 transition-colors hover:text-gold-glow"
      >
        <span>{t("Descend Into the Cave")}</span>
        <ChevronDown className="h-4 w-4 animate-bounce text-primary" />
      </button>
    </section>
  );
}
