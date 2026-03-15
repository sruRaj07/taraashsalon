import { AnimatePresence, motion } from "framer-motion";
import { PhoneCall, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import salonConfig from "../data/salonConfig.json";

export default function CTASection() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
    const timer = window.setTimeout(() => setOpen(true), 3500);
    return () => window.clearTimeout(timer);
  }, [location.pathname]);

  return (
    <>
      <section className="bg-gradient-to-r from-accent via-blush to-white py-16">
        <div className="container-shell flex flex-col gap-8 rounded-[2rem] bg-white px-6 py-10 shadow-luxe lg:flex-row lg:items-center lg:justify-between lg:px-10">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-primary">Book Your Visit</p>
            <h2 className="mt-4 font-heading text-3xl sm:text-4xl">
              Upgrade everyday beauty routines with a salon experience that feels truly premium.
            </h2>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              to="/booking"
              className="rounded-full bg-primary px-6 py-4 text-center text-sm font-semibold text-white shadow-glow transition hover:bg-secondary"
            >
              Book Appointment
            </Link>
            <a
              href={`tel:${salonConfig.phone.replace(/\s+/g, "")}`}
              className="rounded-full border border-secondary/10 px-6 py-4 text-center text-sm font-semibold text-secondary transition hover:border-primary hover:text-primary"
            >
              Call {salonConfig.phone}
            </a>
          </div>
        </div>
      </section>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-28 left-4 z-40 max-w-sm rounded-[1.75rem] bg-secondary p-5 text-white shadow-luxe sm:left-6"
          >
            <button
              onClick={() => setOpen(false)}
              className="absolute right-3 top-3 rounded-full bg-white/10 p-2 text-white/80 transition hover:bg-white/20"
              aria-label="Close offer popup"
            >
              <X size={16} />
            </button>
            <p className="text-xs uppercase tracking-[0.35em] text-accent">Exclusive Offer</p>
            <h3 className="mt-3 font-heading text-2xl">Claim your first-visit salon upgrade.</h3>
            <p className="mt-3 text-sm leading-7 text-white/75">
              WhatsApp or book online to unlock the featured hair spa offer and consultation.
            </p>
            <div className="mt-5 flex gap-3">
              <Link to="/booking" className="rounded-full bg-primary px-4 py-3 text-sm font-semibold text-white">
                Book Now
              </Link>
              <a
                href={`tel:${salonConfig.phone.replace(/\s+/g, "")}`}
                className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-3 text-sm font-semibold text-white"
              >
                <PhoneCall size={16} />
                Call
              </a>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <a
        href={`tel:${salonConfig.phone.replace(/\s+/g, "")}`}
        className="fixed inset-x-4 bottom-4 z-40 rounded-full bg-secondary px-6 py-4 text-center text-sm font-semibold text-white shadow-luxe sm:hidden"
      >
        Call Now
      </a>
    </>
  );
}
