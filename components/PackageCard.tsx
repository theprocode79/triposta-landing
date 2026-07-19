import Link from "next/link";
import SafeImage from "@/components/SafeImage";
import type { Package } from "@/lib/packages";

export default function PackageCard({ pkg }: { pkg: Package }) {
  return (
    <Link
      href={`/packages/${pkg.slug}`}
      className="card-glass group flex flex-col overflow-hidden transition-transform hover:-translate-y-1.5"
    >
      <div className="relative h-56 w-full overflow-hidden">
        <SafeImage
          src={pkg.image}
          alt={pkg.title}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-deep-950/90 via-deep-950/10 to-transparent" />
        <span className="chip absolute left-4 top-4 !bg-deep-950/70">{pkg.destination}</span>
        <span className="absolute bottom-4 right-4 rounded-full bg-gold-500 px-3 py-1 text-xs font-bold text-deep-950">
          {pkg.nights}N / {pkg.days}D
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-6">
        <h3 className="font-display text-xl font-bold text-white">{pkg.title}</h3>
        <p className="text-sm text-white/60">{pkg.tagline}</p>

        <div className="mt-auto flex items-end justify-between pt-4">
          <div>
            <p className="text-[11px] uppercase tracking-wide text-white/40">Starting from</p>
            <p className="font-display text-2xl font-bold text-gold-400">
              ₹{pkg.price.toLocaleString("en-IN")}
            </p>
          </div>
          <span className="btn-outline !px-4 !py-2 text-xs">View Trip →</span>
        </div>
      </div>
    </Link>
  );
}
