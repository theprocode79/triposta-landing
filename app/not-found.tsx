import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section-pad mx-auto flex max-w-3xl flex-col items-center py-32 text-center">
      <p className="text-6xl">🧭</p>
      <h1 className="mt-6 font-display text-4xl font-bold text-white">Page not found</h1>
      <p className="mt-3 text-white/60">Looks like this trip isn't on the map yet.</p>
      <Link href="/" className="btn-primary mt-8">Back to Home</Link>
    </section>
  );
}
