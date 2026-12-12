import { Link } from "react-router-dom";
import { FaInstagram, FaWhatsapp } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { SITE, waLink } from "../config/site";

export default function Footer() {
  const link = "text-white/70 hover:text-white transition";
  return (
    <footer className="bg-ink text-white mt-0">
      <div className="max-w-7xl mx-auto px-4 py-12 grid gap-8 sm:grid-cols-2 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-3"><img src="/images/bluesky-logo-alt.webp" alt={`${SITE.name} logo`} className="h-20 w-20 object-contain" /><h2 className="text-xl font-semibold">{SITE.name}</h2></div>
          <p className="mt-3 text-sm text-white/70 leading-relaxed">{SITE.tagline}.</p>
          <Link to="/booking" className="tap btn-shine mt-4 inline-block bg-saffron text-ink text-sm font-semibold px-5 py-2.5 rounded-md">Book a trip</Link>
        </div>
        <div>
          <h3 className="font-semibold mb-3 font-sans">Quick links</h3>
          <ul className="space-y-2 text-sm">
            <li><Link to="/" className={link}>Home</Link></li>
            <li><a href="/#destinations" className={link}>Destinations</a></li>
            <li><Link to="/fleet" className={link}>Our Fleet</Link></li>
            <li><Link to="/blog" className={link}>Blog</Link></li>
            <li><Link to="/about" className={link}>About</Link></li>
            <li><Link to="/contact" className={link}>Contact</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="font-semibold mb-3 font-sans">Destinations</h3>
          <ul className="space-y-2 text-sm text-white/70">
            <li>Himachal</li><li>Kashmir</li><li>Ladakh</li><li>Char Dham</li><li>Rajasthan</li>
          </ul>
        </div>
        <div>
          <h3 className="font-semibold mb-3 font-sans">Contact</h3>
          <p className="text-sm"><a href={`tel:${SITE.phone}`} className={link}>{SITE.phone}</a></p>
          <p className="text-sm mt-1"><a href={`mailto:${SITE.email}`} className={link}>{SITE.email}</a></p>
          <div className="flex gap-4 mt-4 text-2xl">
            <a href={SITE.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className={link}><FaInstagram /></a>
            <a href={`mailto:${SITE.email}`} aria-label="Email" className={link}><MdEmail /></a>
            <a href={waLink()} target="_blank" rel="noreferrer" aria-label="WhatsApp" className={link}><FaWhatsapp /></a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 text-center text-sm text-white/50 py-4">
        © {new Date().getFullYear()} {SITE.name}. All rights reserved.
      </div>
    </footer>
  );
}
