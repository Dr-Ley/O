import { Bricolage_Grotesque } from "next/font/google";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { StayAmenityList } from "@/components/accommodation/StayAmenityList";
import { StayDock, StayHero } from "@/components/accommodation/StayExperience";
import { StayReviews } from "@/components/accommodation/StayReviews";
import { TrackView } from "@/components/analytics/TrackView";
import { BookingEnquiryPanel } from "@/components/booking/BookingEnquiryPanel";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { Container } from "@/components/shared/Container";
import { destinationHref, getDestination } from "@/data/destinations";
import { mapsSearchUrl } from "@/data/partners";
import { loadDestination } from "@/lib/destinations/catalog";
import { pageMeta } from "@/lib/metadata";
import { publicRatesFor, stayFromPriceLabel } from "@/lib/rates/publish";
import { loadStay, loadStayCatalog } from "@/lib/stays/catalog";

const display = Bricolage_Grotesque({ subsets: ["latin"], display: "swap" });
const SITE = "https://www.africanhomeadventure.com";

type Params = { slug: string };

export async function generateStaticParams() {
  return (await loadStayCatalog()).map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const stay = await loadStay(slug);
  if (!stay) return { title: "Accommodation" };
  const destination = getDestination(stay.destinationId);
  return pageMeta({
    title: `${stay.name} | ${destination?.name ?? stay.location} accommodation`,
    description: `${stay.summary} ${stay.name} is a ${stay.category.toLowerCase()} in ${stay.location}, ${destination?.country ?? "East Africa"}. Enquire with African Home Adventure Safaris for current rates.`,
    path: `/accommodations/${slug}`,
    image: stay.image,
    keywords: [stay.name, stay.location, stay.category, destination?.country ?? "Kenya", "safari lodge", "African Home Adventure Safaris"],
  });
}

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-36 border-t border-charcoal/10 py-8">
      <h2 className="mb-4 text-2xl font-bold tracking-tight md:text-3xl">{title}</h2>
      {children}
    </section>
  );
}

function Fold({ title, items }: { title: string; items: string[] }) {
  if (items.length === 0) return null;
  return (
    <details className="group border-b border-charcoal/10">
      <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between font-bold">
        {title}
        <span aria-hidden className="text-2xl transition-transform group-open:rotate-45">+</span>
      </summary>
      <ul className="list-disc space-y-2 pb-5 pl-5 text-sm leading-relaxed text-charcoal/80">
        {items.map((item) => <li key={item}>{item}</li>)}
      </ul>
    </details>
  );
}

export default async function AccommodationDetailPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const stay = await loadStay(slug);
  if (!stay) notFound();

  const destination = (await loadDestination(stay.destinationId)) ?? getDestination(stay.destinationId);
  const price = stayFromPriceLabel(stay, "international");
  const mapHref = mapsSearchUrl(stay);
  const photos = stay.gallery.length ? stay.gallery : [{ src: stay.image, alt: stay.imageAlt }];
  const rateGroups = [
    { title: "Current public rates", note: "", rates: publicRatesFor(stay.id, "international") },
    { title: "East African resident rates", note: "These figures are resident rates. They are not international prices.", rates: publicRatesFor(stay.id, "resident") },
  ].filter((group) => group.rates.length > 0);

  const links = [
    ["about", "Overview"],
    ...(rateGroups.length ? [["rates", "Rates"]] : []),
    ["rooms", "Rooms"],
    ["facilities", "Facilities"],
    ["know", "Good to know"],
    ["reviews", "Reviews"],
  ];

  const tripadvisor = stay.reviews.find((review) => review.source === "Tripadvisor");
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": ["Hotel", "LodgingBusiness"],
    name: stay.name,
    description: `${stay.summary} ${stay.description}`,
    image: photos.map((photo) => new URL(photo.src, SITE).toString()),
    url: `${SITE}/accommodations/${slug}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: stay.location,
      addressCountry: destination?.country === "Tanzania" ? "TZ" : "KE",
    },
    geo: destination
      ? { "@type": "GeoCoordinates", latitude: destination.coordinates.lat, longitude: destination.coordinates.lng }
      : undefined,
    amenityFeature: stay.facilities.map((facility) => ({ "@type": "LocationFeatureSpecification", name: facility, value: true })),
    ...(tripadvisor
      ? {
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: tripadvisor.score,
            bestRating: tripadvisor.scale,
            reviewCount: tripadvisor.reviewCount ?? 1,
          },
        }
      : {}),
  };

  return (
    <div className={`${display.className} bg-white pb-28 lg:pb-16`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <TrackView event="accommodation_view" payload={{ slug: stay.slug, destination: stay.destinationId }} />

      <div className="md:mx-auto md:max-w-7xl md:px-6">
        <div className="hidden py-5 md:block">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Accommodations", href: "/accommodations" }, { label: stay.name }]} />
        </div>
        <StayHero photos={photos} name={stay.name} />
      </div>

      <Container className="relative -mt-6 rounded-t-3xl bg-white pt-6 md:mt-0 md:pt-8">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_360px]">
          <article className="min-w-0">
            <p className="inline-block rounded-full bg-gold/15 px-3 py-1 text-sm font-bold">{stay.category}</p>
            <h1 className="mt-3 text-4xl font-extrabold leading-[1.05] tracking-tight md:text-6xl">{stay.name}</h1>
            <p className="mt-3 text-olive">
              <a href={mapHref} target="_blank" rel="noreferrer" className="underline underline-offset-4">{stay.location}</a>
            </p>
            {/* <p className="mt-1 text-sm text-charcoal/60">Service area: {stay.serviceArea}</p> */}
            {/* <a href={googleSearchUrl(stay.name)} target="_blank" rel="noreferrer" className="mt-2 inline-block py-1 text-sm font-bold text-forest underline underline-offset-4">
              Search this property on Google
            </a> */}

            <nav aria-label="On this page" className="sticky top-20 z-20 -mx-4 mt-4 flex gap-2 overflow-x-auto bg-white px-4 py-3 [scrollbar-width:none] md:mx-0 md:px-0">
              {links.map(([id, label]) => (
                <a key={id} href={`#${id}`} className="shrink-0 rounded-full border border-charcoal/15 px-4 py-2 text-sm font-bold transition-colors hover:bg-forest hover:text-white active:scale-95">
                  {label}
                </a>
              ))}
            </nav>

            <Section id="about" title="Overview">
              <p className="text-lg leading-relaxed text-charcoal/80">{stay.summary}</p>
              <p className="mt-4 leading-relaxed text-charcoal/70">{stay.description}</p>
              <h3 className="mt-6 font-bold">Meal plans</h3>
              <ul className="mt-2 flex flex-wrap gap-2">
                {(stay.mealPlans.length ? stay.mealPlans : ["Named on the quotation"]).map((plan) => (
                  <li key={plan} className="rounded-full bg-charcoal/5 px-4 py-2 text-sm">{plan}</li>
                ))}
              </ul>
            </Section>

            {rateGroups.length > 0 ? (
              <div id="rates" className="scroll-mt-36">
                {rateGroups.map((group, index) => (
                  <Section key={group.title} id={`rates-${index}`} title={group.title}>
                    {group.note ? <p className="mb-4 text-sm text-charcoal/70">{group.note}</p> : null}
                    <ul className="-mx-4 flex snap-x scroll-px-4 gap-3 overflow-x-auto px-4 pb-2 md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0">
                      {group.rates.map((rate) => (
                        <li key={rate.id} className="w-64 shrink-0 snap-start rounded-2xl border border-charcoal/15 p-5 md:w-auto">
                          <p className="text-3xl font-extrabold">
                            {rate.currency === "KES" ? `KSh ${rate.amount.toLocaleString("en-KE")}` : `US$${rate.amount.toLocaleString("en-US")}`}
                          </p>
                          <p className="mt-2 font-bold">{rate.occupancy}</p>
                          <p className="text-sm">{rate.mealPlan}</p>
                          <p className="mt-3 text-xs text-charcoal/60">Valid {rate.validFrom} to {rate.validUntil}</p>
                        </li>
                      ))}
                    </ul>
                  </Section>
                ))}
              </div>
            ) : null}

            <Section id="rooms" title="Rooms">
              <StayAmenityList items={stay.rooms} />
            </Section>
            <Section id="facilities" title="Facilities">
              <StayAmenityList items={stay.facilities} />
              <p className="mt-3 text-sm text-charcoal/70">{stay.seasons}</p>
            </Section>
            <Section id="know" title="Good to know">
              <Fold title="Policies" items={stay.policies} />
              <Fold title="Important information" items={stay.importantInformation} />
              <Fold title="Accessibility" items={stay.accessibility} />
            </Section>
            <Section id="reviews" title="Reviews and stars">
              <StayReviews reviews={stay.reviews} />
            </Section>

            {destination ? (
              <Link href={destinationHref(destination)} className="flex min-h-14 items-center justify-center rounded-full border-2 border-forest font-bold text-forest hover:bg-forest hover:text-white">
                Back to {destination.name}
              </Link>
            ) : null}
          </article>

          <aside className="lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:self-start lg:overflow-y-auto">
            <p className="mb-3 hidden rounded-2xl bg-forest p-5 text-xl font-bold text-white lg:block">{price}</p>
            <BookingEnquiryPanel packageTitle={stay.name} propertyName={stay.name} destination={destination?.name} enquiryType="Stay" />
          </aside>
        </div>
      </Container>

      <StayDock price={price} mapHref={mapHref} />
    </div>
  );
}