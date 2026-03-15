import { Gift, Sparkles } from "lucide-react";
import salonConfig from "../data/salonConfig.json";

export default function SpecialOffers() {
  return (
    <section className="py-10">
      <div className="container-shell">
        <div className="relative overflow-hidden rounded-[2rem] bg-secondary px-6 py-8 text-white shadow-luxe sm:px-10 sm:py-10">
          <div className="absolute -right-10 top-0 h-40 w-40 rounded-full bg-primary/20 blur-3xl" />
          <div className="absolute -left-10 bottom-0 h-40 w-40 rounded-full bg-accent/20 blur-3xl" />
          <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.3em] text-accent">
                <Gift size={14} />
                {salonConfig.offers.label}
              </div>
              <h3 className="mt-4 font-heading text-3xl sm:text-4xl">{salonConfig.offers.title}</h3>
              <p className="mt-3 max-w-xl text-sm leading-7 text-white/75">{salonConfig.offers.subtitle}</p>
            </div>
            <div className="rounded-[1.6rem] border border-white/10 bg-white/10 p-6 backdrop-blur-md">
              <div className="flex items-center gap-3 text-accent">
                <Sparkles size={20} />
                <span className="text-sm font-semibold uppercase tracking-[0.3em]">Limited Promotion</span>
              </div>
              <p className="mt-3 text-sm leading-7 text-white/80">
                Designed to convert first-time visitors with a strong introductory offer and consultation-led upsell.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
