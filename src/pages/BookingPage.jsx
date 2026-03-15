import BookingForm from "../components/BookingForm";
import { SEO } from "../utils/seo.jsx";

export default function BookingPage() {
  return (
    <>
      <SEO
        pathname="/booking"
        title="Book Appointment | TaRaash Salon"
        description="Book your haircut, hair spa, bridal makeup or skin treatment appointment at TaRaash Salon in HSR Layout."
      />
      <section className="container-shell py-16">
        <div className="mx-auto max-w-4xl">
          <p className="text-center text-sm font-semibold uppercase tracking-[0.35em] text-primary">Booking</p>
          <h1 className="mt-4 text-center font-heading text-4xl sm:text-5xl">Fast, polished and mobile-friendly appointment booking.</h1>
          <p className="mx-auto mt-5 max-w-2xl text-center text-sm leading-7 text-secondary/70">
            Built to reduce friction and encourage direct inquiries from visitors discovering the salon through Google, social media or WhatsApp.
          </p>
          <div className="mt-12">
            <BookingForm compact />
          </div>
        </div>
      </section>
    </>
  );
}
