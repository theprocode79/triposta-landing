import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import SafeImage from "@/components/SafeImage";
import PackageCard from "@/components/PackageCard";
import { packages, getPackage, getPackagesByDestination } from "@/lib/packages";

export function generateStaticParams() {
  return packages.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const pkg = getPackage(params.slug);
  if (!pkg) return {};
  return {
    title: `${pkg.title} | Triposta`,
    description: pkg.tagline,
  };
}

export default function PackageDetailPage({ params }: { params: { slug: string } }) {
  const pkg = getPackage(params.slug);
  if (!pkg) notFound();

  const related = getPackagesByDestination(pkg.destination).filter((p) => p.slug !== pkg.slug);

  return (
    <>
      <section className="relative h-[70vh] min-h-[480px] w-full overflow-hidden">
        <SafeImage src={pkg.image} alt={pkg.title} className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-deep-950 via-deep-950/50 to-deep-950/20" />

        <div className="section-pad absolute inset-x-0 bottom-0 mx-auto max-w-7xl pb-14">
          <Link href={`/packages?destination=${pkg.destination}`} className="chip mb-5 inline-flex">
            ← {pkg.destination} Packages
          </Link>
          <h1 className="max-w-3xl font-display text-4xl font-extrabold text-white md:text-6xl">
            {pkg.title}
          </h1>
          <p className="mt-4 max-w-xl text-white/70">{pkg.tagline}</p>
        </div>
      </section>

      <section className="section-pad mx-auto max-w-7xl py-16">
        <div className="grid gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <div className="card-glass flex flex-wrap gap-8 p-6">
              <div>
                <p className="text-xs uppercase tracking-wide text-white/40">Duration</p>
                <p className="font-display text-xl font-bold text-white">{pkg.nights}N / {pkg.days}D</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wide text-white/40">Best For</p>
                <p className="font-display text-xl font-bold text-white">{pkg.bestFor}</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wide text-white/40">Destination</p>
                <p className="font-display text-xl font-bold text-white">{pkg.destination}</p>
              </div>
            </div>

            <h2 className="mt-14 font-display text-3xl font-bold text-white">Trip Highlights</h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {pkg.highlights.map((h) => (
                <li key={h} className="card-glass flex items-start gap-3 p-4 text-sm text-white/80">
                  <span className="mt-0.5 text-gold-400">✦</span>
                  {h}
                </li>
              ))}
            </ul>

            <h2 className="mt-14 font-display text-3xl font-bold text-white">Day-by-Day Itinerary</h2>
            <div className="mt-6 space-y-6 border-l border-white/10 pl-8">
              {pkg.itinerary.map((d) => (
                <div key={d.day} className="relative">
                  <span className="absolute -left-[41px] flex h-8 w-8 items-center justify-center rounded-full bg-gold-500 text-xs font-bold text-deep-950">
                    {d.day}
                  </span>
                  <h3 className="font-display text-lg font-semibold text-white">
                    Day {d.day}: {d.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">{d.description}</p>
                </div>
              ))}
            </div>

            <div className="mt-14 grid gap-8 sm:grid-cols-2">
              <div>
                <h3 className="font-display text-xl font-bold text-white">Inclusions</h3>
                <ul className="mt-4 space-y-2 text-sm text-white/70">
                  {pkg.inclusions.map((i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="mt-0.5 text-emerald-400">✓</span> {i}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-white">Exclusions</h3>
                <ul className="mt-4 space-y-2 text-sm text-white/70">
                  {pkg.exclusions.map((i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="mt-0.5 text-coral-400">✕</span> {i}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {pkg.gallery.length > 0 && (
              <>
                <h2 className="mt-14 font-display text-3xl font-bold text-white">Gallery</h2>
                <div className="mt-6 grid gap-4 sm:grid-cols-3">
                  {pkg.gallery.map((g, i) => (
                    <div key={i} className="h-40 overflow-hidden rounded-2xl">
                      <SafeImage src={g} alt={`${pkg.title} photo ${i + 1}`} className="h-full w-full object-cover" />
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>

          <div className="lg:col-span-1">
            <div className="card-glass sticky top-28 p-8">
              <p className="text-xs uppercase tracking-wide text-white/40">Starting from</p>
              <p className="mt-1 font-display text-4xl font-bold text-gold-400">
                ₹{pkg.price.toLocaleString("en-IN")}
              </p>
              <p className="mt-1 text-xs text-white/50">{pkg.priceNote}</p>

              <Link
                href={`/contact?package=${encodeURIComponent(pkg.title)}`}
                className="btn-primary mt-6 w-full"
              >
                Enquire About This Trip
              </Link>
              <p className="mt-4 text-center text-xs text-white/40">
                No payment required — our team will call you back within 24 hours.
              </p>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section-pad mx-auto max-w-7xl pb-24">
          <h2 className="font-display text-3xl font-bold text-white">
            More {pkg.destination} Packages
          </h2>
          <div className="mt-8 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => (
              <PackageCard key={r.slug} pkg={r} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
