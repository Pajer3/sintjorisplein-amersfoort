import CityTips from "@/components/CityTips";

export const metadata = {
  title: "Binnenstad — Sint Jorisplein Amersfoort",
  description: "Wandelroute door de Amersfoortse binnenstad — koffie, oude grachten en hidden gems naast het Sint Jorisplein.",
};

export default function BinnenstadPage() {
  return (
    <>
      <section className="hero-glow pt-32 md:pt-40 pb-16">
        <div className="max-w-[1600px] mx-auto px-6 md:px-10">
          <div className="caps-sm text-clay-deep mb-5">Binnenstad</div>
          <h1 className="display-bold text-[clamp(3rem,8vw,7rem)] leading-[0.94] max-w-4xl">
            Maak van shoppen{" "}
            <span className="display-italic font-normal">een dagje uit.</span>
          </h1>
          <p className="mt-7 text-ink-soft text-lg max-w-2xl leading-relaxed">
            Het Sint Jorisplein is jouw startpunt. Combineer met de Krommestraat,
            de oude Hof of een terras langs de Singel — alles op loopafstand.
          </p>
        </div>
      </section>
      <CityTips />
    </>
  );
}
