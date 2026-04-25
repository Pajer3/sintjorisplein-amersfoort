import VisitInfo from "@/components/VisitInfo";
import { HOURS, PLEIN } from "@/lib/data";

export const metadata = {
  title: "Info — Sint Jorisplein Amersfoort",
  description: "Bereikbaarheid, openingstijden en parkeerinformatie van het Sint Jorisplein.",
};

const FAQ = [
  {
    q: "Is het plein overdekt?",
    a: "Ja — het Sint Jorisplein is een overdekt winkelcentrum. Bij regen, kou of zon kunt u rustig rondlopen.",
  },
  {
    q: "Waar kan ik parkeren?",
    a: "Onder het plein vindt u de parkeergarage Sint Jorisplein. Eerste 30 minuten gratis, daarna €1,80/uur.",
  },
  {
    q: "Is het rolstoeltoegankelijk?",
    a: "Volledig — er zijn ruime liften en automatische deuren. Honden zijn welkom (mits aangelijnd).",
  },
  {
    q: "Hebben jullie pakketafgifte?",
    a: "Een aantal winkels biedt afhaalpunten voor PostNL en DHL — vraag bij de info-balie.",
  },
];

export default function InfoPage() {
  return (
    <>
      <section className="hero-glow pt-32 md:pt-40 pb-16">
        <div className="max-w-[1600px] mx-auto px-6 md:px-10">
          <div className="caps-sm text-clay-deep mb-5">Info</div>
          <h1 className="display-bold text-[clamp(3rem,8vw,7rem)] leading-[0.94] max-w-4xl">
            Bereikbaar,{" "}
            <span className="display-italic font-normal">overdekt en relaxt.</span>
          </h1>
        </div>
      </section>

      <VisitInfo />

      <section className="bg-cream-warm border-y border-line py-20 md:py-24">
        <div className="max-w-[1100px] mx-auto px-6 md:px-10">
          <div className="caps-sm text-clay-deep mb-3">Veelgesteld</div>
          <h2 className="display-bold text-[clamp(2.2rem,5vw,4rem)] leading-[0.96] mb-12">
            Vragen die we{" "}
            <span className="display-italic font-normal">vaak horen.</span>
          </h2>
          <div className="space-y-3">
            {FAQ.map((f, i) => (
              <details key={i} className="group bg-paper rounded-2xl border border-line p-6 md:p-7 hover:border-clay/30 transition">
                <summary className="flex justify-between items-baseline gap-6 list-none cursor-pointer">
                  <div className="flex items-baseline gap-4">
                    <span className="mono text-clay-deep">0{i + 1}</span>
                    <span className="display-bold text-xl md:text-2xl">{f.q}</span>
                  </div>
                  <span className="caps-sm text-ink-mute group-open:rotate-45 transition-transform">+</span>
                </summary>
                <p className="mt-4 pl-12 text-ink-soft leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-clay-deep text-cream py-20 md:py-24">
        <div className="max-w-[1000px] mx-auto px-6 md:px-10 text-center">
          <h2 className="display-bold text-[clamp(2rem,5vw,4rem)] leading-[0.96]">
            Vragen?{" "}
            <span className="display-italic font-normal">Stuur ons een bericht.</span>
          </h2>
          <p className="mt-6 text-cream/80 text-lg max-w-xl mx-auto">
            We reageren meestal binnen één werkdag.
          </p>
          <a
            href={`mailto:${PLEIN.email}`}
            className="mt-10 inline-flex items-center gap-2 caps bg-cream text-ink hover:bg-clay-glow px-7 py-4 rounded-full transition"
          >
            {PLEIN.email} →
          </a>
        </div>
      </section>
    </>
  );
}
