import Hero from "@/components/Hero";
import WalkTour from "@/components/WalkTour";
import CategoryFilter from "@/components/CategoryFilter";
import EventsStrip from "@/components/EventsStrip";
import VisitInfo from "@/components/VisitInfo";

export default function Home() {
  return (
    <>
      <Hero />
      <WalkTour />
      <CategoryFilter />
      <EventsStrip />
      <VisitInfo />
    </>
  );
}
