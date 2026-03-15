import { MessageCircleMore } from "lucide-react";
import salonConfig from "../data/salonConfig.json";

export default function WhatsAppButton() {
  const message = encodeURIComponent(
    "Hello, I would like to book an appointment at TaRaash Salon."
  );

  return (
    <a
      href={`https://wa.me/${salonConfig.whatsapp}?text=${message}`}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-40 right-4 z-40 inline-flex items-center gap-3 rounded-full bg-[#25D366] px-4 py-3 text-sm font-semibold text-white shadow-luxe transition hover:scale-105 sm:bottom-6 sm:right-6"
      aria-label="Book on WhatsApp"
    >
      <MessageCircleMore size={20} />
      <span className="hidden sm:inline">WhatsApp Booking</span>
    </a>
  );
}
