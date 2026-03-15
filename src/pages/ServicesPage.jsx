import Services from "../components/Services";
import { SEO } from "../utils/seo.jsx";

export default function ServicesPage() {
  return (
    <>
      <SEO
        pathname="/services"
        title="Salon Services | TaRaash Salon HSR Layout"
        description="Explore premium hair, bridal makeup, facial and skin treatments at TaRaash Salon in HSR Layout, Bengaluru."
      />
      <section className="container-shell py-16">
        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-primary">Service Menu</p>
        <h1 className="mt-4 font-heading text-4xl sm:text-5xl">Premium beauty services crafted to impress online and offline.</h1>
        <p className="section-copy">
          This service page is structured for clear browsing, stronger SEO relevance and better appointment intent from mobile users.
        </p>
      </section>
      <Services />
    </>
  );
}
