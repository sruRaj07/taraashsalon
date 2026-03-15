import MapSection from "../components/MapSection";
import { SEO } from "../utils/seo.jsx";

export default function ContactPage() {
  return (
    <>
      <SEO
        pathname="/contact"
        title="Contact TaRaash Salon | HSR Layout Bengaluru"
        description="Contact TaRaash Salon in HSR Layout Sector 3, Bengaluru for appointments, consultations and premium beauty services."
      />
      <section className="container-shell py-16">
        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-primary">Contact</p>
        <h1 className="mt-4 font-heading text-4xl sm:text-5xl">Visit, call or message TaRaash Salon with confidence.</h1>
        <p className="section-copy">
          This contact experience combines address clarity, mobile calling and map visibility to support local search conversion.
        </p>
      </section>
      <MapSection />
    </>
  );
}
