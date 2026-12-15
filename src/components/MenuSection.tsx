import { useLanguage } from "@/lib/language";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MENU_CATEGORIES, MENU_ITEMS, type MenuCategoryId } from "@/data/magnolia-data";
import { GeorgianDivider } from "./GeorgianEmblems";

export function MenuSection() {
  const { t, language } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<MenuCategoryId>("imeretian-mingrelian");

  const currentCategory =
    MENU_CATEGORIES.find((cat) => cat.id === activeCategory) ?? MENU_CATEGORIES[0];
  const visibleItems = MENU_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section id="menu" className="relative border-y border-primary/15 bg-background py-24 sm:py-32">
      {/* Subtle Saperavi Ambient Wash */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 65% 45% at 50% 0%, oklch(0.35 0.12 18 / 18%), transparent 70%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-primary">
            {t("Culinary Showcase · Dine-In Menu")}
          </p>
          <h2 className="mt-3 font-serif text-4xl font-semibold text-parchment sm:text-5xl">
            {t("Tastes of Imereti & Beyond")}
          </h2>
          <GeorgianDivider className="mt-5 flex items-center justify-center gap-4 text-primary/70" />
          <p className="mt-5 text-sm leading-relaxed text-muted-foreground sm:text-base">
            {t(
              "Every dish is prepared fresh to order in clay ketsi, stone hearth ovens, and open grapevine embers. All prices are shown in Georgian Lari (GEL) for dining in our cave and riverside terrace.",
            )}
          </p>
        </motion.div>

        {/* Touch-Friendly Category Filter Tabs */}
        <div
          role="tablist"
          aria-label={t("Menu categories")}
          className="mt-10 flex flex-wrap items-center justify-center gap-2 sm:gap-3"
        >
          {MENU_CATEGORIES.map((category) => {
            const isSelected = category.id === activeCategory;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveCategory(category.id)}
                className={`relative cursor-pointer rounded-full border px-4 py-2.5 text-xs font-medium tracking-wider transition-colors sm:px-5 sm:text-sm ${
                  isSelected
                    ? "border-primary text-primary-foreground"
                    : "border-primary/25 bg-card/65 text-parchment/85 hover:border-primary/60 hover:text-parchment"
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="menu-category-pill"
                    className="absolute inset-0 rounded-full bg-primary"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{t(category.label)}</span>
              </button>
            );
          })}
        </div>

        {currentCategory && (
          <p className="mt-6 text-center font-serif text-lg italic text-primary/90">
            {t(currentCategory.blurb)}
          </p>
        )}

        {/* Dish Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:gap-6"
          >
            {visibleItems.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.38, delay: idx * 0.045 }}
                className="stone-card gold-glow-hover group flex gap-4 rounded-xl p-5 sm:gap-5 sm:p-6"
              >
                {item.image && (
                  <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-lg border border-primary/25 bg-cave-deep sm:h-28 sm:w-28">
                    <img
                      src={item.image}
                      alt={t(item.name)}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-108"
                    />
                  </div>
                )}

                <div className="flex min-w-0 flex-1 flex-col">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h3 className="font-serif text-xl font-semibold text-parchment transition-colors group-hover:text-gold-glow sm:text-2xl">
                        {t(item.name)}
                      </h3>
                      <p className="mt-0.5 text-xs tracking-wide text-primary/80" lang="ka">
                        {language === "en"
                          ? item.georgian
                          : t(item.signature ?? "Georgian Cuisine")}
                      </p>
                    </div>

                    <div className="shrink-0 text-right">
                      <span className="font-display text-lg font-semibold text-gold-glow sm:text-xl">
                        {item.priceGel} {t("GEL")}
                      </span>
                      {item.unit && (
                        <span className="block text-[11px] text-muted-foreground">
                          {t(item.unit)}
                        </span>
                      )}
                    </div>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {t(item.description)}
                  </p>

                  {item.signature && (
                    <div className="mt-3.5">
                      <span className="inline-block rounded-full border border-primary/30 bg-wine/55 px-2.5 py-0.5 text-[11px] font-medium tracking-wider text-parchment/95">
                        {t(item.signature)}
                      </span>
                    </div>
                  )}
                </div>
              </motion.article>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
