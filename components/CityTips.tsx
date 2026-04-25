"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CITY_TIPS } from "@/lib/data";

export default function CityTips() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        "[data-tip]",
        { opacity: 0, y: 30 },
        {
          opacity: 1, y: 0, duration: 0.8, stagger: 0.08, ease: "expo.out",
          scrollTrigger: { trigger: ref.current, start: "top 80%" },
        },
      );
      gsap.to("[data-tip-img]", {
        yPercent: -8,
        ease: "none",
        scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true },
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className="bg-cream-warm border-y border-line py-24 md:py-32">
      <div className="max-w-[1600px] mx-auto px-6 md:px-10">
        <div className="grid lg:grid-cols-12 gap-10 mb-12">
          <div className="lg:col-span-7">
            <div className="caps-sm text-clay-deep mb-3">In de buurt</div>
            <h2 className="display-bold text-[clamp(2.4rem,6vw,5.4rem)] leading-[0.96]">
              Maak er{" "}
              <span className="display-italic font-normal">een dag van.</span>
            </h2>
            <p className="mt-6 text-ink-soft text-lg leading-relaxed max-w-xl">
              Het Sint Jorisplein zit op loopafstand van de mooiste plekken
              van Amersfoort. Strooien je shopping-dag uit over de oude binnenstad.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-5 md:gap-6">
          {CITY_TIPS.map((tip, i) => (
            <article key={tip.title} data-tip className="group">
              <div className="relative aspect-[4/5] rounded-3xl overflow-hidden mb-5 bg-bone">
                <div data-tip-img className="absolute inset-0">
                  <Image
                    src={tip.image}
                    alt={tip.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    quality={85}
                    className="object-cover"
                  />
                </div>
                <div className="absolute top-5 left-5 mono text-clay-deep bg-cream rounded-full px-3 py-1 text-xs">
                  0{i + 1}
                </div>
              </div>
              <h3 className="display-bold text-2xl mb-2">{tip.title}</h3>
              <p className="text-ink-mute leading-relaxed max-w-sm">{tip.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
