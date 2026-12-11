import { Link } from "react-router-dom";
import Mountains from "./Mountains";

export default function PageBanner({ eyebrow, title, subtitle }) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-pine-dark via-pine-dark to-pine text-white">
      <div className="dots absolute inset-0" />
      <div className="hero-in relative max-w-7xl mx-auto px-4 pt-14 pb-28 text-center">
        {eyebrow && <p className="text-saffron text-sm font-semibold uppercase tracking-widest">{eyebrow}</p>}
        <h1 className="mt-2 text-4xl md:text-5xl font-bold">{title}</h1>
        {subtitle && <p className="mt-3 text-white/80 max-w-2xl mx-auto">{subtitle}</p>}
        <nav aria-label="Breadcrumb" className="mt-5 text-sm text-white/70">
          <Link to="/" className="hover:text-white transition">Home</Link> <span className="mx-1">/</span> <span className="text-white">{title}</span>
        </nav>
      </div>
      <Mountains className="absolute bottom-0 inset-x-0 w-full h-14 md:h-20 text-snow" />
    </section>
  );
}
