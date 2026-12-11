import { Link } from "react-router-dom";
import usePageMeta from "../hooks/usePageMeta";
import Reveal from "../components/Reveal";
import FleetCard from "../components/FleetCard";
import { FLEET } from "../config/fleet";

export default function Fleet() {
  usePageMeta("Our fleet", "Book a car with driver for outstation trips, sightseeing and airport transfers in our own well-maintained vehicles.");
  return (
    <div className="max-w-7xl mx-auto px-4 pt-12 pb-16">
      <p className="mt-3 text-center text-ink/70 max-w-2xl mx-auto">Choose a vehicle that suits your group. Book online or enquire on WhatsApp for rates.</p>
      <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {FLEET.map((car, i) => (
          <Reveal key={car.id} variant="pop" delay={i * 100} className="h-full">
            <FleetCard car={car} />
          </Reveal>
        ))}
      </div>
      <div className="mt-14 text-center">
        <p className="text-ink/70">Not sure which vehicle is right for you?</p>
        <Link to="/booking?type=car" className="tap btn-shine inline-block mt-3 bg-saffron text-ink font-semibold px-8 py-3 rounded-md">Tell us your plan</Link>
      </div>
    </div>
  );
}
