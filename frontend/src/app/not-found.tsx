import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-3xl px-5 py-24">
      <h1 className="text-4xl font-extrabold tracking-tight md:text-5xl">That trail has grown over.</h1>
      <p className="mt-4 text-charcoal/70">The page is not part of this safari site. Head back to the plains or the package list.</p>
      <div className="mt-8 flex gap-3">
        <Link href="/" className="inline-flex min-h-12 items-center rounded-full bg-forest px-6 font-bold text-white">Home</Link>
        <Link href="/safaris" className="inline-flex min-h-12 items-center rounded-full border border-forest px-6 font-bold text-forest">Safaris</Link>
      </div>
    </section>
  );
}
