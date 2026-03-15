import { motion } from "framer-motion";
import { CalendarCheck2, MapPin, PhoneCall, Star } from "lucide-react";
import { Link } from "react-router-dom";
import salonConfig from "../data/salonConfig.json";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-hero-mesh pb-16 pt-10 sm:pb-24 sm:pt-16">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(233,30,99,0.12),transparent_24%),radial-gradient(circle_at_80%_10%,rgba(17,17,17,0.08),transparent_18%)]" />
      <div className="container-shell relative grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/15 bg-white/75 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-primary shadow-sm backdrop-blur"
          >
            <Star size={14} className="fill-primary text-primary" />
            Luxury Beauty Destination
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="max-w-2xl font-heading text-4xl font-semibold leading-tight text-secondary sm:text-5xl lg:text-6xl"
          >
            Premium Hair & Beauty Experience in HSR Layout
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-5 max-w-xl text-base leading-8 text-secondary/70 sm:text-lg"
          >
            Hair • Makeup • Skin • Bridal. Discover elevated salon rituals, trend-driven styling and a calm luxury atmosphere in the heart of Bengaluru.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-8 flex flex-col gap-3 sm:flex-row"
          >
            <Link
              to="/booking"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-4 text-sm font-semibold text-white shadow-glow transition hover:bg-secondary"
            >
              <CalendarCheck2 size={18} />
              Book Appointment
            </Link>
            <a
              href={`tel:${salonConfig.phone.replace(/\s+/g, "")}`}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-secondary/10 bg-white px-7 py-4 text-sm font-semibold text-secondary transition hover:border-primary hover:text-primary"
            >
              <PhoneCall size={18} />
              Call Now
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-10 flex flex-col gap-4 text-sm text-secondary/70 sm:flex-row sm:items-center sm:gap-8"
          >
            <div className="flex items-center gap-2">
              <MapPin size={16} className="text-primary" />
              {salonConfig.location}
            </div>
            <div className="flex items-center gap-2">
              <Star size={16} className="fill-primary text-primary" />
              {salonConfig.socialProof.rating} rated by {salonConfig.socialProof.reviews} clients
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="relative"
        >
          <div className="absolute -left-4 top-10 h-28 w-28 rounded-full bg-primary/20 blur-3xl" />
          <div className="absolute -right-6 bottom-6 h-40 w-40 rounded-full bg-accent blur-3xl" />

          <div className="glass-card relative rounded-[2rem] p-3 shadow-luxe">
            <img
              src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1200&q=80"
              alt="Luxury salon styling experience"
              className="h-[500px] w-full rounded-[1.5rem] object-cover"
              loading="eager"
            />
            <div className="absolute inset-x-8 bottom-8 rounded-[1.5rem] bg-secondary/85 p-5 text-white backdrop-blur-md">
              <p className="text-xs uppercase tracking-[0.35em] text-white/65">Signature Experience</p>
              <p className="mt-3 font-heading text-2xl">Style consultations with polished luxury execution.</p>
            </div>
          </div>

          <div className="absolute -bottom-8 left-4 right-4 grid gap-4 rounded-[1.75rem] bg-white p-5 shadow-luxe sm:grid-cols-3 sm:right-auto sm:w-[28rem]">
            {salonConfig.heroStats.map((item) => (
              <div key={item.label}>
                <p className="font-heading text-2xl text-secondary">{item.value}</p>
                <p className="mt-1 text-xs uppercase tracking-[0.28em] text-secondary/50">{item.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
