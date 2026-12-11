import { useEffect } from "react";
import { BrowserRouter, Routes, Route, Link, useLocation } from "react-router-dom";
import { waLink } from "./config/site";
import usePageMeta from "./hooks/usePageMeta";
import HeroBanner from "./components/HeroBanner";
import Fleet from "./pages/Fleet";
import PageBanner from "./components/PageBanner";
import { FaWhatsapp } from "react-icons/fa";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Footer from "./components/Footer";
import Booking from "./pages/Booking";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Blog from "./pages/Blog";
function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

function HomeMeta() {
  usePageMeta("", "Well-planned tour packages for Himachal, Ladakh, Kashmir and Char Dham. Enquire on WhatsApp for itinerary and quote.");
  return null;
}

function NotFound() {
  return (
    <div className="max-w-xl mx-auto px-4 pt-24 pb-24 text-center">
      <h1 className="text-4xl font-semibold text-pine-dark">Page not found</h1>
      <p className="mt-3 text-ink/70">The page you are looking for does not exist or has been moved.</p>
      <Link to="/" className="inline-block mt-6 bg-pine text-white font-semibold px-6 py-3 rounded-md hover:bg-pine-dark transition">Back to home</Link>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>

      <ScrollToTop />
      <Navbar />

      <Routes>

        {/* Home */}
        <Route
          path="/"
          element={
            <>
              <HomeMeta />
              <HeroBanner />
              <Hero />
            </>
          }
        />

        {/* Booking Page */}
        <Route path="/booking" element={<><PageBanner eyebrow="Reservations" title="Book your trip" subtitle="Send your details on WhatsApp and we will reply with a plan and quote." /><Booking /></>} />
<Route path="/about" element={<><PageBanner eyebrow="Our story" title="About us" subtitle="Well-planned, comfortable travel across the Himalayas." /><About /></>} />
<Route path="/contact" element={<><PageBanner eyebrow="Get in touch" title="Contact us" subtitle="Call, WhatsApp or message us. We are happy to help." /><Contact /></>} />
<Route path="/blog" element={<><PageBanner eyebrow="Travel stories" title="Travel blog" subtitle="Guides and tips for your next Himalayan trip." /><Blog /></>} />
<Route path="/fleet" element={<><PageBanner eyebrow="Our vehicles" title="Our fleet" subtitle="Choose a vehicle that suits your group." /><Fleet /></>} />
<Route path="*" element={<NotFound />} />
      </Routes>

      <Footer />

      <a
        href={waLink()}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="tap wa-pulse fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg hover:brightness-95 transition"
      >
        <FaWhatsapp size={30} />
      </a>

    </BrowserRouter>
  );
}

export default App;