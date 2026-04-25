import Image from "next/image";
import { EVENTS } from "@/lib/data";

export const metadata = {
  title: "Agenda — Sint Jorisplein Amersfoort",
  description: "Modeshows, koopavonden, festivals en seizoensevents op het Sint Jorisplein.",
};

export default function AgendaPage() {
  return (
    <>
      <section className="hero-glow pt-32 md:pt-40 pb-16">
        <div className="max-w-[1600px] mx-auto px-6 md:px-10">
          <div className="caps-sm text-clay-deep mb-5">Agenda</div>
          <h1 className="display-bold text-[clamp(3rem,8vw,7rem)] leading-[0.94] max-w-4xl">
            Wat staat er{" "}
            <span className="display-italic font-normal">te gebeuren?</span>
          </h1>
        </div>
      </section>

      <section className="bg-cream py-16 md:py-20">
        <div className="max-w-[1300px] mx-auto px-6 md:px-10 space-y-16">
          {EVENTS.map((e, i) => (
            <article
              key={i}
              className={`grid lg:grid-cols-12 gap-8 items-center ${i % 2 === 1 ? "lg:[&>:first-child]:order-2" : ""}`}
            >
              <div className="lg:col-span-6 relative aspect-[4/3] rounded-[2rem] overflow-hidden bg-cream-warm">
                <Image src={e.image} alt={e.title} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
              </div>
              <div className="lg:col-span-6">
                <div className="mono text-clay-deep mb-3 text-lg">{e.date}</div>
                <h2 className="display-bold text-[clamp(2rem,4.5vw,3.5rem)] leading-[1] mb-4">
                  {e.title}
                </h2>
                <p className="text-ink-soft text-lg leading-relaxed max-w-md">{e.intro}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
