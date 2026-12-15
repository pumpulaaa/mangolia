import { useLanguage } from "@/lib/language";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Clock, ExternalLink, MapPin, Phone, Star } from "lucide-react";
import {
  isMagnoliaOpenAt,
  NAV_SECTIONS,
  RESTAURANT_INFO,
  type SectionId,
} from "@/data/magnolia-data";
import { Button } from "@/components/ui/button";
import { BorjgaliIcon, GeorgianDivider } from "./GeorgianEmblems";

interface VisitFooterSectionProps {
  onNavigate: (section: SectionId) => void;
}

export function VisitFooterSection({ onNavigate }: VisitFooterSectionProps) {
  const { t } = useLanguage();
  const [isOpenNow, setIsOpenNow] = useState<boolean | null>(null);

  useEffect(() => {
    setIsOpenNow(isMagnoliaOpenAt(new Date()));
  }, []);

  return (
    <footer id="visit" className="relative border-t border-primary/20 bg-cave-deep pt-24 pb-12">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-56"
        style={{
          background:
            "radial-gradient(ellipse 70% 100% at 50% 0%, oklch(0.72 0.125 75 / 10%), transparent 75%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-primary">
            {t("Visit Us in Kutaisi")}
          </p>
          <h2 className="mt-3 font-serif text-4xl font-semibold text-parchment sm:text-5xl">
            {t("A Seat by the Rioni Awaits")}
          </h2>
          <GeorgianDivider className="mt-5 flex items-center justify-center gap-4 text-primary/70" />
        </motion.div>

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Embedded Dark-Styled Map Pin */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
            className="stone-card relative min-h-[340px] overflow-hidden rounded-2xl lg:col-span-7"
          >
            <iframe
              title={t("Map showing Georgian Cuisine Magnolia at 1 Galaktion Tabidze St, Kutaisi")}
              src={RESTAURANT_INFO.googleEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="dark-map-filter h-full min-h-[340px] w-full border-0"
            />

            {/* Warm Dark Vignette Frame Over Map */}
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                boxShadow: "inset 0 0 64px oklch(0.12 0.01 50 / 88%)",
              }}
            />

            {/* Floating Pin Info Card */}
            <div className="absolute right-4 bottom-4 left-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-primary/35 bg-cave-deep/90 px-4 py-3 backdrop-blur-md">
              <div className="flex min-w-0 items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-wine text-gold-glow ring-1 ring-primary/50">
                  <MapPin className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="font-serif text-base font-semibold text-parchment">
                    {t(RESTAURANT_INFO.name)}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {t(RESTAURANT_INFO.address)} · 42.2715° N, 42.6987° E
                  </p>
                </div>
              </div>
              <Button variant="amber" size="sm" asChild>
                <a href={RESTAURANT_INFO.googleMapsUrl} target="_blank" rel="noopener noreferrer">
                  {t("Open in Google Maps")}
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </Button>
            </div>
          </motion.div>

          {/* Contact, Hours & Direct Actions */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="stone-card flex flex-col justify-between rounded-2xl p-7 sm:p-8 lg:col-span-5"
          >
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-primary/30 bg-cave-deep/80 text-primary">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs uppercase tracking-[0.22em] text-primary">{t("Address")}</p>
                  <p className="mt-1 font-serif text-xl font-semibold text-parchment">
                    {t(RESTAURANT_INFO.address)}
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {t(RESTAURANT_INFO.landmark)}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-primary/30 bg-cave-deep/80 text-primary">
                  <Clock className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs uppercase tracking-[0.22em] text-primary">
                    {t("Opening Hours")}
                  </p>
                  <p className="mt-1 font-serif text-xl font-semibold text-parchment">
                    {t(RESTAURANT_INFO.hoursLabel)}
                  </p>
                  {isOpenNow !== null && (
                    <p className="mt-1.5 inline-flex items-center gap-2 text-xs text-muted-foreground">
                      <span
                        className={`h-2 w-2 rounded-full ${
                          isOpenNow
                            ? "bg-gold-glow shadow-[0_0_8px_oklch(0.81_0.125_78)]"
                            : "bg-wine-bright"
                        }`}
                      />
                      {t(
                        isOpenNow
                          ? "Open now in Kutaisi · Walk-ins welcome"
                          : "Currently closed · Opens daily at 9:00 AM Kutaisi time",
                      )}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-primary/30 bg-cave-deep/80 text-primary">
                  <Phone className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs uppercase tracking-[0.22em] text-primary">
                    {t("Table Inquiries & Evening Live Music")}
                  </p>
                  <a
                    href={RESTAURANT_INFO.phoneHref}
                    className="mt-1 inline-block font-serif text-2xl font-semibold text-gold-glow transition-colors hover:text-parchment"
                  >
                    {RESTAURANT_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-xl border border-primary/20 bg-cave-deep/65 px-4 py-3">
                <div className="flex items-center gap-0.5 text-primary">
                  {[0, 1, 2, 3].map((i) => (
                    <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                  ))}
                  <Star className="h-4 w-4 fill-primary/50 text-primary" />
                </div>
                <p className="text-xs text-parchment/85">
                  {t("Rated")}
                  <strong className="text-gold-glow">
                    {RESTAURANT_INFO.rating} {t("Stars")}
                  </strong>{" "}
                  {t("by guests dining along the Rioni River")}
                </p>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-3 xl:grid-cols-2">
              <Button variant="amber" size="lg" asChild>
                <a href={RESTAURANT_INFO.phoneHref}>
                  <Phone className="h-4 w-4" />
                  {t("Call Restaurant")}
                </a>
              </Button>
              <Button variant="wine" size="lg" asChild>
                <a href={RESTAURANT_INFO.googleMapsUrl} target="_blank" rel="noopener noreferrer">
                  {t("Open in Google Maps")}
                  <ExternalLink className="h-4 w-4" />
                </a>
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Bottom Copyright & Navigation Strip */}
        <div className="mt-16 flex flex-col items-center justify-between gap-5 border-t border-primary/15 pt-8 sm:flex-row">
          <div className="flex items-center gap-3">
            <BorjgaliIcon className="h-6 w-6 text-primary" />
            <span className="font-display text-xs tracking-[0.24em] text-parchment/90">
              {t("GEORGIAN CUISINE MAGNOLIA · KUTAISI")}
            </span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-5 text-xs uppercase tracking-[0.2em] text-muted-foreground">
            {NAV_SECTIONS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className="cursor-pointer transition-colors hover:text-gold-glow"
              >
                {t(item.label)}
              </button>
            ))}
          </div>
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} {t("Magnolia Kutaisi")}
          </p>
        </div>
      </div>
    </footer>
  );
}
