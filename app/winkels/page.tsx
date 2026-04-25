import CategoryFilter from "@/components/CategoryFilter";

export const metadata = {
  title: "Winkels — Sint Jorisplein Amersfoort",
  description: "22 winkels en horeca-zaken op het Sint Jorisplein. Mode, beauty, eten en drinken — alles onder één dak.",
};

export default function WinkelsPage() {
  return (
    <>
      <section className="hero-glow pt-32 md:pt-40 pb-12">
        <div className="max-w-[1600px] mx-auto px-6 md:px-10">
          <div className="caps-sm text-clay-deep mb-5">Winkels</div>
          <h1 className="display-bold text-[clamp(3rem,8vw,7rem)] leading-[0.94] max-w-4xl">
            22 zaken,{" "}
            <span className="display-italic font-normal">één bestemming.</span>
          </h1>
          <p className="mt-7 text-ink-soft text-lg md:text-xl leading-relaxed max-w-2xl">
            Filter op categorie of scroll door alles. Van internationale modeketens
            tot lokale horeca — iedereen heeft hier een eigen plek.
          </p>
        </div>
      </section>
      <CategoryFilter />
    </>
  );
}
