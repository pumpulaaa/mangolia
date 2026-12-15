import { LanguageSwitcher } from "./LanguageSwitcher";
import type { Language } from "@/lib/translations";
import { useLanguage } from "@/lib/language";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Clock, MapPin, Menu, Phone, X } from "lucide-react";
import { BorjgaliIcon } from "./GeorgianEmblems";
import { NAV_SECTIONS, RESTAURANT_INFO, type SectionId } from "@/data/magnolia-data";
import { Button } from "@/components/ui/button";

interface SiteHeaderProps {
  activeSection: SectionId;
  onNavigate: (section: SectionId) => void;
  onLanguageChange: (language: Language) => void;
}

export function SiteHeader({ activeSection, onNavigate, onLanguageChange }: SiteHeaderProps) {
  const { t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawerOpen]);

  const handleSelect = (id: SectionId) => {
    setDrawerOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-30 transition-all duration-300 ${
          scrolled
            ? "border-b border-primary/20 bg-cave-deep/92 py-3 shadow-lg backdrop-blur-md"
            : "bg-gradient-to-b from-cave-deep/85 via-cave-deep/40 to-transparent py-4"
        }`}
      >
        <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 sm:px-6 lg:flex lg:justify-between lg:px-8">
          {/* Brand Crest */}
          <button
            type="button"
            onClick={() => handleSelect("home")}
            className="group flex min-w-0 cursor-pointer items-center gap-3 text-left"
          >
            <BorjgaliIcon className="h-8 w-8 shrink-0 text-primary transition-transform duration-700 group-hover:rotate-45" />
            <div className="min-w-0">
              <span className="block truncate font-display text-base font-semibold tracking-[0.18em] text-parchment sm:text-lg">
                {t("MAGNOLIA")}
              </span>
              <span className="block truncate text-[10px] uppercase tracking-[0.26em] text-primary/85">
                {t("Kutaisi · Rioni River")}
              </span>
            </div>
          </button>

          {/* Desktop Navigation Tabs */}
          <nav aria-label={t("Primary navigation")} className="hidden items-center gap-1 lg:flex">
            {NAV_SECTIONS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  className={`relative cursor-pointer px-2 xl:px-4 py-2 text-xs font-medium uppercase tracking-[0.2em] transition-colors ${
                    isActive ? "text-gold-glow" : "text-parchment/80 hover:text-parchment"
                  }`}
                >
                  {t(item.label)}
                  {isActive && (
                    <motion.span
                      layoutId="active-nav-underline"
                      className="absolute inset-x-3 bottom-0 h-[2px] rounded-full bg-primary"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Desktop Call Action & Mobile Drawer Trigger */}
          <div className="flex shrink-0 items-center gap-2">
            <LanguageSwitcher onChange={onLanguageChange} />
            <a
              href={RESTAURANT_INFO.phoneHref}
              className="hidden items-center gap-2 rounded-full border border-primary/35 bg-card/70 px-2 xl:px-4 py-2 text-xs font-medium tracking-wider text-parchment transition-colors hover:border-primary hover:text-gold-glow xl:inline-flex"
            >
              <Phone className="h-3.5 w-3.5 text-primary" />
              <span>{RESTAURANT_INFO.phoneDisplay}</span>
            </a>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label={t("Open navigation menu")}
              aria-expanded={drawerOpen}
              className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-md border border-primary/30 bg-card/70 text-parchment transition-colors hover:border-primary hover:text-gold-glow lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Animated Mobile Drawer Menu */}
      <AnimatePresence>
        {drawerOpen && (
          <>
            <motion.div
              className="fixed inset-0 z-40 bg-cave-deep/80 backdrop-blur-sm lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDrawerOpen(false)}
            />
            <motion.aside
              aria-label={t("Mobile navigation drawer")}
              className="fixed inset-y-0 right-0 z-50 flex w-[84vw] max-w-xs flex-col border-l border-primary/25 bg-cave-deep px-6 py-6 shadow-2xl lg:hidden"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
            >
              <div className="flex items-center justify-between border-b border-primary/20 pb-5">
                <div className="flex items-center gap-2.5">
                  <BorjgaliIcon className="h-7 w-7 text-primary" />
                  <span className="font-display text-sm tracking-[0.2em] text-parchment">
                    {t("MAGNOLIA")}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label={t("Close navigation menu")}
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-md border border-primary/25 text-parchment hover:border-primary"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-5">
                <LanguageSwitcher onChange={onLanguageChange} />
              </div>
              <nav className="mt-6 flex flex-1 flex-col gap-1.5">
                {NAV_SECTIONS.map((item, idx) => {
                  const isActive = activeSection === item.id;
                  return (
                    <motion.button
                      key={item.id}
                      type="button"
                      initial={{ opacity: 0, x: 18 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 * idx, duration: 0.25 }}
                      onClick={() => handleSelect(item.id)}
                      className={`flex cursor-pointer items-center justify-between rounded-md px-3.5 py-3 text-left font-serif text-xl tracking-wide transition-colors ${
                        isActive
                          ? "bg-card text-gold-glow"
                          : "text-parchment/85 hover:bg-card/60 hover:text-parchment"
                      }`}
                    >
                      <span>{t(item.label)}</span>
                      {isActive && <span className="h-1.5 w-1.5 rounded-full bg-primary" />}
                    </motion.button>
                  );
                })}
              </nav>

              <div className="space-y-3 border-t border-primary/20 pt-5 text-xs text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Clock className="h-3.5 w-3.5 shrink-0 text-primary" />
                  <span>{t(RESTAURANT_INFO.hoursLabel)}</span>
                </div>
                <div className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                  <span>{t(RESTAURANT_INFO.address)}</span>
                </div>
                <div className="grid grid-cols-1 gap-2 pt-2">
                  <Button variant="amber" asChild>
                    <a href={RESTAURANT_INFO.phoneHref}>
                      <Phone className="h-4 w-4" />
                      {t("Call")} {RESTAURANT_INFO.phoneDisplay}
                    </a>
                  </Button>
                  <Button variant="stone" asChild>
                    <a
                      href={RESTAURANT_INFO.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {t("Open in Google Maps")}
                    </a>
                  </Button>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
