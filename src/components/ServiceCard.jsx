import {
  Crown,
  Droplets,
  Flower2,
  Gem,
  HeartHandshake,
  Palette,
  Scissors,
  Sparkles,
  Stars,
  Wind,
} from "lucide-react";
import { motion } from "framer-motion";

const iconMap = {
  Crown,
  Droplets,
  Flower2,
  Gem,
  HeartHandshake,
  Palette,
  Scissors,
  Sparkles,
  Stars,
  Wind,
};

export default function ServiceCard({ service, index = 0 }) {
  const Icon = iconMap[service.icon] || Sparkles;

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
      whileHover={{ y: -8 }}
      className="group rounded-[1.75rem] border border-secondary/8 bg-white p-6 shadow-[0_12px_40px_rgba(17,17,17,0.06)] transition hover:border-primary/20 hover:shadow-luxe"
    >
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent text-primary transition group-hover:bg-primary group-hover:text-white">
        <Icon size={24} />
      </div>
      <h3 className="mt-6 font-heading text-2xl text-secondary">{service.name}</h3>
      <p className="mt-3 text-sm leading-7 text-secondary/68">{service.description}</p>
      <div className="mt-6 flex items-center justify-between">
        <span className="text-sm font-semibold text-primary">{service.price}</span>
        <span className="rounded-full bg-secondary/5 px-3 py-1 text-xs uppercase tracking-[0.28em] text-secondary/60">
          Luxury Care
        </span>
      </div>
    </motion.article>
  );
}
