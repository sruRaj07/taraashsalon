import BookingForm from "../components/BookingForm";
import Gallery from "../components/Gallery";
import Hero from "../components/Hero";
import MapSection from "../components/MapSection";
import Services from "../components/Services";
import SpecialOffers from "../components/SpecialOffers";
import Testimonials from "../components/Testimonials";
import { SEO } from "../utils/seo.jsx";

export default function Home() {
  return (
    <>
      <SEO pathname="/" />
      <Hero />
      <Services preview />
      <Gallery preview />
      <SpecialOffers />
      <Testimonials />
      <section className="py-20 sm:py-24">
        <div className="container-shell">
          <BookingForm />
        </div>
      </section>
      <MapSection />
    </>
  );
}
