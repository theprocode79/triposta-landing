export const metadata = { title: "Privacy Policy | Triposta" };

export default function PrivacyPolicy() {
  return (
    <section className="section-pad mx-auto max-w-3xl py-20 text-white/75">
      <h1 className="font-display text-4xl font-bold text-white">Privacy Policy</h1>
      <p className="mt-3 text-sm text-white/40">Last updated: 2026</p>

      <div className="mt-10 space-y-8 leading-relaxed">
        <p>
          Triposta ("we", "us") builds travel packages to Thailand, Vietnam and
          Bali. This policy explains what information we collect when you use
          our website and enquire about a trip, and how we use it.
        </p>

        <div>
          <h2 className="font-display text-xl font-semibold text-white">Information we collect</h2>
          <p className="mt-2">
            When you submit an enquiry, we collect your name, email, phone
            number, travel dates and any trip details you share. We do not
            collect payment information through this website.
          </p>
        </div>

        <div>
          <h2 className="font-display text-xl font-semibold text-white">How we use it</h2>
          <p className="mt-2">
            We use your details solely to respond to your trip enquiry, share
            itinerary options and pricing, and follow up about your booking.
            We never sell your information to third parties.
          </p>
        </div>

        <div>
          <h2 className="font-display text-xl font-semibold text-white">Data retention</h2>
          <p className="mt-2">
            We retain enquiry details for as long as needed to assist with
            your trip, and you may request deletion at any time via our{" "}
            <a href="/delete-user-data" className="text-gold-400 underline">
              data deletion page
            </a>.
          </p>
        </div>

        <div>
          <h2 className="font-display text-xl font-semibold text-white">Contact</h2>
          <p className="mt-2">
            Questions about this policy can be sent to hello@triposta.com.
          </p>
        </div>
      </div>
    </section>
  );
}
