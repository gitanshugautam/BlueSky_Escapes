import { Link } from "react-router-dom";
import { FaCarSide, FaCar, FaShuttleVan, FaUsers, FaWhatsapp } from "react-icons/fa";
import { waLink } from "../config/site";

const icons = { sedan: FaCarSide, suv: FaCar, van: FaShuttleVan };

export default function FleetCard({ car }) {
  const Icon = icons[car.icon] || FaCarSide;
  return (
    <article className="lift group bg-white border border-line rounded-lg overflow-hidden flex flex-col h-full">
      <div className="h-44 overflow-hidden">
        {car.img ? (
          <img src={car.img} alt={car.name} loading="lazy" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
        ) : (
          <div className="h-full bg-gradient-to-br from-pine to-pine-dark flex items-center justify-center">
            <Icon className="text-white/90 text-7xl transition-transform duration-500 group-hover:scale-125 group-hover:-rotate-3" />
          </div>
        )}
      </div>
      <div className="p-5 flex flex-col flex-1">
        <h3 className="text-xl font-semibold">{car.name}</h3>
        {car.model && <p className="text-sm text-ink/60">{car.model}</p>}
        <p className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-pine bg-snow border border-line rounded-full px-3 py-1 self-start">
          <FaUsers /> Up to {car.seats} passengers
        </p>
        <div className="mt-auto pt-5 grid grid-cols-2 gap-3">
          <Link to={`/booking?type=car&car=${encodeURIComponent(car.name)}`} className="tap btn-shine text-center bg-pine text-white font-semibold py-2 rounded-md">
            Book
          </Link>
          <a
            href={waLink(`Hello, I would like to enquire about the ${car.name}. Please share details and rates.`)}
            target="_blank"
            rel="noreferrer"
            className="tap flex items-center justify-center gap-2 border border-pine text-pine font-semibold py-2 rounded-md hover:bg-pine hover:text-white"
          >
            <FaWhatsapp /> Enquire
          </a>
        </div>
      </div>
    </article>
  );
}
