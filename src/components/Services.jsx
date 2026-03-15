import { Link } from "react-router-dom";
import services from "../data/services.json";
import ServiceCard from "./ServiceCard";

export default function Services({ preview = false }) {
  const visibleServices = preview ? services.slice(0, 6) : services;

  return (
    <section id="services" className="py-20 sm:py-24">
      <div className="container-shell">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-primary">Services</p>
            <h2 className="section-title">Signature salon rituals designed for modern beauty goals.</h2>
            <p className="section-copy">
              From effortless haircuts to bridal transformations, each service is tailored with expert consultation, premium products and meticulous finishing.
            </p>
          </div>
          {preview ? (
            <Link
              to="/services"
              className="inline-flex rounded-full border border-secondary/10 px-5 py-3 text-sm font-semibold text-secondary transition hover:border-primary hover:text-primary"
            >
              Explore All Services
            </Link>
          ) : null}
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {visibleServices.map((service, index) => (
            <ServiceCard key={service.name} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
