import { Link } from "react-router-dom";
import { FaRupeeSign, FaUserTie, FaMapMarkedAlt, FaHeadset } from "react-icons/fa";
import Packages from "./Packages";
import Gallery from "./Gallery";
import VideoShowcase from "./VideoShowcase";
import Services from "./Services";
import FleetPreview from "./FleetPreview";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import CountUp from "./CountUp";
import Mountains from "./Mountains";
import { waLink } from "../config/site";

const places = [
  { name: "Himachal", img: "/images/Himachal2.jpg" },
  { name: "Jammu & Kashmir", img: "/images/j.jpg" },
  { name: "Ladakh", img: "/images/ladakh.jpg" },
  { name: "Uttarakhand", img: "/images/UTTARAKHAND.jpg" },
  { name: "Rajasthan", img: "/images/rajasthan.jpg" },
];

const reasons = [
  [FaRupeeSign, "Transparent pricing", "Affordable rates with no hidden costs."],
  [FaUserTie, "Experienced drivers", "Trusted drivers who know the mountain roads."],
  [FaMapMarkedAlt, "Customised itineraries", "Plans built around your budget and travel dates."],
  [FaHeadset, "24/7 support", "Reach us by call or WhatsApp throughout your trip."],
];

const steps = [
  ["Send an enquiry", "Tell us your destination, travel dates and group size."],
  ["Get your plan and quote", "We reply with an itinerary and a clear price."],
  ["Confirm and travel", "Once confirmed, we take care of the journey."],
];

const stats = [
  ["500+", "Trips completed"],
  ["300+", "Happy clients"],
  ["10+", "Destinations"],
  ["24/7", "Customer support"],
];

export default function Hero() {
  return (
    <>
      <section className="relative z-10 -mt-10 px-4">
        <Reveal variant="pop">
          <div className="max-w-5xl mx-auto bg-white rounded-xl shadow-xl border border-line grid grid-cols-2 md:grid-cols-4 md:divide-x divide-line">
            {stats.map(([n, l]) => (
              <div key={l} className="py-6 px-4 text-center">
                <p className="font-serif text-3xl md:text-4xl font-bold text-pine"><CountUp value={n} /></p>
                <p className="text-sm text-ink/70 mt-1">{l}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      <section id="destinations" className="scroll-mt-24 max-w-7xl mx-auto px-4 pt-20 pb-20">
        <SectionHeading eyebrow="Explore" title="Popular destinations" text="From green valleys to high mountain passes, choose where your next journey begins." />
        <div className="mt-10 grid grid-cols-2 md:grid-cols-6 gap-4">
          {places.map((p, i) => (
            <Reveal key={p.name} variant="pop" delay={i * 90} className={i < 2 ? "md:col-span-3" : "md:col-span-2"}>
              <div className="lift group relative overflow-hidden rounded-xl h-56 md:h-72">
                <img src={p.img} alt={p.name} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-pine-dark/70 via-transparent to-transparent" />
                <p className="absolute bottom-4 left-4 text-white font-serif text-xl font-semibold">{p.name}</p>
                <span className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-pine transition-all duration-300 group-hover:bg-saffron group-hover:text-ink group-hover:translate-x-1">→</span>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <Packages />

      <Services />

      <FleetPreview />

      <VideoShowcase />

      <Gallery />

      <section className="bg-white border-y border-line">
        <div className="max-w-7xl mx-auto px-4 py-20">
          <SectionHeading eyebrow="Why us" title="Why travellers choose us" />
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {reasons.map(([Icon, t, d], i) => (
              <Reveal key={t} variant="pop" delay={i * 100} className="h-full">
                <div className="lift group h-full rounded-xl border border-line border-t-4 border-t-saffron bg-snow p-6">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-pine text-white transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6"><Icon /></span>
                  <h3 className="mt-4 font-semibold text-lg">{t}</h3>
                  <p className="mt-1 text-sm text-ink/70">{d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-20">
        <SectionHeading eyebrow="Simple process" title="How booking works" />
        <div className="mt-10 grid md:grid-cols-3 gap-6">
          {steps.map(([t, d], i) => (
            <Reveal key={t} variant="pop" delay={i * 120} className="h-full">
              <div className="lift relative h-full overflow-hidden rounded-xl border border-line bg-white p-6">
                <span className="absolute -right-2 -top-4 font-serif text-8xl font-bold text-pine/5">{i + 1}</span>
                <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-pine text-white font-semibold">{i + 1}</span>
                <h3 className="relative mt-4 text-lg font-semibold">{t}</h3>
                <p className="relative mt-1 text-sm text-ink/70">{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden bg-gradient-to-br from-pine-dark to-pine text-white">
        <div className="dots absolute inset-0" />
        <Reveal>
          <div className="relative max-w-7xl mx-auto px-4 pt-16 pb-32 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h2 className="text-3xl md:text-4xl font-semibold">Planning your next trip?</h2>
              <p className="mt-2 text-white/80">Share your dates and destination, and we will send you a plan and quote.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link to="/booking" className="tap btn-shine bg-saffron text-ink font-semibold px-7 py-3 rounded-md">Book a trip</Link>
              <a href={waLink()} target="_blank" rel="noreferrer" className="tap border border-white/60 px-7 py-3 rounded-md font-semibold hover:bg-white/10">WhatsApp us</a>
            </div>
          </div>
        </Reveal>
        <Mountains className="absolute bottom-0 inset-x-0 w-full h-16 md:h-24 text-ink" />
      </section>
    </>
  );
}
