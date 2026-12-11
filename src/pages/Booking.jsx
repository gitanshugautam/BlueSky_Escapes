import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import usePageMeta from "../hooks/usePageMeta";
import { waLink } from "../config/site";
import { FLEET } from "../config/fleet";

const destinations = ["Himachal", "Ladakh", "Kashmir", "Char Dham", "Rajasthan", "Uttarakhand"];
const tripTypes = ["One-way trip", "Round trip", "Local sightseeing", "Airport / station transfer"];
const field = "w-full border border-line bg-white p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-pine transition";

export default function Booking() {
  usePageMeta("Book your trip", "Book a tour package or a car with driver. Send your enquiry on WhatsApp and get a plan and quote.");
  const [params] = useSearchParams();
  const [type, setType] = useState(params.get("type") === "car" ? "car" : "package");
  const [form, setForm] = useState({
    name: "", phone: "", destination: "", date: "", travellers: "", message: "",
    pickup: "", drop: "", car: params.get("car") || "", tripType: "",
  });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const lines = type === "car"
      ? [
          "Hello, I would like to book a car:",
          "",
          `Name: ${form.name}`,
          `Phone: ${form.phone}`,
          `Trip type: ${form.tripType}`,
          `Pickup: ${form.pickup}`,
          `Drop: ${form.drop || "-"}`,
          `Vehicle: ${form.car || "Please suggest"}`,
          `Date: ${form.date || "Not decided"}`,
          `Passengers: ${form.travellers || "Not specified"}`,
          `Message: ${form.message || "-"}`,
        ]
      : [
          "Hello, I would like to enquire about a tour package:",
          "",
          `Name: ${form.name}`,
          `Phone: ${form.phone}`,
          `Destination: ${form.destination}`,
          `Travel date: ${form.date || "Not decided"}`,
          `Travellers: ${form.travellers || "Not specified"}`,
          `Message: ${form.message || "-"}`,
        ];
    window.open(waLink(lines.join("\n")), "_blank");
  };

  const tab = (id, label) => (
    <button
      type="button"
      onClick={() => setType(id)}
      className={`tap flex-1 py-2.5 rounded-md font-semibold text-sm ${type === id ? "bg-pine text-white shadow" : "text-ink/70 hover:text-pine"}`}
    >
      {label}
    </button>
  );

  return (
    <div className="w-full flex justify-center px-4 pt-12 pb-16">
      <div className="w-full max-w-2xl bg-white rounded-lg border border-line p-6 sm:p-8">
        <p className="text-center text-ink/70 mt-2 mb-6">Fill in the details and send them to us on WhatsApp. We will reply with a plan and quote.</p>

        <div className="flex gap-2 p-1 bg-snow border border-line rounded-lg mb-6">
          {tab("package", "Tour package")}
          {tab("car", "Car with driver")}
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input type="text" name="name" placeholder="Full name" required value={form.name} onChange={handleChange} className={field} />
          <input type="tel" name="phone" placeholder="Phone number" required value={form.phone} onChange={handleChange} className={field} />

          {type === "package" ? (
            <select name="destination" required value={form.destination} onChange={handleChange} className={field}>
              <option value="" disabled>Select destination</option>
              {destinations.map((d) => <option key={d}>{d}</option>)}
            </select>
          ) : (
            <>
              <select name="tripType" required value={form.tripType} onChange={handleChange} className={field}>
                <option value="" disabled>Select trip type</option>
                {tripTypes.map((t) => <option key={t}>{t}</option>)}
              </select>
              <div className="grid sm:grid-cols-2 gap-4">
                <input type="text" name="pickup" placeholder="Pickup location" required value={form.pickup} onChange={handleChange} className={field} />
                <input type="text" name="drop" placeholder="Drop location" value={form.drop} onChange={handleChange} className={field} />
              </div>
              <select name="car" value={form.car} onChange={handleChange} className={field}>
                <option value="">Not sure, please suggest a vehicle</option>
                {FLEET.map((c) => <option key={c.id}>{c.name}</option>)}
              </select>
            </>
          )}

          <div className="grid sm:grid-cols-2 gap-4">
            <input type="date" name="date" value={form.date} onChange={handleChange} className={field} aria-label="Travel date" />
            <input type="number" min="1" name="travellers" placeholder={type === "car" ? "Number of passengers" : "Number of travellers"} value={form.travellers} onChange={handleChange} className={field} />
          </div>
          <textarea name="message" rows="4" placeholder="Anything else we should know?" value={form.message} onChange={handleChange} className={field}></textarea>
          <button type="submit" className="tap btn-shine w-full bg-pine text-white font-semibold py-3 rounded-md">
            Send enquiry on WhatsApp
          </button>
        </form>
      </div>
    </div>
  );
}
