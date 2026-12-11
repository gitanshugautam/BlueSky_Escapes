import SectionHeading from "./SectionHeading";
import { Link } from "react-router-dom";
import Reveal from "./Reveal";
import FleetCard from "./FleetCard";
import { FLEET } from "../config/fleet";

export default function FleetPreview() {
  return (
    <section className="max-w-7xl mx-auto px-4 py-20">
      <Reveal>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <SectionHeading eyebrow="Fleet" title="Our own fleet" text="Travel in vehicles we own and maintain, with a driver who knows the routes." />
          </div>
          <Link to="/fleet" className="tap text-pine font-semibold border border-pine px-5 py-2 rounded-md hover:bg-pine hover:text-white">View all vehicles</Link>
        </div>
      </Reveal>
      <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {FLEET.map((car, i) => (
          <Reveal key={car.id} variant="pop" delay={i * 100} className="h-full">
            <FleetCard car={car} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
