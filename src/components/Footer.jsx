import { Instagram, MapPin, Phone, Scissors } from "lucide-react";
import { Link } from "react-router-dom";
import salonConfig from "../data/salonConfig.json";

export default function Footer() {
  return (
    <footer className="bg-secondary py-16 text-white">
      <div className="container-shell grid gap-10 lg:grid-cols-[1.1fr_0.8fr_0.8fr]">
        <div>
          <div className="flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-full bg-primary text-white">
              <Scissors size={20} />
            </div>
            <div>
              <p className="font-heading text-2xl">{salonConfig.businessName}</p>
              <p className="text-xs uppercase tracking-[0.3em] text-white/45">Premium Beauty Salon</p>
            </div>
          </div>
          <p className="mt-5 max-w-md text-sm leading-7 text-white/70">
            A polished demo website crafted to help TaRaash Salon stand out online, convert more local searches and drive appointment bookings.
          </p>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-accent">Quick Links</p>
          <div className="mt-5 flex flex-col gap-3 text-sm text-white/70">
            <Link to="/">Home</Link>
            <Link to="/services">Services</Link>
            <Link to="/gallery">Gallery</Link>
            <Link to="/booking">Book Appointment</Link>
            <Link to="/contact">Contact</Link>
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-accent">Contact</p>
          <div className="mt-5 space-y-4 text-sm text-white/70">
            <div className="flex gap-3">
              <MapPin size={18} className="mt-1 text-accent" />
              <span>{salonConfig.location}</span>
            </div>
            <a href={`tel:${salonConfig.phone.replace(/\s+/g, "")}`} className="flex gap-3">
              <Phone size={18} className="mt-1 text-accent" />
              <span>{salonConfig.phone}</span>
            </a>
            <a href="https://www.instagram.com" target="_blank" rel="noreferrer" className="flex gap-3">
              <Instagram size={18} className="mt-1 text-accent" />
              <span>Instagram Ready Brand Presence</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
