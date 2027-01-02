import Image from "next/image";
import Link from "next/link";
import { PartnerStayCard } from "@/components/accommodation/PartnerStayCard";
import { TrackView } from "@/components/analytics/TrackView";
import { BookingEnquiryPanel } from "@/components/booking/BookingEnquiryPanel";
import { EnquiryPageGrid } from "@/components/booking/EnquiryPageGrid";
import { MobileStickyCTA } from "@/components/layout/MobileStickyCTA";
import { SafariPackageCard } from "@/components/safari/SafariPackageCard";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { Container } from "@/components/shared/Container";
import { FAQAccordion } from "@/components/shared/FAQAccordion";
import { JsonLd } from "@/components/shared/JsonLd";
import { PageHero } from "@/components/shared/PageHero";
import { SectionHeading } from "@/components/shared/SectionHeading";
import type { DestinationGuide } from "@/data/destination-guides";
import type { Destination, PartnerStay, SafariPackage } from "@/types";
import { SITE } from "@/lib/constants";

export function DestinationPageTemplate({
  destination,
  guide,
  packages,
  stays,
}: {
  destination: Destination;
  guide: DestinationGuide;
  packages: SafariPackage[];
  stays: PartnerStay[];
}) {
  const related = packages.slice(0, 3);
  const faqJson = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: guide.faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
  const placeJson = {
    "@context": "https://schema.org",
    "@type": "TouristDestination",
    name: destination.name,
    description: destination.description,
    touristType: "Safari travellers",
  };

  return (
    <div className="bg-white">
      <JsonLd data={faqJson} />
      <JsonLd data={placeJson} />
      <TrackView event="destination_view" payload={{ destination: destination.slug }} />
      <PageHero title={guide.title} text={guide.heroText} image={destination.image} alt={destination.imageAlt} />
      <Container className="py-10 pb-28 lg:pb-16">
        <EnquiryPageGrid
          sidebar={
            <BookingEnquiryPanel
              packageTitle={`${destination.name} safari`}
              destination={destination.name}
              enquiryType="Destination"
            />
          }
        >
          <div className="space-y-16">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "Destinations", href: "/destinations" },
                { label: destination.name },
              ]}
            />
            <section className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
              <div>
                <SectionHeading title={destination.name} description={destination.description} />
                <p className="mt-4 leading-relaxed text-charcoal/75">{guide.overview}</p>
              </div>
              <ul className="grid gap-3 sm:grid-cols-2">
                {destination.highlights.map((item) => (
                  <li key={item} className="rounded-xl border border-sand bg-white p-4">
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <SectionHeading title="Wildlife and experiences" description="What travellers usually come to see, without promising a particular sighting." />
              <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {guide.wildlifeCards.map((card) => (
                  <article key={card.title} className="overflow-hidden rounded-xl bg-white">
                    <div className="relative aspect-[4/3]">
                      <Image src={card.image} alt={card.title} fill className="object-cover" sizes="33vw" />
                    </div>
                    <div className="p-4">
                      <h3 className="text-xl font-extrabold tracking-tight">{card.title}</h3>
                      <p className="mt-2 text-sm text-charcoal/70">{card.text}</p>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section>
              <SectionHeading title="Best time to visit" description={destination.bestTravelPeriod} />
              <div className="mt-6 grid gap-4 md:grid-cols-3">
                {guide.seasons.map((season) => (
                  <article key={season.title} className="rounded-xl bg-white p-5">
                    <h3 className="text-xl font-extrabold tracking-tight">{season.title}</h3>
                    <p className="mt-2 text-sm text-charcoal/70">{season.text}</p>
                  </article>
                ))}
              </div>
            </section>

            <section className="grid gap-8 lg:grid-cols-2">
              <SectionHeading title="Getting there" description={guide.gettingThere} />
              <SectionHeading title="Standalone or circuit" description={guide.circuitNote} />
            </section>

            <section>
              <SectionHeading
                title="Selected accommodation partners"
                description="These are partner properties we can request for you. Prices vary according to the season and the category of the stay."
              />
              {stays.length > 0 ? (
                <div className="mt-6 grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-3">
                  {stays.map((stay) => (
                    <PartnerStayCard key={stay.id} stay={stay} />
                  ))}
                </div>
              ) : (
                <p className="mt-6 rounded-xl border border-sand bg-white p-5">Partner stays for this place are named on the quotation.</p>
              )}
              <p className="mt-4">
                <Link href={`/accommodations?destination=${destination.slug}`} className="text-sm font-medium text-forest">
                  View stays for {destination.name} →
                </Link>
              </p>
            </section>

            <section>
              <SectionHeading title="Related itineraries" description="Packages that actually visit this destination." />
              {related.length > 0 ? (
                <div className="mt-6 grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-3">
                  {related.map((item) => (
                    <SafariPackageCard key={item.id} safariPackage={item} />
                  ))}
                </div>
              ) : (
                <p className="mt-6 rounded-xl border border-sand bg-white p-5">Ask us to build this destination into a private itinerary.</p>
              )}
            </section>

            <section>
              <SectionHeading title="Costs and what's included" description={guide.costNote} />
            </section>

            <section>
              <SectionHeading title="Questions we hear first" />
              <div className="mt-6">
                <FAQAccordion items={guide.faqs} />
              </div>
            </section>

            <SectionHeading
              title={`Plan ${destination.name} around your dates`}
              description={`Tell us when you want to travel, who is coming, and the stay style you prefer. You can also email ${SITE.email}.`}
            />
          </div>
        </EnquiryPageGrid>
      </Container>
      <MobileStickyCTA href="#enquiry" label={`Enquire about ${destination.name}`} />
    </div>
  );
}
