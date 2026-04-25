import { HOURS, PLEIN } from "@/lib/data";
import Link from "next/link";
import Image from "next/image";

export default function VisitInfo() {
  return (
    <section className="bg-cream py-20 md:py-32">
      <div className="max-w-[1500px] mx-auto px-5 md:px-10 grid lg:grid-cols-12 gap-4 md:gap-6">
        <div className="lg:col-span-7 bg-clay-deep text-cream rounded-[1.5rem] md:rounded-[2rem] p-8 md:p-14 relative overflow-hidden">
          <div className="caps-sm text-clay-glow mb-5">Bezoek ons</div>
          <h2 className="display-bold text-[clamp(2.2rem,5vw,4.4rem)] leading-[0.96]">
            Sint Jorisplein,
            <br />
            <span className="display-italic font-normal">midden in de stad.</span>
          </h2>
          <p className="mt-6 text-cream/75 max-w-md leading-relaxed">
            Loop binnen via de Snouckaertlaan of vanaf het Lieve Vrouweplein.
            We zijn overdekt — perfect bij regen of zon.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="https://maps.google.com/?q=Sint+Jorisplein+Amersfoort"
              target="_blank"
              rel="noopener"
              className="caps bg-cream text-ink hover:bg-clay-glow px-6 py-3.5 rounded-full transition inline-flex items-center gap-2"
            >
              Routebeschrijving →
            </a>
            <Link
              href="/info"
              className="caps border border-cream/30 hover:border-cream text-cream hover:bg-cream/10 px-6 py-3.5 rounded-full transition"
            >
              Bereikbaarheid
            </Link>
          </div>

          <div className="mt-12 relative aspect-[16/8] rounded-2xl overflow-hidden bg-cream/10 border border-cream/15">
            <Image
              src="/assets/brand/plattegrond.png"
              alt="Plattegrond Sint Jorisplein"
              fill
              sizes="50vw"
              className="object-contain p-4"
            />
          </div>
        </div>

        <div className="lg:col-span-5 bg-paper border border-line rounded-[1.5rem] md:rounded-[2rem] p-8 md:p-12">
          <div className="caps-sm text-clay-deep mb-5">Openingstijden</div>
          <div className="space-y-2.5">
            {HOURS.map((h) => (
              <div
                key={h.day}
                className={`flex justify-between text-sm pb-2.5 border-b border-line last:border-0 ${
                  h.featured ? "text-clay-deep font-semibold" : ""
                }`}
              >
                <span className={h.featured ? "" : "text-ink-soft"}>{h.day}</span>
                <span className="mono">{h.label}</span>
              </div>
            ))}
          </div>
          <div className="mt-7 pt-6 border-t border-line">
            <div className="caps-sm text-ink-mute mb-2">Contact</div>
            <a href={`mailto:${PLEIN.email}`} className="text-ink hover:text-clay-deep transition block font-medium">
              {PLEIN.email}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
