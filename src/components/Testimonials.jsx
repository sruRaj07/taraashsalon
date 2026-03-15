import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import testimonials from "../data/testimonials.json";

export default function Testimonials() {
  return (
    <section className="bg-secondary py-20 text-white sm:py-24">
      <div className="container-shell">
        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-accent">Testimonials</p>
        <h2 className="mt-4 font-heading text-3xl font-semibold sm:text-4xl">
          Clients remember the polish, comfort and confidence they leave with.
        </h2>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {testimonials.map((item, index) => (
            <motion.article
              key={item.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="rounded-[1.8rem] border border-white/10 bg-white/5 p-7 backdrop-blur-sm"
            >
              <Quote className="text-accent" />
              <div className="mt-5 flex gap-1">
                {Array.from({ length: item.rating }).map((_, starIndex) => (
                  <Star key={`${item.name}-${starIndex}`} size={16} className="fill-accent text-accent" />
                ))}
              </div>
              <p className="mt-5 text-sm leading-7 text-white/80">{item.quote}</p>
              <div className="mt-6">
                <p className="font-semibold">{item.name}</p>
                <p className="text-sm text-white/55">{item.service}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
