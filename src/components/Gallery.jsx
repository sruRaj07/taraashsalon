import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const galleryItems = [
  {
    title: "Hair Transformations",
    image: "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Bridal Makeup",
    image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Salon Interior",
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Customer Results",
    image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=900&q=80",
  },
];

export default function Gallery({ preview = false }) {
  const items = preview ? galleryItems.slice(0, 4) : galleryItems;

  return (
    <section id="gallery" className="py-20 sm:py-24">
      <div className="container-shell">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-primary">Gallery</p>
            <h2 className="section-title">A refined look into transformations, ambience and real client results.</h2>
            <p className="section-copy">
              Curated visual storytelling that helps visitors imagine their own luxury experience before they book.
            </p>
          </div>
          {preview ? (
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 rounded-full border border-secondary/10 px-5 py-3 text-sm font-semibold text-secondary transition hover:border-primary hover:text-primary"
            >
              View Full Gallery
              <ArrowRight size={16} />
            </Link>
          ) : null}
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {items.map((item, index) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              className="group relative overflow-hidden rounded-[2rem] shadow-luxe"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-secondary/85 via-secondary/20 to-transparent opacity-90" />
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="h-[320px] w-full object-cover transition duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                <p className="text-xs uppercase tracking-[0.3em] text-white/65">Featured</p>
                <h3 className="mt-2 font-heading text-3xl text-white">{item.title}</h3>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
