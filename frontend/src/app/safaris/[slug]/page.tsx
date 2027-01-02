import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { TrackView } from "@/components/analytics/TrackView";
import { BookingEnquiryPanel } from "@/components/booking/BookingEnquiryPanel";
import { DestinationGallery } from "@/components/destinations/DestinationGallery";
import { MobileStickyCTA } from "@/components/layout/MobileStickyCTA";
import { RouteMap } from "@/components/maps/RouteMap";
import { ItineraryTimeline } from "@/components/safari/ItineraryTimeline";
import { SafariPackageCard } from "@/components/safari/SafariPackageCard";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { CatalogHero, catalogFontClass } from "@/components/shared/CatalogHero";
import { Container } from "@/components/shared/Container";
import { FAQAccordion } from "@/components/shared/FAQAccordion";
import { JsonLd } from "@/components/shared/JsonLd";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { loadPackage, loadRelatedPackages } from "@/lib/safari/catalog";
import { SITE } from "@/lib/constants";
import { coverImage } from "@/lib/utils";

type Params = { slug: string };

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const safariPackage = await loadPackage(slug);
  if (!safariPackage) return { title: "Safari" };
  const url = `${SITE.domain}/safaris/${slug}`;
  return {
    title: safariPackage.title,
    description: safariPackage.description,
    alternates: { canonical: url },
    openGraph: {
      title: safariPackage.title,
      description: safariPackage.description,
      url,
      images: [{ url: coverImage(safariPackage.image), alt: safariPackage.imageAlt }],
    },
  };
}

export default async function SafariDetailPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const safariPackage = await loadPackage(slug);
  if (!safariPackage) notFound();
  const related = await loadRelatedPackages(slug);

  const priceDisplay = safariPackage.price?.trim() || "Price on request";
  const destinationQuery = encodeURIComponent(safariPackage.destinations.join(", "));
  const enquiryHref = `#enquiry`;
  const prefilledEnquiryHref = `/plan-safari?package=${encodeURIComponent(safariPackage.title)}&destination=${destinationQuery}#enquiry`;

  const trip = {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: safariPackage.title,
    description: safariPackage.description,
    touristType: safariPackage.groupStyle,
    itinerary: {
      "@type": "ItemList",
      itemListElement: safariPackage.itinerary.map((day) => ({
        "@type": "ListItem",
        position: day.day,
        name: day.title,
      })),
    },
  };

  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: safariPackage.faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  return (
    <article className={`${catalogFontClass()} bg-white pb-24 lg:pb-16`}>
      <JsonLd data={trip} />
      <JsonLd data={faq} />
      <TrackView event="safari_view" payload={{ slug }} />

      <CatalogHero
        title={safariPackage.title}
        text={safariPackage.description}
        image={coverImage(safariPackage.image)}
        alt={safariPackage.imageAlt}
      />

      <Container className="py-10">
        <div className="mb-8 flex flex-wrap items-center gap-3">
          <a
            href={enquiryHref}
            aria-label={`Request quotation for ${safariPackage.title}`}
            className="inline-flex min-h-12 items-center rounded-full bg-forest px-6 font-bold text-white"
          >
            Request quotation for this safari
          </a>
          <a
            href="#itinerary"
            className="inline-flex min-h-12 items-center rounded-full border border-charcoal/15 px-6 font-bold"
          >
            Explore day-by-day itinerary
          </a>
        </div>
        
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_350px]">
          <div className="min-w-0 space-y-14">
            {/* Key trip facts */}
            <section aria-label="Safari overview">
            <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Safaris", href: "/safaris" },
            { label: safariPackage.title },
          ]}
        />
              <dl className="mt-6 flex flex-wrap gap-3.5">
  {[
    ["Duration", `${safariPackage.duration} ${Number(safariPackage.duration) === 1 ? "day" : "days"}`],
    ["Destinations", safariPackage.destinations.join(" · ")],
    ["Travel style", `${safariPackage.safariType} · ${safariPackage.groupStyle}`],
    ["Accommodation", safariPackage.accommodation],
    ["Guide price", priceDisplay],
  ].map(([label, value]) => (
    <div
      key={label}
      className="min-w-[160px] flex-1 rounded-xl border border-sand bg-white p-4 shadow-xs"
    >
      <dt className="text-sm font-bold text-forest">{label}</dt>
      <dd className="mt-1.5 text-sm font-medium text-forest">{value}</dd>
    </div>
  ))}
</dl>
              {(safariPackage.accommodationNote || safariPackage.priceNote) && (
                <p className="mt-3 text-xs leading-relaxed text-charcoal/70">
                  {safariPackage.accommodationNote} {safariPackage.priceNote}
                </p>
              )}
            </section>

            {/* Gallery */}
            {safariPackage.gallery.length > 0 && (
              <section aria-label="Safari gallery">
                <SectionHeading
                  title="Scenes from the route"
                  description="Landscapes, camps and wildlife moments typical of this itinerary."
                />
                <div className="mt-5">
                  <DestinationGallery images={safariPackage.gallery} />
                </div>
              </section>
            )}

            {/* Highlights */}
            <section className="rounded-2xl border border-sand bg-white p-6 sm:p-8">
              <SectionHeading
                title="Highlights"
              />
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {safariPackage.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 rounded-xl bg-cream/70 p-3.5 text-sm leading-relaxed text-charcoal/85"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#7a6030]"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Itinerary */}
            <section id="itinerary" className="scroll-mt-24">
              <SectionHeading
                title="Daily itinerary"
                description="Paced for unhurried game drives, transfers and lodge transitions."
              />
              <div className="mt-6 rounded-2xl border border-sand bg-white p-5 sm:p-7">
                <ItineraryTimeline days={safariPackage.itinerary} />
              </div>
            </section>

            {/* Pricing & Inclusions */}
            <section
              aria-label="Pricing and inclusions"
              className="rounded-2xl border border-sand bg-white p-6 sm:p-8"
            >
              <div className="flex flex-col justify-between gap-4 border-b border-sand pb-6 sm:flex-row sm:items-end">
                <div>
                  <h2 className="text-3xl font-extrabold tracking-tight text-forest sm:text-4xl">
                    Pricing &amp; inclusions
                  </h2>
                </div>
                <div className="rounded-xl border border-sand bg-cream px-4 py-3 text-left sm:text-right">
                  <p className="text-sm font-bold text-forest">Indicative rate</p>
                  <p className="text-2xl font-extrabold tracking-tight text-forest">{priceDisplay}</p>
                </div>
              </div>

              <div className="mt-6 grid gap-6 md:grid-cols-2">
                <div className="rounded-xl border border-sand/80 bg-cream/60 p-5">
                  <h3 className="text-2xl font-extrabold tracking-tight text-forest">Included</h3>
                  <ul className="mt-3.5 space-y-2.5 text-sm leading-relaxed text-charcoal/85">
                    {safariPackage.included.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-0.5 font-semibold text-forest"
                        >
                          ✓
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-sand/80 bg-white p-5">
                  <h3 className="text-2xl font-extrabold tracking-tight text-forest">Not included</h3>
                  <ul className="mt-3.5 space-y-2.5 text-sm leading-relaxed text-charcoal/75">
                    {safariPackage.excluded.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-0.5 font-semibold text-[#7a6030]"
                        >
                          —
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {safariPackage.priceNote ? (
                <p className="mt-5 text-xs leading-relaxed text-charcoal/70">
                  {safariPackage.priceNote}
                </p>
              ) : null}
            </section>

            {/* Wildlife & Transport */}
            <section className="grid gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-sand bg-white p-6">
                <h2 className="text-2xl font-extrabold tracking-tight text-forest">Wildlife</h2>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {safariPackage.wildlife.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-sand bg-cream px-3.5 py-1 text-xs font-medium text-forest"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-sand bg-white p-6">
                <h2 className="text-2xl font-extrabold tracking-tight text-forest">Transport</h2>
                <p className="mt-3 text-sm leading-relaxed text-charcoal/75">
                  {safariPackage.transport}
                </p>
              </div>
            </section>

            {/* Route map */}
            <section>
              <SectionHeading
                title="Route map"
                description="Pins show the destinations named in this outline."
              />
              <div className="mt-4 overflow-hidden rounded-2xl border border-sand bg-white p-2">
                <RouteMap points={safariPackage.mapPoints} />
              </div>
            </section>

            {/* FAQs */}
            <section>
              <SectionHeading
                title="Questions about this safari"
              />
              <div className="mt-4">
                <FAQAccordion items={safariPackage.faqs} />
              </div>
            </section>

            {/* Related packages */}
            {related.length > 0 ? (
              <section className="border-t border-sand pt-10">
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <SectionHeading
                    title="Related safaris"
                    description="Alternative routes and durations across similar parks."
                  />
                  <Link
                    href={prefilledEnquiryHref}
                    className="text-sm font-medium text-forest underline-offset-4 hover:underline"
                  >
                    Compare in planner →
                  </Link>
                </div>
                <div className="mt-6 grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-3 lg:grid-cols-4">
                  {related.map((item) => (
                    <SafariPackageCard key={item.id} safariPackage={item} />
                  ))}
                </div>
              </section>
            ) : null}
          </div>

          {/* Sticky Enquiry Panel */}
          <aside className="lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:self-start lg:overflow-y-auto">
            <BookingEnquiryPanel
              packageTitle={safariPackage.title}
              destination={safariPackage.destinations.join(", ")}
              enquiryType="Safari"
            />
          </aside>
        </div>
      </Container>

      <MobileStickyCTA
        href="#enquiry"
        label={`Enquire · ${safariPackage.title}`}
      />
    </article>
  );
}