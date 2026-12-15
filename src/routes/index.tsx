import { useLanguage } from "@/lib/language";
import type { Language } from "@/lib/translations";
import { useCallback, useEffect, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";
import { AtmosphereSection } from "@/components/AtmosphereSection";
import { BorjgaliTransition } from "@/components/BorjgaliTransition";
import { GallerySection } from "@/components/GallerySection";
import { HeroSection } from "@/components/HeroSection";
import { MenuSection } from "@/components/MenuSection";
import { QvevriPreloader } from "@/components/QvevriPreloader";
import { SiteHeader } from "@/components/SiteHeader";
import { VisitFooterSection } from "@/components/VisitFooterSection";
import {
  HERO_DEFAULT_IMAGE,
  NAV_SECTIONS,
  RESTAURANT_INFO,
  type SectionId,
} from "@/data/magnolia-data";
import { useShowcasePhotos } from "@/hooks/use-showcase-photos";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "მაგნოლია — ქართული სამზარეულო რიონის პირას, ქუთაისში" },
      {
        name: "description",
        content:
          "გვეწვიეთ მაგნოლიაში, გალაკტიონ ტაბიძის ქ. №1, ქუთაისი — ქვის დარბაზი, ჩანჩქერები, რიონის ხედები და ნამდვილი იმერული სუფრა.",
      },
      {
        property: "og:title",
        content: "მაგნოლია — უძველესი ქვისა და ქართული სულის შეხვედრა",
      },
      {
        property: "og:description",
        content:
          "ქართული რესტორანი რიონის ნაპირას, ქუთაისში. ყოველდღე 09:00 – 23:30 · შეფასება 4.5 ვარსკვლავი.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const { language, setLanguage, t } = useLanguage();
  const [activeSection, setActiveSection] = useState<SectionId>("home");
  const [customizeMode, setCustomizeMode] = useState(false);
  const [transitionState, setTransitionState] = useState<{
    visible: boolean;
    label: string;
    variant: "fullscreen" | "language";
  }>({
    visible: false,
    label: "",
    variant: "fullscreen",
  });

  const transitionTimerRef = useRef<number | null>(null);
  const wasHiddenRef = useRef(false);

  const { getPhoto, replacePhoto, resetPhoto, resetAll, hasOverride, overrideCount } =
    useShowcasePhotos();

  const playBorjgaliTransition = useCallback(
    (label: string, variant: "fullscreen" | "language" = "fullscreen") => {
      if (
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        return;
      }
      if (transitionTimerRef.current !== null) {
        window.clearTimeout(transitionTimerRef.current);
      }
      setTransitionState({ visible: true, label, variant });
      transitionTimerRef.current = window.setTimeout(
        () => {
          setTransitionState((prev) => ({ ...prev, visible: false }));
          transitionTimerRef.current = null;
        },
        variant === "language" ? 380 : 620,
      );
    },
    [],
  );

  // Play Borjgali flourish when switching browser tabs back to the site
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.visibilityState === "hidden") {
        wasHiddenRef.current = true;
      } else if (document.visibilityState === "visible" && wasHiddenRef.current) {
        wasHiddenRef.current = false;
        playBorjgaliTransition(`${t("Welcome Back")} · ${t(RESTAURANT_INFO.shortName)}`);
      }
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [playBorjgaliTransition, language]);

  // Only cancel the transition timer when the page itself unmounts. Language
  // changes re-run the visibility listener above and must not strand the overlay.
  useEffect(
    () => () => {
      if (transitionTimerRef.current !== null) {
        window.clearTimeout(transitionTimerRef.current);
      }
    },
    [],
  );

  // Track active section as the user scrolls
  useEffect(() => {
    const sections = NAV_SECTIONS.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        const top = visible[0];
        if (top) {
          setActiveSection(top.target.id as SectionId);
        }
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: [0.1, 0.35, 0.6] },
    );

    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleNavigate = useCallback(
    (sectionId: SectionId) => {
      const navMatch = NAV_SECTIONS.find((s) => s.id === sectionId);
      setActiveSection(sectionId);
      playBorjgaliTransition(navMatch ? t(navMatch.label) : sectionId);

      window.setTimeout(() => {
        const target = document.getElementById(sectionId);
        target?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 170);
    },
    [playBorjgaliTransition, language],
  );

  const handleReplacePhoto = useCallback(
    async (slotId: string, file: File) => {
      try {
        await replacePhoto(slotId, file);
        toast.success(t("Photo updated and saved in this browser."));
      } catch (err) {
        toast.error(t(err instanceof Error ? err.message : "Could not load that image."));
      }
    },
    [replacePhoto, language],
  );

  const handleResetPhoto = useCallback(
    (slotId: string) => {
      resetPhoto(slotId);
      toast.success(t("Restored original Magnolia photograph."));
    },
    [resetPhoto, language],
  );

  const handleResetAll = useCallback(() => {
    resetAll();
    toast.success(t("Restored all default photographs."));
  }, [resetAll, language]);

  const handleLanguageChange = (next: Language) => {
    if (next === language) return;
    setLanguage(next);
    playBorjgaliTransition(next === "ka" ? "ქართული" : next === "ru" ? "Русский" : "English", "language");
  };

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-primary-foreground">
      <QvevriPreloader />
      <BorjgaliTransition
        visible={transitionState.visible}
        label={transitionState.label}
        variant={transitionState.variant}
      />

      <SiteHeader
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onLanguageChange={handleLanguageChange}
      />

      <main>
        <HeroSection
          heroImage={getPhoto("hero", HERO_DEFAULT_IMAGE)}
          hasCustomHero={hasOverride("hero")}
          customizeMode={customizeMode}
          onNavigate={handleNavigate}
          onReplaceHero={(file) => void handleReplacePhoto("hero", file)}
          onResetHero={() => handleResetPhoto("hero")}
        />

        <AtmosphereSection
          customizeMode={customizeMode}
          getPhoto={getPhoto}
          hasOverride={hasOverride}
          onReplacePhoto={(slotId, file) => void handleReplacePhoto(slotId, file)}
          onResetPhoto={handleResetPhoto}
        />

        <MenuSection />

        <GallerySection
          customizeMode={customizeMode}
          overrideCount={overrideCount}
          onToggleCustomize={() => setCustomizeMode((prev) => !prev)}
          getPhoto={getPhoto}
          hasOverride={hasOverride}
          onReplacePhoto={(slotId, file) => void handleReplacePhoto(slotId, file)}
          onResetPhoto={handleResetPhoto}
          onResetAll={handleResetAll}
        />
      </main>

      <VisitFooterSection onNavigate={handleNavigate} />
    </div>
  );
}
