import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-deep-950">
      <div className="section-pad mx-auto grid max-w-7xl gap-10 py-16 md:grid-cols-4">
        <div>
          <h3 className="font-display text-2xl font-bold text-white">Triposta</h3>
          <p className="mt-3 text-sm leading-relaxed text-white/60">
            Handcrafted travel packages to Thailand, Vietnam and Bali — designed
            for travellers who want it all planned, beautifully.
          </p>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-semibold uppercase tracking-wide text-gold-400">Destinations</h4>
          <ul className="space-y-2 text-sm text-white/65">
            <li><Link href="/packages?destination=Thailand" className="hover:text-white">Thailand</Link></li>
            <li><Link href="/packages?destination=Vietnam" className="hover:text-white">Vietnam</Link></li>
            <li><Link href="/packages?destination=Bali" className="hover:text-white">Bali</Link></li>
            <li><Link href="/packages" className="hover:text-white">All Packages</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-semibold uppercase tracking-wide text-gold-400">Company</h4>
          <ul className="space-y-2 text-sm text-white/65">
            <li><Link href="/contact" className="hover:text-white">Contact Us</Link></li>
            <li><Link href="/privacy-policy" className="hover:text-white">Privacy Policy</Link></li>
            <li><Link href="/terms-of-service" className="hover:text-white">Terms of Service</Link></li>
            <li><Link href="/delete-user-data" className="hover:text-white">Data Deletion</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-semibold uppercase tracking-wide text-gold-400">Get in Touch</h4>
          <ul className="space-y-2 text-sm text-white/65">
            <li>hello@triposta.com</li>
            <li>+91 98765 43210</li>
            <li>Bengaluru, India</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-6 text-center text-xs text-white/40">
        © {new Date().getFullYear()} Triposta. All rights reserved. Curated getaways across Southeast Asia.
      </div>
    </footer>
  );
}
