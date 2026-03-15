import Gallery from "../components/Gallery";
import { SEO } from "../utils/seo.jsx";

export default function GalleryPage() {
  return (
    <>
      <SEO
        pathname="/gallery"
        title="Salon Gallery | TaRaash Salon Bangalore"
        description="See hair transformations, bridal looks, salon interiors and customer results from TaRaash Salon in HSR Layout."
      />
      <section className="container-shell py-16">
        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-primary">Visual Story</p>
        <h1 className="mt-4 font-heading text-4xl sm:text-5xl">A gallery that sells the salon experience before the appointment.</h1>
        <p className="section-copy">
          High-impact visuals build trust, showcase results and make the brand feel premium the moment a visitor lands.
        </p>
      </section>
      <Gallery />
    </>
  );
}
