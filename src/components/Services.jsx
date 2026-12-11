import SectionHeading from "./SectionHeading";
import { FaRoute, FaMapMarkedAlt, FaPlaneDeparture, FaMountain } from "react-icons/fa";
import Reveal from "./Reveal";
import { SERVICES } from "../config/fleet";

const icons = { route: FaRoute, map: FaMapMarkedAlt, plane: FaPlaneDeparture, mountain: FaMountain };

export default function Services() {
  return (
    <section className="bg-white border-y border-line">
      <div className="max-w-7xl mx-auto px-4 py-20">
        <SectionHeading eyebrow="Services" title="What we offer" />
        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((s, i) => {
            const Icon = icons[s.icon] || FaRoute;
            return (
              <Reveal key={s.title} variant="pop" delay={i * 100} className="h-full">
                <div className="lift group h-full border border-line rounded-lg p-6 bg-snow">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-pine text-white text-lg transition-transform duration-300 group-hover:scale-110 group-hover:bg-saffron group-hover:text-ink">
                    <Icon />
                  </span>
                  <h3 className="mt-4 text-lg font-semibold">{s.title}</h3>
                  <p className="mt-1 text-sm text-ink/70">{s.desc}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
