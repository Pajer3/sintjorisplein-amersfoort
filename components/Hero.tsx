"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { motion } from "motion/react";

const SCENES = [
  "/assets/pexels/hero-4.jpg",
  "/assets/pexels/hero-2.jpg",
  "/assets/pexels/hero-3.jpg",
  "/assets/pexels/hero-1.jpg",
  "/assets/pexels/hero-5.jpg",
];

export default function Hero() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const scenes = ref.current?.querySelectorAll<HTMLElement>("[data-scene]");
      if (!scenes?.length) return;

      const tl = gsap.timeline({ repeat: -1, defaults: { ease: "none" } });
      scenes.forEach((sc, i) => {
        const start = i * 5;
        gsap.set(sc, {
          opacity: 0,
          scale: 1.06,
          xPercent: i % 2 === 0 ? -2 : 2,
          yPercent: i % 3 === 0 ? -1.5 : 1.5,
        });
        tl.to(sc, { opacity: 1, duration: 1.4, ease: "power2.inOut" }, start);
        tl.to(
          sc,
          { scale: 1.18, xPercent: 0, yPercent: 0, duration: 6.4, ease: "none" },
          start,
        );
        tl.to(sc, { opacity: 0, duration: 1.4, ease: "power2.inOut" }, start + 5);
      });

      const words = ref.current?.querySelectorAll<HTMLElement>("[data-word]");
      gsap.fromTo(
        words || [],
        { y: "115%", opacity: 0 },
        { y: "0%", opacity: 1, duration: 1.2, ease: "expo.out", stagger: 0.06, delay: 0.6 },
      );
    },
    { scope: ref },
  );

  return (
    <section
      ref={ref}
      className="relative w-full h-[100svh] min-h-[680px] overflow-hidden bg-ink"
    >
      {/* Cinematic background */}
      <div className="absolute inset-0">
        {SCENES.map((src, i) => (
          <div
            key={src}
            data-scene
            className="absolute inset-0 will-change-transform"
            style={{ opacity: 0 }}
          >
            <Image src={src} alt="" fill priority={i === 0} quality={90} sizes="100vw" className="object-cover" />
          </div>
        ))}
        <div className="absolute inset-0 bg-gradient-to-b from-ink/35 via-ink/10 to-ink/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/35 via-transparent to-ink/15" />
      </div>

      {/* Top floating chip — center, just under nav */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        className="absolute top-20 md:top-24 inset-x-0 z-10 flex justify-center px-4"
      >
        <div className="bg-ink/40 backdrop-blur-md text-cream/95 caps-sm border border-cream/20 rounded-full px-4 py-2 inline-flex items-center gap-2 text-[0.6rem] md:text-xs">
          <span className="relative flex w-2 h-2">
            <span className="absolute inline-flex w-full h-full rounded-full bg-clay-glow opacity-50 animate-ping" />
            <span className="relative inline-flex w-2 h-2 rounded-full bg-clay-glow" />
          </span>
          <span className="hidden sm:inline">Sint Jorisplein · Live op</span>
          <span className="sm:hidden">Live ·</span>
          <span className="mono">{new Date().toLocaleDateString("nl-NL", { weekday: "long" })}</span>
        </div>
      </motion.div>

      {/* HEADLINE + CTAS — center stage, no obstructing overlays */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-5 md:px-6">
        <h1 className="display-bold text-cream tracking-[-0.025em] text-[clamp(2.4rem,8.5vw,8.5rem)] leading-[0.96] max-w-[1400px]">
          <span className="block overflow-hidden">
            <span data-word className="inline-block">Een dagje</span>{" "}
            <span data-word className="inline-block display-italic font-light text-clay-glow">tussen</span>
          </span>
          <span className="block overflow-hidden">
            <span data-word className="inline-block">de geur van</span>{" "}
            <span data-word className="inline-block display-italic font-light text-clay-glow">koffie,</span>
          </span>
          <span className="block overflow-hidden">
            <span data-word className="inline-block">linnen en</span>{" "}
            <span data-word className="inline-block display-italic font-light text-clay-glow">leer.</span>
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 0.8 }}
          className="mt-7 text-cream/80 text-base md:text-lg max-w-xl mx-auto"
        >
          22 winkels en horeca-zaken — overdekt, hartstikke levendig, midden
          in het oude Amersfoort.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.6, duration: 0.7 }}
          className="mt-8 md:mt-10 flex flex-wrap gap-2.5 md:gap-3 justify-center"
        >
          <Link
            href="/winkels"
            className="group inline-flex items-center gap-2 bg-cream hover:bg-clay-glow text-ink px-5 md:px-7 py-3 md:py-4 rounded-full transition-colors font-medium text-sm md:text-base"
          >
            Loop het plein op
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </Link>
          <Link
            href="/agenda"
            className="inline-flex items-center gap-2 bg-cream/10 hover:bg-cream/20 backdrop-blur-md border border-cream/30 hover:border-cream text-cream px-5 md:px-7 py-3 md:py-4 rounded-full transition font-medium text-sm md:text-base"
          >
            Agenda
          </Link>
        </motion.div>
      </div>

      {/* Bottom-left mini chip — corner only, won't overlap text */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 2.2, duration: 0.7 }}
        className="absolute bottom-8 left-6 md:left-10 z-10 hidden md:block"
      >
        <div className="bg-ink/40 backdrop-blur-md border border-cream/15 rounded-2xl px-4 py-3 flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-clay-deep text-cream flex items-center justify-center text-xs font-bold mono">22</div>
          <div>
            <div className="caps-sm text-cream/60">Zaken op het plein</div>
            <div className="text-cream text-sm font-medium">Mode · Beauty · Eten</div>
          </div>
        </div>
      </motion.div>

      {/* Bottom-right mini chip */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 2.4, duration: 0.7 }}
        className="absolute bottom-8 right-6 md:right-10 z-10 hidden md:block"
      >
        <div className="bg-ink/40 backdrop-blur-md border border-cream/15 rounded-2xl px-4 py-3">
          <div className="caps-sm text-clay-glow mb-1 mono">Donderdag · Koopavond</div>
          <div className="text-cream text-sm">Geopend tot 21:00</div>
        </div>
      </motion.div>

      {/* Center bottom scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 6, 0] }}
        transition={{ delay: 2.6, duration: 2, y: { repeat: Infinity, duration: 1.8 } }}
        className="absolute bottom-2 inset-x-0 flex justify-center text-cream/55 caps-sm pointer-events-none"
      >
        <span>Scroll om verder te lopen ↓</span>
      </motion.div>
    </section>
  );
}
