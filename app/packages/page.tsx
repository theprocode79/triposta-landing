import Link from "next/link";
import type { Metadata } from "next";
import PackageCard from "@/components/PackageCard";
import { packages } from "@/lib/packages";

export const metadata: Metadata = {
  title: "Travel Packages | Thailand, Vietnam & Bali — Triposta",
  description:
    "Browse curated travel packages across Thailand, Vietnam and Bali — island hopping, heritage trails, honeymoon escapes and more.",
};

const tabs = ["All", "Thailand", "Vietnam", "Bali"] as const;

export default function PackagesPage({
  searchParams,
}: {
  searchParams: { destination?: string };
}) {
  const active = searchParams?.destination ?? "All";
  const filtered =
    active === "All" ? packages : packages.filter((p) => p.destination === active);

  return (
    <section className="section-pad mx-auto max-w-7xl py-20">
      <div className="mb-4">
        <span className="chip">9 handcrafted itineraries</span>
      </div>
      <h1 className="font-display text-5xl font-extrabold text-white">All Travel Packages</h1>
      <p className="mt-4 max-w-2xl text-white/60">
        Every package below includes stays, transfers, guided tours and daily
        breakfast — pick a destination and find your trip.
      </p>

      <div className="mt-10 flex flex-wrap gap-3">
        {tabs.map((t) => (
          <Link
            key={t}
            href={t === "All" ? "/packages" : `/packages?destination=${t}`}
            className={
              active === t
                ? "rounded-full bg-gold-500 px-5 py-2 text-sm font-semibold text-deep-950"
                : "rounded-full border border-white/15 px-5 py-2 text-sm font-semibold text-white/70 hover:bg-white/5"
            }
          >
            {t}
          </Link>
        ))}
      </div>

      <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((p) => (
          <PackageCard key={p.slug} pkg={p} />
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="mt-12 text-white/60">No packages found for this destination yet.</p>
      )}
    </section>
  );
}
