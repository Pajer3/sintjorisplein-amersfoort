"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const SCENES = [
  {
    image: "/assets/pexels/walk-2.jpg",
    chip: "Entree",
    label: "Snouckaertlaan",
    title: "Stap binnen.",
    text: "Door de glazen entree, het oude Amersfoort achter je.",
  },
  {
    image: "/assets/pexels/fashion.jpg",
    chip: "Mode",
    label: "Eerste rij",
    title: "Stof & silhouet.",
    text: "Mango, H&M, Sissy-Boy, Jed Mode — de mode-flank.",
  },
  {
    image: "/assets/pexels/beauty.jpg",
    chip: "Beauty",
    label: "Tweede etage",
    title: "Geur, glans, advies.",
    text: "ParfumBar, Siebel Juweliers, Vits en Mins voor de details.",
  },
  {
    image: "/assets/pexels/food-1.jpg",
    chip: "Eten & Drinken",
    label: "Het hart",
    title: "Pauze met smaak.",
    text: "Cribs, Coco & Sebas, Little Italy, Johnny's Burger — kies maar.",
  },
  {
    image: "/assets/pexels/walk-3.jpg",
    chip: "Buiten",
    label: "Lieve Vrouweplein",
    title: "De stad in.",
    text: "Krommestraat, Hof, Kamp & Singel — alles op loopafstand.",
  },
];

export default function WalkTour() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1023px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return isMobile ? <MobileTour /> : <DesktopTour />;
}

/* ----------------------------- DESKTOP — pin + horizontal -------------------- */

function DesktopTour() {
  const ref = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [activeScene, setActiveScene] = useState(0);

  useGSAP(
    () => {
      const track = trackRef.current;
      const scenes = ref.current?.querySelectorAll<HTMLElement>("[data-tour-scene]");
      if (!track || !scenes?.length) return;

      const totalScroll = track.scrollWidth - window.innerWidth;
      const horizontalTween = gsap.to(track, {
        x: -totalScroll,
        ease: "none",
        scrollTrigger: {
          trigger: ref.current,
          start: "top top",
          end: () => `+=${totalScroll}`,
          scrub: 0.5,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            setProgress(self.progress);
            const idx = Math.min(SCENES.length - 1, Math.floor(self.progress * SCENES.length));
            setActiveScene(idx);
          },
        },
      });

      scenes.forEach((sc) => {
        const img = sc.querySelector<HTMLElement>("[data-tour-img]");
        if (img) {
          gsap.fromTo(
            img,
            { scale: 1.18 },
            {
              scale: 1,
              ease: "none",
              scrollTrigger: {
                trigger: sc,
                containerAnimation: horizontalTween,
                start: "left center",
                end: "right center",
                scrub: true,
              },
            },
          );
        }
      });

      gsap.fromTo(
        "[data-tour-intro]",
        { opacity: 0, y: 30 },
        {
          opacity: 1, y: 0, duration: 0.7,
          scrollTrigger: { trigger: ref.current, start: "top 60%", toggleActions: "play none none reverse" },
        },
      );
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className="relative bg-ink overflow-hidden">
      {/* TOP HUD */}
      <div className="absolute top-0 inset-x-0 z-30 pointer-events-none">
        <div className="max-w-[1600px] mx-auto px-6 md:px-10 pt-6 md:pt-8">
          <div data-tour-intro className="flex items-end justify-between gap-4">
            <div>
              <div className="caps-sm text-clay-glow mono mb-2">Een wandeling · {String(activeScene + 1).padStart(2, "0")} / {String(SCENES.length).padStart(2, "0")}</div>
              <h2 className="display-bold text-cream text-[clamp(1.4rem,2.6vw,2.4rem)] tracking-tight leading-tight">
                {SCENES[activeScene]?.label}
              </h2>
            </div>
            <div className="flex items-center gap-2">
              {SCENES.map((s, i) => (
                <div
                  key={i}
                  className={`h-[3px] rounded-full transition-all duration-500 ${
                    i < activeScene ? "w-12 bg-clay-glow" : i === activeScene ? "w-20 bg-cream" : "w-8 bg-cream/20"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Bottom progress */}
        <div className="absolute bottom-0 inset-x-0 px-6 md:px-10 pb-5">
          <div className="max-w-[1600px] mx-auto flex items-center gap-4">
            <span className="mono text-xs text-cream/40">{String(Math.floor(progress * 100)).padStart(2, "0")}%</span>
            <div className="flex-1 h-[2px] bg-cream/10 rounded-full overflow-hidden">
              <div
                className="h-full bg-clay-glow rounded-full transition-transform"
                style={{ transform: `scaleX(${progress})`, transformOrigin: "left" }}
              />
            </div>
            <span className="mono text-xs text-cream/40">{SCENES.length} scenes</span>
          </div>
        </div>
      </div>

      <div ref={trackRef} className="flex h-screen will-change-transform">
        {SCENES.map((s, i) => (
          <article key={i} data-tour-scene className="relative shrink-0 w-screen h-screen flex items-end justify-start">
            <div data-tour-img className="absolute inset-0 will-change-transform">
              <Image src={s.image} alt={s.title} fill sizes="100vw" quality={90} className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/30 to-ink/40" />
              <div className="absolute inset-0 bg-gradient-to-r from-ink/40 via-transparent to-transparent" />
            </div>

            <div className="absolute top-24 right-8 md:right-12 z-10">
              <div className="bg-ink/40 backdrop-blur-md border border-cream/15 rounded-2xl px-4 py-2 flex items-center gap-3">
                <span className="mono text-clay-glow text-xs">FRAME {String(i + 1).padStart(2, "0")}</span>
                <span className="w-1 h-1 rounded-full bg-cream/30" />
                <span className="caps-sm text-cream/85">{s.chip}</span>
              </div>
            </div>

            <div className="relative z-10 px-8 md:px-16 lg:px-24 pb-20 md:pb-28 max-w-2xl">
              <div className="caps-sm text-clay-glow mono mb-4">{s.label}</div>
              <h3 className="display-bold text-cream text-[clamp(2.4rem,6vw,5.5rem)] leading-[1.0] mb-5 tracking-[-0.02em]">{s.title}</h3>
              <p className="text-cream/75 text-base md:text-lg leading-relaxed max-w-md">{s.text}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------- MOBILE — vertical sticky cinema ------------------ */

function MobileTour() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const cards = ref.current?.querySelectorAll<HTMLElement>("[data-mobile-scene]");
      cards?.forEach((c) => {
        const img = c.querySelector<HTMLElement>("[data-mobile-img]");
        if (img) {
          gsap.fromTo(
            img,
            { scale: 1.15 },
            {
              scale: 1,
              ease: "none",
              scrollTrigger: { trigger: c, start: "top bottom", end: "bottom top", scrub: true },
            },
          );
        }
        gsap.fromTo(
          c.querySelectorAll("[data-mobile-text]"),
          { opacity: 0, y: 30 },
          {
            opacity: 1, y: 0, duration: 0.8, ease: "expo.out", stagger: 0.08,
            scrollTrigger: { trigger: c, start: "top 70%" },
          },
        );
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className="relative bg-ink">
      {/* Section heading */}
      <div className="px-6 pt-20 pb-8 max-w-2xl">
        <div className="caps-sm text-clay-glow mono mb-2">Een wandeling · 5 scenes</div>
        <h2 className="display-bold text-cream text-3xl tracking-tight leading-tight">
          Door het plein.
        </h2>
      </div>

      <div className="space-y-4 px-4 pb-12">
        {SCENES.map((s, i) => (
          <article
            key={i}
            data-mobile-scene
            className="relative aspect-[3/4] rounded-3xl overflow-hidden"
          >
            <div data-mobile-img className="absolute inset-0 will-change-transform">
              <Image src={s.image} alt={s.title} fill sizes="100vw" quality={88} className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-ink/30" />
            </div>

            <div className="absolute top-4 right-4 bg-ink/40 backdrop-blur-md border border-cream/15 rounded-full px-3 py-1.5 flex items-center gap-2">
              <span className="mono text-clay-glow text-[0.65rem]">FRAME {String(i + 1).padStart(2, "0")}</span>
              <span className="w-1 h-1 rounded-full bg-cream/30" />
              <span className="caps-sm text-cream/80 text-[0.6rem]">{s.chip}</span>
            </div>

            <div className="absolute bottom-0 inset-x-0 p-6">
              <div data-mobile-text className="caps-sm text-clay-glow mono mb-2 text-[0.65rem]">{s.label}</div>
              <h3 data-mobile-text className="display-bold text-cream text-3xl leading-[1.0] mb-3 tracking-[-0.02em]">{s.title}</h3>
              <p data-mobile-text className="text-cream/75 text-sm leading-relaxed max-w-sm">{s.text}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
