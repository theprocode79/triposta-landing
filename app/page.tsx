import Link from "next/link";
import SafeImage from "@/components/SafeImage";
import PackageCard from "@/components/PackageCard";
import { packages, destinationImages, destinationBlurb } from "@/lib/packages";

const destinations = ["Thailand", "Vietnam", "Bali"] as const;

const featured = [
  packages.find((p) => p.slug === "phuket-krabi-island-escape")!,
  packages.find((p) => p.slug === "da-nang-hoi-an-heritage")!,
  packages.find((p) => p.slug === "bali-island-hopper")!,
];

const stats = [
  { value: "9", label: "Curated packages" },
  { value: "3", label: "Signature destinations" },
  { value: "4.9★", label: "Average traveller rating" },
  { value: "24/7", label: "Trip support" },
];

const testimonials = [
  {
    name: "Ananya & Rohit",
    trip: "Bali Honeymoon Escape",
    quote:
      "Every villa, every dinner, every detail was exactly as promised. We didn't plan a single thing once we landed.",
  },
  {
    name: "Team Outbound Co.",
    trip: "Phuket & Krabi Island Escape",
    quote:
      "Six of us, zero group-trip drama. The boat days were the highlight — Maya Bay was unreal.",
  },
  {
    name: "Meera S.",
    trip: "Hanoi & Ha Long Bay Discovery",
    quote:
      "Waking up on the cruise deck surrounded by limestone cliffs is a memory I keep replaying.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <SafeImage
            src={destinationImages.Bali}
            alt="Bali rice terraces"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-deep-950/80 via-deep-950/70 to-deep-950" />
          <div className="absolute inset-0 bg-grid-glow" />
        </div>

        <div className="section-pad relative mx-auto flex max-w-7xl flex-col items-start py-28 md:py-40">
          <span className="chip fade-up">Thailand · Vietnam · Bali</span>
          <h1 className="fade-up mt-6 max-w-3xl font-display text-5xl font-extrabold leading-[1.05] text-white md:text-7xl">
            Southeast Asia,
            <br />
            <span className="text-gold-400">planned to the last detail.</span>
          </h1>
          <p className="fade-up mt-6 max-w-xl text-lg text-white/70">
            Handcrafted itineraries across Thailand, Vietnam and Bali — island
            boats, temple trails, jungle villas and sunset dinners, all booked
            before you land.
          </p>
          <div className="fade-up mt-9 flex flex-wrap gap-4">
            <Link href="/packages" className="btn-primary">
              Explore Packages
            </Link>
            <Link href="/contact" className="btn-outline">
              Talk to a Trip Planner
            </Link>
          </div>

          <div className="fade-up mt-16 grid w-full grid-cols-2 gap-6 border-t border-white/10 pt-8 md:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label}>
                <p className="font-display text-3xl font-bold text-white">{s.value}</p>
                <p className="mt-1 text-xs uppercase tracking-wide text-white/50">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DESTINATIONS */}
      <section className="section-pad mx-auto max-w-7xl py-24">
        <div className="mb-12 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="chip">Where to next</span>
            <h2 className="mt-4 font-display text-4xl font-bold text-white">Three destinations, endlessly different</h2>
          </div>
          <p className="max-w-sm text-sm text-white/60">
            Every route is built by travellers who've actually done the drive,
            the boat ride and the 5am wake-up call — so you don't have to guess.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {destinations.map((d) => (
            <Link
              key={d}
              href={`/packages?destination=${d}`}
              className="card-glass group relative h-96 overflow-hidden"
            >
              <SafeImage
                src={destinationImages[d]}
                alt={d}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-deep-950 via-deep-950/40 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-7">
                <h3 className="font-display text-3xl font-bold text-white">{d}</h3>
                <p className="mt-2 text-sm text-white/70">{destinationBlurb[d]}</p>
                <span className="mt-4 inline-block text-sm font-semibold text-gold-400 opacity-0 transition-opacity group-hover:opacity-100">
                  View packages →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* FEATURED PACKAGES */}
      <section className="section-pad mx-auto max-w-7xl py-24">
        <div className="mb-12 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="chip">Bestsellers</span>
            <h2 className="mt-4 font-display text-4xl font-bold text-white">Featured packages</h2>
          </div>
          <Link href="/packages" className="btn-outline">
            View all 9 packages →
          </Link>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {featured.map((p) => (
            <PackageCard key={p.slug} pkg={p} />
          ))}
        </div>
      </section>

      {/* WHY US */}
      <section className="section-pad mx-auto max-w-7xl py-24">
        <div className="card-glass grid gap-10 p-10 md:grid-cols-2 md:p-16">
          <div>
            <span className="chip">Why Triposta</span>
            <h2 className="mt-4 font-display text-4xl font-bold text-white">
              We plan it like we're going ourselves.
            </h2>
            <p className="mt-4 text-white/65">
              No copy-paste itineraries. Every package is built around real
              travel times, real opening hours, and real local guides — so
              your trip actually flows.
            </p>
            <Link href="/packages" className="btn-primary mt-8 inline-flex w-fit">
              Browse Packages
            </Link>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {[
              { title: "Fixed, transparent pricing", desc: "No hidden add-ons — the price you see includes stays, transfers and tours." },
              { title: "Handpicked stays", desc: "Boutique hotels and villas vetted for location, comfort and value." },
              { title: "Local, English-speaking guides", desc: "Every tour is led by someone who actually lives there." },
              { title: "Flexible tweaks", desc: "Swap a day, add a city, upgrade a villa — every package is a starting point." },
            ].map((f) => (
              <div key={f.title}>
                <h4 className="font-display text-lg font-semibold text-white">{f.title}</h4>
                <p className="mt-2 text-sm text-white/60">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section-pad mx-auto max-w-7xl py-24">
        <div className="mb-12 text-center">
          <span className="chip">Traveller stories</span>
          <h2 className="mt-4 font-display text-4xl font-bold text-white">Loved by 2,000+ travellers</h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <div key={t.name} className="card-glass flex flex-col gap-4 p-8">
              <div className="flex gap-1 text-gold-400">
                {"★★★★★".split("").map((s, i) => <span key={i}>{s}</span>)}
              </div>
              <p className="text-sm leading-relaxed text-white/75">&ldquo;{t.quote}&rdquo;</p>
              <div className="mt-auto pt-4">
                <p className="text-sm font-semibold text-white">{t.name}</p>
                <p className="text-xs text-white/45">{t.trip}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="section-pad mx-auto max-w-7xl pb-28">
        <div className="card-glass relative overflow-hidden p-12 text-center md:p-20">
          <div className="absolute inset-0 bg-gradient-to-br from-coral-500/20 via-transparent to-gold-500/20" />
          <div className="relative">
            <h2 className="font-display text-4xl font-bold text-white md:text-5xl">
              Ready for your Southeast Asia trip?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-white/65">
              Tell us your dates and vibe — we'll tailor one of these packages
              or build something entirely new.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link href="/contact" className="btn-primary">Plan My Trip</Link>
              <Link href="/packages" className="btn-outline">See All Packages</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
