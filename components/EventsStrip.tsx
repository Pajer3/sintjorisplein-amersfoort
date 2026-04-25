"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { EVENTS } from "@/lib/data";

export default function EventsStrip() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        "[data-event]",
        { opacity: 0, y: 50 },
        {
          opacity: 1, y: 0, duration: 0.9, stagger: 0.1, ease: "expo.out",
          scrollTrigger: { trigger: ref.current, start: "top 75%" },
        },
      );
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className="bg-ink text-cream py-20 md:py-32 overflow-hidden">
      <div className="max-w-[1600px] mx-auto px-5 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 md:gap-6 mb-10 md:mb-14">
          <div>
            <div className="caps-sm text-clay-glow mb-3">Agenda</div>
            <h2 className="display-bold text-cream text-[clamp(2.4rem,6vw,5.4rem)] leading-[0.96]">
              Wat staat er{" "}
              <span className="display-italic font-normal text-clay-glow">op het programma?</span>
            </h2>
          </div>
          <Link
            href="/agenda"
            className="caps inline-flex items-center gap-2 bg-cream/10 hover:bg-clay-deep text-cream px-5 py-3 rounded-full transition border border-cream/15"
          >
            Hele agenda →
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-4 md:gap-6">
          {EVENTS.map((e, i) => (
            <article
              key={i}
              data-event
              className="group relative aspect-[4/5] rounded-3xl overflow-hidden border border-cream/10"
            >
              <Image
                src={e.image}
                alt={e.title}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                quality={90}
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
              <div className="absolute inset-0 p-7 flex flex-col justify-between">
                <div className="bg-cream text-ink mono text-xs uppercase tracking-wider self-start rounded-full px-4 py-1.5">
                  {e.date}
                </div>
                <div>
                  <h3 className="display-bold text-cream text-2xl md:text-3xl leading-[1.1] mb-3">
                    {e.title}
                  </h3>
                  <p className="text-cream/75 text-sm leading-relaxed line-clamp-2">{e.intro}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
