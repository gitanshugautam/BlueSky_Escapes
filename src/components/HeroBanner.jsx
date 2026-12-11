import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { SITE } from "../config/site";
import Mountains from "./Mountains";

const slides = ["/images/Himachal2.jpg", "/images/ladakh.jpg", "/images/4_dham.jpg", "/images/j.jpg"];
const chips = ["Himachal", "Ladakh", "Kashmir", "Char Dham"];

export default function HeroBanner() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % slides.length), 5000);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="grid md:grid-cols-2 md:h-[calc(100vh-6.25rem)] md:min-h-[540px] md:max-h-[760px]">
      <div className="relative overflow-hidden bg-pine-dark text-white flex items-center px-6 md:px-14 pt-14 pb-32 md:pb-24">
        <div className="dots absolute inset-0" />
        <Mountains className="absolute bottom-0 inset-x-0 w-full h-24 text-pine/50" />
        <Mountains className="absolute bottom-0 inset-x-0 w-full h-16 -scale-x-100 text-pine/80" />
        <div className="relative max-w-xl hero-in">
          <p className="text-saffron text-sm font-semibold uppercase tracking-widest">{SITE.tagline}</p>
          <h1 className="mt-4 text-4xl sm:text-5xl font-bold leading-tight">
            Travel the <span className="text-saffron">Himalayas</span> with comfort and confidence
          </h1>
          <p className="mt-4 text-lg text-white/80">
            Well-planned tour packages for Himachal, Ladakh, Kashmir and Char Dham.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/booking" className="tap btn-shine bg-saffron text-ink font-semibold px-7 py-3 rounded-md">Book a trip</Link>
            <Link to="/fleet" className="tap border border-white/70 font-semibold px-7 py-3 rounded-md hover:bg-white/10">Our fleet</Link>
            <a href="#destinations" className="tap border border-white/70 font-semibold px-7 py-3 rounded-md hover:bg-white/10">View destinations</a>
          </div>
        </div>
      </div>

      <div className="relative min-h-[340px] overflow-hidden bg-line">
        {slides.map((src, idx) => (
          <img
            key={src}
            src={src}
            alt=""
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${idx === i ? "opacity-100 kenburns" : "opacity-0"}`}
          />
        ))}
        <div className="absolute bottom-5 left-5 right-5 flex flex-wrap gap-2">
          {chips.map((c, n) => (
            <span key={c} style={{ animationDelay: `${0.5 + n * 0.12}s` }} className="chip-pop bg-white text-pine-dark text-sm font-semibold px-4 py-1.5 rounded-full shadow">
              {c}
            </span>
          ))}
        </div>
        <div className="absolute top-4 right-4 flex gap-2">
          {slides.map((s, idx) => (
            <button key={s} onClick={() => setI(idx)} aria-label={`Show photo ${idx + 1}`} className={`h-2.5 rounded-full transition-all ${idx === i ? "w-7 bg-white" : "w-2.5 bg-white/60"}`} />
          ))}
        </div>
      </div>
    </section>
  );
}
