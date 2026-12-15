import { useLanguage } from "@/lib/language";
import { useRef } from "react";
import { motion } from "framer-motion";
import { ImagePlus, RotateCcw } from "lucide-react";
import { ATMOSPHERE_FEATURES, type AtmosphereFeature } from "@/data/magnolia-data";
import { GeorgianDivider } from "./GeorgianEmblems";

interface AtmosphereSectionProps {
  customizeMode: boolean;
  getPhoto: (slotId: string, fallback: string) => string;
  hasOverride: (slotId: string) => boolean;
  onReplacePhoto: (slotId: string, file: File) => void;
  onResetPhoto: (slotId: string) => void;
}

function AtmosphereCard({
  feature,
  index,
  imageSrc,
  isCustom,
  customizeMode,
  onReplace,
  onReset,
}: {
  feature: AtmosphereFeature;
  index: number;
  imageSrc: string;
  isCustom: boolean;
  customizeMode: boolean;
  onReplace: (file: File) => void;
  onReset: () => void;
}) {
  const { t } = useLanguage();
  const inputRef = useRef<HTMLInputElement | null>(null);

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="stone-card gold-glow-hover group flex flex-col overflow-hidden rounded-xl"
    >
      <div className="relative aspect-[16/11] overflow-hidden bg-cave-deep">
        <img
          src={imageSrc}
          alt={t(feature.title)}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, oklch(0.14 0.01 50 / 12%) 0%, oklch(0.16 0.015 50 / 82%) 100%)",
          }}
        />
        <div className="candle-aura pointer-events-none absolute -right-10 -bottom-10 h-32 w-32 rounded-full bg-primary/20 blur-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

        <span className="absolute bottom-3 left-4 text-[11px] font-medium uppercase tracking-[0.24em] text-gold-glow">
          {t(feature.subtitle)}
        </span>

        {customizeMode && (
          <div className="absolute top-3 right-3 z-10 flex items-center gap-1.5">
            <input
              ref={inputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) onReplace(file);
                e.target.value = "";
              }}
            />
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-primary/45 bg-cave-deep/85 px-2.5 py-1.5 text-[11px] font-medium text-parchment backdrop-blur-md hover:border-primary hover:text-gold-glow"
            >
              <ImagePlus className="h-3.5 w-3.5 text-primary" />
              {t("Replace")}
            </button>
            {isCustom && (
              <button
                type="button"
                onClick={onReset}
                aria-label={`${t("Reset")} · ${t(feature.title)}`}
                className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-md border border-primary/40 bg-wine/90 text-parchment hover:bg-wine-bright"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        )}
      </div>

      {/* Subtle Animated Water-Shimmer Accent Bar */}
      <div
        className={`h-[2px] w-full ${
          feature.shimmer
            ? "water-shimmer-line"
            : "bg-gradient-to-r from-transparent via-primary/40 to-transparent"
        }`}
      />

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-serif text-2xl font-semibold text-parchment">{t(feature.title)}</h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
          {t(feature.description)}
        </p>
        <p className="mt-5 border-t border-primary/15 pt-3.5 text-xs uppercase tracking-[0.2em] text-primary/90">
          {t(feature.detail)}
        </p>
      </div>
    </motion.article>
  );
}

export function AtmosphereSection({
  customizeMode,
  getPhoto,
  hasOverride,
  onReplacePhoto,
  onResetPhoto,
}: AtmosphereSectionProps) {
  const { t } = useLanguage();
  return (
    <section id="atmosphere" className="cave-texture-band relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-primary">
            {t("The Atmosphere & Story")}
          </p>
          <h2 className="mt-3 font-serif text-4xl font-semibold text-parchment sm:text-5xl">
            {t("Carved From Stone, Lit by Candlelight")}
          </h2>
          <GeorgianDivider className="mt-5 flex items-center justify-center gap-4 text-primary/70" />
          <p className="mt-6 text-base leading-relaxed text-muted-foreground sm:text-lg">
            {t(
              "Tucked beside Kutaisi's historic Red Bridge where the Rioni River winds past centuries-old stone cliffs, Magnolia was sculpted to feel like an ancient Imeretian wine cellar awakened by flowing waterfalls, carved walnut timber, and evening song.",
            )}
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {ATMOSPHERE_FEATURES.map((feature, index) => (
            <AtmosphereCard
              key={feature.id}
              feature={feature}
              index={index}
              imageSrc={getPhoto(feature.slotId, feature.image)}
              isCustom={hasOverride(feature.slotId)}
              customizeMode={customizeMode}
              onReplace={(file) => onReplacePhoto(feature.slotId, file)}
              onReset={() => onResetPhoto(feature.slotId)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
