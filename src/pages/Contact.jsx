import usePageMeta from "../hooks/usePageMeta";
import { waLink } from "../config/site";
import { useState } from "react";
import { FaInstagram, FaWhatsapp, FaPhone } from "react-icons/fa";

export default function Contact() {
  usePageMeta("Contact us", "Call, WhatsApp or message us to plan your Himachal, Ladakh, Kashmir or Char Dham trip.");
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const text = `New Contact Message:

Name: ${form.name}
Email: ${form.email}
Message: ${form.message}`;

    const url = waLink(text);

    window.open(url, "_blank");
  };

  return (
    <div className="w-full flex justify-center px-4 py-10 pt-12">
      <div className="w-full max-w-6xl">

        <div className="grid md:grid-cols-2 gap-8">

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-lg border border-line p-6 space-y-4"
          >

            <input
              type="text"
              name="name"
              placeholder="Your Name"
              onChange={handleChange}
              className="w-full border p-3 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              onChange={handleChange}
              className="w-full border p-3 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <textarea
              name="message"
              placeholder="Your Message"
              rows="4"
              onChange={handleChange}
              className="w-full border p-3 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            ></textarea>

            <button
              type="submit"
              className="tap btn-shine w-full bg-pine text-white font-semibold py-3 rounded-md hover:bg-pine-dark transition hover:bg-green-600 transition"
            >
              Send on WhatsApp
            </button>

          </form>

          {/* Info */}
          <div className="flex flex-col justify-center space-y-4">

            {/* Phone */}
            <div className="flex items-center gap-3">
              <FaPhone className="text-xl text-pine" />
              <a href="tel:7018546930" className="text-gray-700 hover:text-pine">
                7018546930
              </a>
            </div>

            {/* WhatsApp */}
            <div className="flex items-center gap-3">
              <FaWhatsapp className="text-xl text-green-500" />
              <a
                href={waLink()}
                target="_blank"
                className="text-gray-700 hover:text-green-600"
              >
                Chat on WhatsApp
              </a>
            </div>

            {/* Instagram */}
            <div className="flex items-center gap-3">
              <FaInstagram className="text-xl text-pink-500" />
              <a
                href="https://www.instagram.com/himal_ayantourandtravel"
                target="_blank"
                className="text-gray-700 hover:text-pink-500"
              >
                @himal_ayantourandtravel
              </a>
            </div>

            <p className="text-gray-600 mt-4">
              Feel free to reach out for bookings, queries, or custom travel plans.
              We’re here to make your journey smooth and memorable
            </p>

          </div>

        </div>

      </div>
    </div>
  );
}