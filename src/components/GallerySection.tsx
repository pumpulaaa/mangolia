import { useLanguage } from "@/lib/language";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Expand,
  ImagePlus,
  RotateCcw,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { GALLERY_PHOTOS, type GalleryPhoto } from "@/data/magnolia-data";
import { Button } from "@/components/ui/button";
import { GeorgianDivider } from "./GeorgianEmblems";

type GalleryFilter = "all" | "cave-river" | "feasts";

interface GallerySectionProps {
  customizeMode: boolean;
  overrideCount: number;
  onToggleCustomize: () => void;
  getPhoto: (slotId: string, fallback: string) => string;
  hasOverride: (slotId: string) => boolean;
  onReplacePhoto: (slotId: string, file: File) => void;
  onResetPhoto: (slotId: string) => void;
  onResetAll: () => void;
}

const FILTERS: readonly { id: GalleryFilter; label: string }[] = [
  { id: "all", label: "All Moments" },
  { id: "cave-river", label: "Cave, Waterfalls & River" },
  { id: "feasts", label: "Georgian Feasts" },
];

export function GallerySection({
  customizeMode,
  overrideCount,
  onToggleCustomize,
  getPhoto,
  hasOverride,
  onReplacePhoto,
  onResetPhoto,
  onResetAll,
}: GallerySectionProps) {
  const { t } = useLanguage();
  const [filter, setFilter] = useState<GalleryFilter>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const slotFileInputRef = useRef<HTMLInputElement | null>(null);
  const pendingSlotRef = useRef<string | null>(null);

  const filteredPhotos: readonly GalleryPhoto[] =
    filter === "all" ? GALLERY_PHOTOS : GALLERY_PHOTOS.filter((p) => p.category === filter);

  const activePhoto = lightboxIndex !== null ? filteredPhotos[lightboxIndex] : undefined;

  const stepLightbox = useCallback(
    (delta: number) => {
      setLightboxIndex((prev) => {
        if (prev === null || filteredPhotos.length === 0) return null;
        return (prev + delta + filteredPhotos.length) % filteredPhotos.length;
      });
    },
    [filteredPhotos.length],
  );

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") stepLightbox(1);
      if (e.key === "ArrowLeft") stepLightbox(-1);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, stepLightbox]);

  const triggerReplace = (slotId: string) => {
    pendingSlotRef.current = slotId;
    slotFileInputRef.current?.click();
  };

  return (
    <section id="gallery" className="cave-texture-band relative py-24 sm:py-32">
      <input
        ref={slotFileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          const slotId = pendingSlotRef.current;
          if (file && slotId) onReplacePhoto(slotId, file);
          e.target.value = "";
        }}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-primary">
            {t("Visual Gallery")}
          </p>
          <h2 className="mt-3 font-serif text-4xl font-semibold text-parchment sm:text-5xl">
            {t("Inside the Cave & Around the Table")}
          </h2>
          <GeorgianDivider className="mt-5 flex items-center justify-center gap-4 text-primary/70" />
          <p className="mt-5 text-sm leading-relaxed text-muted-foreground sm:text-base">
            {t(
              "Click any photograph to open the full-screen viewer, or enable photo replacement to swap in your own shots directly from your device.",
            )}
          </p>
        </motion.div>

        {/* Filter Pills & Photo Replacement Toggle */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {FILTERS.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => {
                    setFilter(f.id);
                    setLightboxIndex(null);
                  }}
                  className={`cursor-pointer rounded-full border px-4 py-2 text-xs font-medium tracking-wider transition-colors ${
                    active
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-primary/25 bg-card/70 text-parchment/85 hover:border-primary/65 hover:text-parchment"
                  }`}
                >
                  {t(f.label)}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button
              variant={customizeMode ? "amber" : "stone"}
              size="sm"
              onClick={onToggleCustomize}
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              {t(customizeMode ? "Done Replacing Photos" : "Replace Photos")}
            </Button>
            {overrideCount > 0 && (
              <Button variant="wine" size="sm" onClick={onResetAll}>
                <RotateCcw className="h-3.5 w-3.5" />
                {t("Reset")} ({overrideCount})
              </Button>
            )}
          </div>
        </div>

        {/* Masonry Grid */}
        <div className="mt-10 columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-3">
          {filteredPhotos.map((photo, index) => {
            const resolvedSrc = getPhoto(photo.slotId, photo.image);
            const isCustom = hasOverride(photo.slotId);

            return (
              <motion.figure
                key={photo.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: (index % 3) * 0.08 }}
                className="stone-card gold-glow-hover group relative break-inside-avoid overflow-hidden rounded-xl"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  className="block w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-primary"
                  aria-label={t(photo.title)}
                >
                  <div
                    className={`relative w-full overflow-hidden bg-cave-deep ${photo.aspectClass}`}
                  >
                    <img
                      src={resolvedSrc}
                      alt={t(photo.title)}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-106"
                    />
                    <div
                      className="pointer-events-none absolute inset-0 opacity-75 transition-opacity duration-300 group-hover:opacity-95"
                      style={{
                        background:
                          "linear-gradient(180deg, transparent 42%, oklch(0.12 0.01 50 / 88%) 100%)",
                      }}
                    />
                    <span className="absolute top-3 left-3 inline-flex h-8 w-8 items-center justify-center rounded-full border border-primary/35 bg-cave-deep/70 text-gold-glow opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                      <Expand className="h-3.5 w-3.5" />
                    </span>
                    <figcaption className="absolute inset-x-0 bottom-0 p-4">
                      <p className="font-serif text-lg font-semibold text-parchment">
                        {t(photo.title)}
                      </p>
                      <p className="mt-0.5 line-clamp-2 text-xs text-parchment/75">
                        {t(photo.caption)}
                      </p>
                    </figcaption>
                  </div>
                </button>

                {customizeMode && (
                  <div className="absolute top-3 right-3 z-10 flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => triggerReplace(photo.slotId)}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-primary/45 bg-cave-deep/85 px-2.5 py-1.5 text-[11px] font-medium text-parchment backdrop-blur-md hover:border-primary hover:text-gold-glow"
                    >
                      <ImagePlus className="h-3.5 w-3.5 text-primary" />
                      {t("Swap")}
                    </button>
                    {isCustom && (
                      <button
                        type="button"
                        onClick={() => onResetPhoto(photo.slotId)}
                        aria-label={`${t("Reset")} · ${t(photo.title)}`}
                        className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-md border border-primary/40 bg-wine/90 text-parchment hover:bg-wine-bright"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                )}
              </motion.figure>
            );
          })}
        </div>
      </div>

      {/* Full-Screen Lightbox Viewer */}
      <AnimatePresence>
        {activePhoto && lightboxIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={t(activePhoto.title)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-cave-deep/95 p-4 backdrop-blur-md sm:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label={t("Close gallery lightbox")}
              className="absolute top-4 right-4 z-20 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-primary/35 bg-card/85 text-parchment transition-colors hover:border-primary hover:text-gold-glow sm:top-6 sm:right-6"
            >
              <X className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                stepLightbox(-1);
              }}
              aria-label={t("Previous photograph")}
              className="absolute top-1/2 left-3 z-20 inline-flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-primary/35 bg-card/80 text-parchment transition-colors hover:border-primary hover:text-gold-glow sm:left-6"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                stepLightbox(1);
              }}
              aria-label={t("Next photograph")}
              className="absolute top-1/2 right-3 z-20 inline-flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-primary/35 bg-card/80 text-parchment transition-colors hover:border-primary hover:text-gold-glow sm:right-6"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            <motion.div
              key={activePhoto.id}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.28 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-primary/30 bg-card shadow-2xl"
            >
              <div className="relative flex max-h-[70vh] items-center justify-center bg-cave-deep">
                <img
                  src={getPhoto(activePhoto.slotId, activePhoto.image)}
                  alt={t(activePhoto.title)}
                  className="max-h-[70vh] w-full object-contain"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-primary/20 px-6 py-4">
                <div>
                  <h3 className="font-serif text-xl font-semibold text-parchment sm:text-2xl">
                    {t(activePhoto.title)}
                  </h3>
                  <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
                    {t(activePhoto.caption)}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  {customizeMode && (
                    <Button
                      variant="stone"
                      size="sm"
                      onClick={() => triggerReplace(activePhoto.slotId)}
                    >
                      <ImagePlus className="h-3.5 w-3.5 text-primary" />
                      {t("Replace Photo")}
                    </Button>
                  )}
                  <span className="text-xs tracking-widest text-primary">
                    {lightboxIndex + 1} / {filteredPhotos.length}
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
