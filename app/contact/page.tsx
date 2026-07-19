import { Suspense } from "react";
import ContactForm from "./ContactForm";

export const metadata = {
  title: "Contact Us | Triposta",
  description: "Get in touch to plan your Thailand, Vietnam or Bali trip.",
};

export default function ContactPage() {
  return (
    <section className="section-pad mx-auto max-w-3xl py-20">
      <span className="chip">Let's plan your trip</span>
      <h1 className="mt-4 font-display text-5xl font-extrabold text-white">Talk to a Trip Planner</h1>
      <p className="mt-4 text-white/65">
        Share a few details and we'll tailor a Thailand, Vietnam or Bali
        itinerary around your dates, budget and travel style.
      </p>

      <div className="mt-10">
        <Suspense fallback={<div className="card-glass p-8 text-white/50">Loading form…</div>}>
          <ContactForm />
        </Suspense>
      </div>
    </section>
  );
}
