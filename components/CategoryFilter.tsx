"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState, useMemo } from "react";
import { motion, AnimatePresence, LayoutGroup } from "motion/react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CATEGORIES, SHOPS, type ShopCategory } from "@/lib/data";

const ALL = "all" as const;
type Filter = ShopCategory | typeof ALL;

// Bento layout pattern — different tile spans for visual rhythm
// Pattern repeats every 7 cards: large, small, small, wide, small, tall, small
// Mobile: 2 cols with row-span variation for visual interest
const SPANS = [
  "col-span-2 row-span-2 lg:col-span-3",                  // 0 — hero feature
  "col-span-1 lg:col-span-2",                              // 1
  "col-span-1 lg:col-span-1",                              // 2
  "col-span-2 lg:col-span-2",                              // 3 — wide on mobile
  "col-span-1 row-span-2 lg:col-span-2 lg:row-span-2",     // 4 — tall both
  "col-span-1 lg:col-span-1",                              // 5
  "col-span-2 lg:col-span-2",                              // 6 — wide
];

export default function CategoryFilter() {
  const [active, setActive] = useState<Filter>(ALL);
  const ref = useRef<HTMLElement>(null);

  const filtered = useMemo(
    () => (active === ALL ? SHOPS : SHOPS.filter((s) => s.category === active)),
    [active],
  );

  useGSAP(
    () => {
      gsap.fromTo(
        "[data-shop-card]",
        { opacity: 0, scale: 0.94, y: 30 },
        {
          opacity: 1, scale: 1, y: 0, duration: 0.7, ease: "expo.out",
          stagger: { each: 0.05, from: "random" },
          scrollTrigger: { trigger: ref.current, start: "top 70%" },
        },
      );
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className="bg-cream py-20 md:py-32">
      <div className="max-w-[1600px] mx-auto px-5 md:px-10">
        {/* Header — left-aligned editorial */}
        <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 mb-10 md:mb-12">
          <div className="lg:col-span-7">
            <div className="caps-sm text-clay-deep mb-3 mono">— De index · 22 zaken</div>
            <h2 className="display-bold text-[clamp(2.4rem,6vw,5.4rem)] leading-[0.94] tracking-tight">
              Van prêt-à-porter{" "}
              <span className="display-italic font-light">tot pasta verde.</span>
            </h2>
          </div>
          <div className="lg:col-span-5 lg:pt-6 flex lg:justify-end items-end">
            <p className="text-ink-soft max-w-sm leading-relaxed">
              Filter, scan, ontdek. Alles onder één dak — een ouderwets
              warenhuis-gevoel, maar dan eigentijds.
            </p>
          </div>
        </div>

        {/* Filter tabs */}
        <LayoutGroup id="cat-filter">
          <div className="flex gap-2 overflow-x-auto pb-3 mb-10 -mx-2 px-2 scrollbar-thin">
            <FilterPill val={ALL} label="Alles" active={active === ALL} count={SHOPS.length} onClick={() => setActive(ALL)} />
            {CATEGORIES.map((c) => {
              const count = SHOPS.filter((s) => s.category === c.slug).length;
              return (
                <FilterPill
                  key={c.slug}
                  val={c.slug}
                  label={c.name}
                  active={active === c.slug}
                  count={count}
                  onClick={() => setActive(c.slug)}
                />
              );
            })}
          </div>
        </LayoutGroup>

        {/* BENTO grid — asymmetric, editorial */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 auto-rows-[140px] md:auto-rows-[180px] lg:auto-rows-[200px] gap-3 md:gap-4"
          >
            {filtered.map((s, i) => {
              const idx = i % 7;
              return (
                <article
                  key={s.slug + s.category + i}
                  data-shop-card
                  className={`group relative bg-paper border border-line hover:border-clay/40 rounded-2xl overflow-hidden transition-all hover:-translate-y-1 duration-500 ${SPANS[idx]}`}
                >
                  <Link href={`/winkels#${s.slug}`} className="block w-full h-full">
                    <div className="relative w-full h-full overflow-hidden">
                      <Image
                        src={s.image}
                        alt={s.name}
                        fill
                        sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                        className="object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/20 to-transparent" />

                      {/* Top tag */}
                      <div className="absolute top-3 left-3 caps-sm text-cream/80 bg-ink/40 backdrop-blur-md border border-cream/15 rounded-full px-3 py-1 mono text-[0.6rem]">
                        {String(i + 1).padStart(2, "0")}
                      </div>

                      {/* Bottom info */}
                      <div className="absolute bottom-0 inset-x-0 p-4 md:p-5 flex items-end justify-between gap-3">
                        <div className="min-w-0">
                          <h3 className={`display-bold text-cream leading-[1.05] mb-0.5 group-hover:text-clay-glow transition truncate ${idx === 0 ? "text-2xl md:text-3xl" : idx === 4 ? "text-xl md:text-2xl" : "text-base md:text-lg"}`}>
                            {s.name}
                          </h3>
                          {(idx === 0 || idx === 4) && (
                            <p className="text-cream/70 text-xs md:text-sm line-clamp-2 max-w-[26ch]">{s.short}</p>
                          )}
                        </div>
                        <span className="caps-sm text-cream/40 group-hover:text-clay-glow transition shrink-0 mono">
                          →
                        </span>
                      </div>
                    </div>
                  </Link>
                </article>
              );
            })}
          </motion.div>
        </AnimatePresence>

        {/* Footer accent */}
        <div className="mt-12 flex justify-between items-center caps-sm text-ink-mute mono">
          <span>{filtered.length} {filtered.length === 1 ? "zaak" : "zaken"} {active === ALL ? "totaal" : `in ${CATEGORIES.find((c) => c.slug === active)?.name}`}</span>
          <Link href="/winkels" className="hover:text-clay-deep transition">
            Volledig overzicht →
          </Link>
        </div>
      </div>
    </section>
  );
}

function FilterPill({ val, label, active, count, onClick }: { val: string; label: string; active: boolean; count: number; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`relative caps-sm px-5 py-2.5 rounded-full whitespace-nowrap transition-colors ${
        active ? "text-cream" : "text-ink-soft hover:text-ink bg-paper border border-line"
      }`}
    >
      {active && (
        <motion.span
          layoutId="cat-pill"
          className="absolute inset-0 bg-clay-deep rounded-full"
          transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
        />
      )}
      <span className="relative z-10 flex items-center gap-2">
        {label}
        <span className={`mono text-[0.6rem] ${active ? "opacity-80" : "opacity-50"}`}>{count}</span>
      </span>
    </button>
  );
}
