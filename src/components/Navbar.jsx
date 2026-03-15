import { Menu, Phone, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import salonConfig from "../data/salonConfig.json";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services" },
  { label: "Gallery", to: "/gallery" },
  { label: "Booking", to: "/booking" },
  { label: "Contact", to: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const close = () => setOpen(false);
    window.addEventListener("resize", close);
    return () => window.removeEventListener("resize", close);
  }, []);

  return (
    <header className="sticky top-0 z-50">
      <div
        className={`transition-all duration-300 ${
          scrolled ? "border-b border-secondary/10 bg-white/90 shadow-sm backdrop-blur-xl" : "bg-transparent"
        }`}
      >
        <div className="container-shell flex items-center justify-between py-4">
          <Link to="/" className="flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-full bg-secondary text-sm font-semibold text-white shadow-glow">
              TS
            </div>
            <div>
              <p className="font-heading text-xl font-semibold">{salonConfig.businessName}</p>
              <p className="text-xs uppercase tracking-[0.3em] text-secondary/45">Luxury Beauty Salon</p>
            </div>
          </Link>

          <nav className="hidden items-center gap-7 lg:flex">
            {navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `text-sm font-medium transition ${isActive ? "text-primary" : "text-secondary/70 hover:text-secondary"}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <a
              href={`tel:${salonConfig.phone.replace(/\s+/g, "")}`}
              className="inline-flex items-center gap-2 rounded-full border border-secondary/10 px-4 py-2 text-sm font-medium text-secondary transition hover:border-primary hover:text-primary"
            >
              <Phone size={16} />
              Call Now
            </a>
            <Link
              to="/booking"
              className="rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow-glow transition hover:bg-secondary"
            >
              Book Appointment
            </Link>
          </div>

          <button
            onClick={() => setOpen((value) => !value)}
            className="grid h-11 w-11 place-items-center rounded-full border border-secondary/10 bg-white text-secondary lg:hidden"
            aria-label="Toggle menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <AnimatePresence>
          {open ? (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="border-t border-secondary/10 bg-white lg:hidden"
            >
              <div className="container-shell flex flex-col gap-5 py-5">
                {navLinks.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      `text-base font-medium ${isActive ? "text-primary" : "text-secondary/75"}`
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
                <div className="flex flex-col gap-3 pt-2">
                  <a
                    href={`tel:${salonConfig.phone.replace(/\s+/g, "")}`}
                    className="rounded-full border border-secondary/10 px-4 py-3 text-center text-sm font-medium"
                  >
                    Call Now
                  </a>
                  <Link
                    to="/booking"
                    onClick={() => setOpen(false)}
                    className="rounded-full bg-primary px-4 py-3 text-center text-sm font-semibold text-white"
                  >
                    Book Appointment
                  </Link>
                </div>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </header>
  );
}
