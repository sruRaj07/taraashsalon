import { Clock3, MapPin, Phone } from "lucide-react";
import salonConfig from "../data/salonConfig.json";

export default function MapSection() {
  return (
    <section className="py-20 sm:py-24">
      <div className="container-shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-[2rem] bg-white p-8 shadow-luxe">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-primary">Visit Us</p>
          <h2 className="mt-4 font-heading text-3xl text-secondary sm:text-4xl">Easy to find. Hard to forget.</h2>

          <div className="mt-8 space-y-6">
            <div className="flex gap-4">
              <div className="mt-1 rounded-2xl bg-accent p-3 text-primary">
                <MapPin size={20} />
              </div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-secondary/45">Address</p>
                <p className="mt-2 text-sm leading-7 text-secondary/75">{salonConfig.location}</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="mt-1 rounded-2xl bg-accent p-3 text-primary">
                <Phone size={20} />
              </div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-secondary/45">Phone</p>
                <a href={`tel:${salonConfig.phone.replace(/\s+/g, "")}`} className="mt-2 block text-sm leading-7 text-secondary/75">
                  {salonConfig.phone}
                </a>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="mt-1 rounded-2xl bg-accent p-3 text-primary">
                <Clock3 size={20} />
              </div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-secondary/45">Opening Hours</p>
                <p className="mt-2 text-sm leading-7 text-secondary/75">{salonConfig.hours}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="overflow-hidden rounded-[2rem] border border-secondary/8 shadow-luxe">
          <iframe
            title="TaRaash Salon location map"
            src={`https://www.google.com/maps?q=${encodeURIComponent(salonConfig.mapQuery)}&z=15&output=embed`}
            className="h-[420px] w-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}
