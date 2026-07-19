export const metadata = { title: "Terms of Service | Triposta" };

export default function TermsOfService() {
  return (
    <section className="section-pad mx-auto max-w-3xl py-20 text-white/75">
      <h1 className="font-display text-4xl font-bold text-white">Terms of Service</h1>
      <p className="mt-3 text-sm text-white/40">Last updated: 2026</p>

      <div className="mt-10 space-y-8 leading-relaxed">
        <div>
          <h2 className="font-display text-xl font-semibold text-white">Package pricing</h2>
          <p className="mt-2">
            All prices shown are per person on a twin-sharing basis (unless
            stated otherwise), starting prices in Indian Rupees, and exclude
            international flights, visa fees, travel insurance and personal
            expenses unless explicitly listed as an inclusion.
          </p>
        </div>

        <div>
          <h2 className="font-display text-xl font-semibold text-white">Enquiries & bookings</h2>
          <p className="mt-2">
            Submitting an enquiry through this website does not constitute a
            confirmed booking. A trip is confirmed only after our team
            provides a final itinerary, price and payment confirmation
            directly with you.
          </p>
        </div>

        <div>
          <h2 className="font-display text-xl font-semibold text-white">Changes to itineraries</h2>
          <p className="mt-2">
            Itineraries may be adjusted due to weather, local holidays, or
            operational reasons at the destination. We'll always notify you
            of material changes before your trip.
          </p>
        </div>

        <div>
          <h2 className="font-display text-xl font-semibold text-white">Cancellations & refunds</h2>
          <p className="mt-2">
            Cancellation policies vary by package and are shared at the time
            of booking confirmation, in line with our hotel and tour
            partners' terms.
          </p>
        </div>
      </div>
    </section>
  );
}
