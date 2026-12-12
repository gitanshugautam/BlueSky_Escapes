import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { HiMenu, HiX } from "react-icons/hi";
import { FaPhoneAlt, FaWhatsapp, FaInstagram, FaEnvelope } from "react-icons/fa";
import { SITE, waLink } from "../config/site";

const links = [
  { to: "/", label: "Home" },
  { to: "/#destinations", label: "Destinations", hash: true },
  { to: "/fleet", label: "Our Fleet" },
  { to: "/blog", label: "Blog" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

function TopBar() {
  return (
    <div className="hidden sm:block bg-pine-dark text-white/90 text-xs">
      <div className="max-w-7xl mx-auto px-4 h-9 flex items-center justify-between">
        <div className="flex items-center gap-5">
          <a href={`tel:${SITE.phone}`} className="flex items-center gap-2 hover:text-saffron transition"><FaPhoneAlt size={11} /> {SITE.phone}</a>
          <a href={`mailto:${SITE.email}`} className="hidden md:flex items-center gap-2 hover:text-saffron transition"><FaEnvelope size={12} /> {SITE.email}</a>
        </div>
        <div className="flex items-center gap-4">
          <span className="hidden md:inline text-white/70">{SITE.tagline}</span>
          <a href={SITE.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="hover:text-saffron transition"><FaInstagram size={15} /></a>
        </div>
      </div>
    </div>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <>
      <TopBar />
      <header className={`sticky top-0 z-50 bg-white/95 backdrop-blur border-b transition-shadow duration-300 ${scrolled ? "shadow-lg border-transparent" : "border-line"}`}>
        <div className={`max-w-7xl mx-auto px-4 flex items-center justify-between transition-all duration-300 ${scrolled ? "h-14" : "h-16"}`}>
          <Link to="/" className="group flex items-center gap-3">
            <img src="/images/bluesky-logo.webp" alt={`${SITE.name} logo`} className="h-12 w-12 object-contain transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3" />
            <span className="lg:hidden xl:inline font-serif font-semibold text-lg text-pine-dark whitespace-nowrap">{SITE.shortName}</span>
          </Link>

          <nav className="hidden lg:flex items-center gap-7">
            {links.map((l) =>
              l.hash ? (
                <a key={l.label} href={l.to} className="nav-link">{l.label}</a>
              ) : (
                <NavLink key={l.label} to={l.to} end className="nav-link">{l.label}</NavLink>
              )
            )}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <a href={`tel:${SITE.phone}`} className="tap wiggle flex items-center gap-2 border border-pine text-pine text-sm font-semibold px-4 py-2 rounded-full hover:bg-pine hover:text-white">
              <FaPhoneAlt size={13} /> Call now
            </a>
            <Link to="/booking" className="tap btn-shine bg-gradient-to-r from-pine to-pine-dark text-white text-sm font-semibold px-5 py-2.5 rounded-full shadow-md hover:shadow-lg">
              Book a trip
            </Link>
          </div>

          <button className="tap lg:hidden p-2 rounded-md text-ink" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <HiX size={26} /> : <HiMenu size={26} />}
          </button>
        </div>

        {open && (
          <nav className="menu-in lg:hidden border-t border-line bg-white px-4 py-4 flex flex-col gap-1">
            {links.map((l, i) => (
              <a key={l.label} href={l.to} style={{ animationDelay: `${i * 50}ms` }} className="chip-pop tap block px-3 py-3 rounded-md text-ink font-medium hover:bg-snow">
                {l.label}
              </a>
            ))}
            <div className="mt-3 grid grid-cols-2 gap-3">
              <a href={`tel:${SITE.phone}`} className="tap flex items-center justify-center gap-2 border border-pine text-pine font-semibold py-3 rounded-md"><FaPhoneAlt size={14} /> Call</a>
              <a href={waLink()} target="_blank" rel="noreferrer" className="tap flex items-center justify-center gap-2 bg-[#25D366] text-white font-semibold py-3 rounded-md"><FaWhatsapp size={18} /> WhatsApp</a>
            </div>
            <Link to="/booking" className="tap btn-shine mt-1 text-center bg-gradient-to-r from-pine to-pine-dark text-white font-semibold py-3 rounded-md">Book a trip</Link>
          </nav>
        )}
      </header>
    </>
  );
}
