import { useMemo, useState } from "react";
import services from "../data/services.json";

const initialState = {
  name: "",
  phone: "",
  service: "",
  date: "",
  time: "",
  message: "",
};

export default function BookingForm({ compact = false }) {
  const [formData, setFormData] = useState(initialState);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const minDate = useMemo(() => new Date().toISOString().split("T")[0], []);

  const validate = () => {
    const nextErrors = {};

    if (!formData.name.trim()) nextErrors.name = "Please enter your name.";
    if (!/^[0-9+\s-]{10,15}$/.test(formData.phone.trim())) nextErrors.phone = "Enter a valid phone number.";
    if (!formData.service) nextErrors.service = "Please choose a service.";
    if (!formData.date) nextErrors.date = "Please pick a date.";
    if (!formData.time) nextErrors.time = "Please choose a time.";

    return nextErrors;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "" }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = validate();

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setSubmitted(false);
      return;
    }

    setSubmitted(true);
    setErrors({});
    setFormData(initialState);
  };

  return (
    <div className={`rounded-[2rem] bg-white p-6 shadow-luxe sm:p-8 ${compact ? "" : "border border-secondary/8"}`}>
      <div className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-primary">Book Appointment</p>
        <h3 className="mt-3 font-heading text-3xl text-secondary">Reserve your salon experience.</h3>
        <p className="mt-3 text-sm leading-7 text-secondary/70">
          Share your preferred service and time. This demo form shows a polished conversion experience for salon bookings.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm font-medium text-secondary">Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="w-full rounded-2xl border border-secondary/10 bg-blush px-4 py-3 outline-none transition focus:border-primary"
            placeholder="Your name"
          />
          {errors.name ? <p className="mt-2 text-xs text-primary">{errors.name}</p> : null}
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-secondary">Phone</label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className="w-full rounded-2xl border border-secondary/10 bg-blush px-4 py-3 outline-none transition focus:border-primary"
            placeholder="+91 98XXXXXXXX"
          />
          {errors.phone ? <p className="mt-2 text-xs text-primary">{errors.phone}</p> : null}
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-secondary">Service</label>
          <select
            name="service"
            value={formData.service}
            onChange={handleChange}
            className="w-full rounded-2xl border border-secondary/10 bg-blush px-4 py-3 outline-none transition focus:border-primary"
          >
            <option value="">Select service</option>
            {services.map((service) => (
              <option key={service.name} value={service.name}>
                {service.name}
              </option>
            ))}
          </select>
          {errors.service ? <p className="mt-2 text-xs text-primary">{errors.service}</p> : null}
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-secondary">Date</label>
          <input
            type="date"
            min={minDate}
            name="date"
            value={formData.date}
            onChange={handleChange}
            className="w-full rounded-2xl border border-secondary/10 bg-blush px-4 py-3 outline-none transition focus:border-primary"
          />
          {errors.date ? <p className="mt-2 text-xs text-primary">{errors.date}</p> : null}
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-secondary">Time</label>
          <input
            type="time"
            name="time"
            value={formData.time}
            onChange={handleChange}
            className="w-full rounded-2xl border border-secondary/10 bg-blush px-4 py-3 outline-none transition focus:border-primary"
          />
          {errors.time ? <p className="mt-2 text-xs text-primary">{errors.time}</p> : null}
        </div>

        <div className="sm:col-span-2">
          <label className="mb-2 block text-sm font-medium text-secondary">Message</label>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            rows="5"
            className="w-full rounded-2xl border border-secondary/10 bg-blush px-4 py-3 outline-none transition focus:border-primary"
            placeholder="Tell us about your beauty goals or occasion."
          />
        </div>

        <div className="sm:col-span-2 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="submit"
            className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white shadow-glow transition hover:bg-secondary"
          >
            Submit Booking Request
          </button>
          {submitted ? (
            <p className="rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
              Booking request received. We’ll contact you shortly.
            </p>
          ) : null}
        </div>
      </form>
    </div>
  );
}
