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
import { notFound } from "next/navigation";
import { loadDestination } from "@/lib/destinations/catalog";
import { loadStaysForDestination } from "@/lib/stays/catalog";
import { loadSafariCatalog } from "@/lib/safari/catalog";
import { maraFaqs } from "@/data/site-content";
import { pageMeta } from "@/lib/metadata";
import { SITE } from "@/lib/constants";

export const metadata = pageMeta({
  title: "Maasai Mara Safaris",
  description:
    "Private Maasai Mara safaris with a 4x4 and driver-guide, migration timing, camps and indicative itineraries from African Home Adventure Safaris.",
  path: "/maasai-mara",
  image: "/images/destinations/maasai-mara.jpg",
});

export default async function MaasaiMaraPage() {
  const mara = await loadDestination("maasai-mara");
  if (!mara) notFound();
  const related = (await loadSafariCatalog()).filter((item) => item.destinations.includes("Maasai Mara")).slice(0, 3);
  const stays = await loadStaysForDestination("maasai-mara");
  const faqJson = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: maraFaqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  return (
    <>
      <JsonLd data={faqJson} />
      <TrackView event="destination_view" payload={{ destination: "maasai-mara" }} />
      <PageHero
        title="The Mara, at your pace."
        text="Big cats, the Mara River and a private vehicle that stays with you. Migration months are extraordinary. The rest of the year is best for privacy."
        image="/images/safari/safari.png"
        alt="Elephants silhouetted on the Maasai Mara at sunset"
      />
      <Container className="py-10 pb-28 lg:pb-16">
        <EnquiryPageGrid
          sidebar={<BookingEnquiryPanel packageTitle="Maasai Mara safari" destination="Maasai Mara" enquiryType="Destination" />}
        >
        <div className="space-y-16">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Destinations", href: "/destinations" }, { label: "Maasai Mara" }]} />
        <section className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <SectionHeading title="A reserve that rewards time." description={mara?.description} />
            <p className="mt-4 leading-relaxed text-charcoal/75">
              Most of our Kenya journeys start or finish here. Two full days is the minimum that feels fair. Longer stays belong on conservancies beside the reserve when you want fewer vehicles at a sighting.
            </p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {mara?.highlights.map((item) => (
              <li key={item} className="rounded-xl border border-sand bg-white p-4">{item}</li>
            ))}
          </ul>
        </section>

        <section>
          <SectionHeading title="Wildlife highlights" description="Notable species travelers seek to observe during their adventure." />
          <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {[
              ["/images/wildlife/cheetah-in-mara.png", "Cheetah", "Built for the open savanna, frequently spotted atop termite mounds surveying the grass for gazelles."],
              ["/images/wildlife/lepard.png", "Leopard", "Solitary and elusive, typically seen on the high branches of fever trees along the Mara and Talek rivers."],
              ["/images/wildlife/hippos.png", "Hippos", "Large pods crowded into muddy river bends by day, emerging onto the banks after dusk to graze."],
            ].map(([src, title, text]) => (
              <article key={title} className="overflow-hidden rounded-xl bg-white">
                <div className="relative aspect-[4/3]">
                  <Image src={src} alt={title} fill className="object-cover" sizes="33vw" />
                </div>
                <div className="p-4">
                  <h3 className="text-xl font-extrabold tracking-tight">{title}</h3>
                  <p className="mt-2 text-sm text-charcoal/70">{text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="grid items-center gap-8 lg:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
            <Image src="/images/wildlife/migration.png" alt="Wildebeest herd" fill className="object-cover" sizes="50vw" />
          </div>
          <div>
            <SectionHeading title="Patience rewards the safari." description="From July through October, millions of wildebeest and zebra transform the Mara into a stage of constant motion, drawing predators like lions, leopards, and crocodiles close to the action. Watching a river crossing takes quiet observation along the Mara River, where massive herds gather at the banks before plunging into crocodile-rich waters in pursuit of fresh pasture." />
          </div>
        </section>

        <section>
          <SectionHeading title="Best time to visit" description={mara?.bestTravelPeriod} />
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {[
              ["July – October", "Migration season. Busier vehicles near the river. Book camps earlier."],
              ["December – March", "Quieter reserve, good predator viewing, greener after the short rains."],
              ["April – May", "Long rains. Some camps close and tracks get heavy. We say so before you travel."],
            ].map(([title, text]) => (
              <article key={title} className="rounded-xl bg-white p-5">
                <h3 className="text-xl font-extrabold tracking-tight">{title}</h3>
                <p className="mt-2 text-sm text-charcoal/70">{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section>
          <SectionHeading title="Selected accommodation partners" description="These are partner properties we can request for you. Prices vary according to the season and the category of the stay. Mara Reserve stays and conservancy stays are quoted separately." />
          <div className="mt-6 grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-3">
            {stays.map((stay) => (
              <PartnerStayCard key={stay.id} stay={stay} />
            ))}
          </div>
          <p className="mt-4">
            <Link href="/accommodations?destination=maasai-mara" className="text-sm font-medium text-forest">
              View Maasai Mara stays →
            </Link>
          </p>
        </section>

        <section className="grid gap-8 lg:grid-cols-2">
          <SectionHeading title="Getting there" description="Most road safaris leave Nairobi in the morning and reach the Mara around lunchtime. Scheduled flights use Mara airstrips, then a vehicle continues the game drives." />
          <SectionHeading title="Quotation guidance" description="Park or conservancy fees, stay category and transport change the price. We quote your dates rather than publishing a single daily figure. Balloon flights are optional extras and are not included unless the quotation says so." />
        </section>

        <section className="grid gap-8 lg:grid-cols-2">
          <div>
            <SectionHeading title="How long to stay" description="Three days is a first look. Five gives you two full game days. A week lets the Mara share the trip with Amboseli or the coast." />
          </div>
          <div>
            <SectionHeading title="Tailored Private Expeditions" description="Travel on your schedule in a private vehicle, with complete flexibility for bush picnics and extended sightings." />
          </div>
        </section>

        <section className="grid items-center gap-8 rounded-2xl bg-forest p-6 text-cream md:p-10 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">Custom 4x4 Safari Vehicles & Driver Guides.</h2>
            <p className="mt-4 leading-relaxed text-cream/80">
            Navigate the Mara in a high-clearance 4x4 with a pop-up roof for standing visibility, led by a driver-guide skilled in tracking, radio updates, and lighting angles. Every seating layout, child seat, and roof configuration is confirmed in advance on your quotation.
            </p>
            <Link href="/vehicle-hire" className="btn mt-6 rounded-full border-0 bg-white text-forest">See vehicle arrangements</Link>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
            <Image src="/images/vehicles/destination_maasai_mara2.png" alt="Four-wheel-drive on an open road" fill className="object-cover" sizes="50vw" />
          </div>
        </section>

        <section>
          <SectionHeading title="Related itineraries" />
          <div className="mt-6 grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-3">
            {related.map((item) => (
              <SafariPackageCard key={item.id} safariPackage={item} />
            ))}
          </div>
        </section>

        <section>
          <SectionHeading title="Questions we hear first" />
          <div className="mt-6">
            <FAQAccordion items={maraFaqs} />
          </div>
        </section>

        <SectionHeading title="Plan the Mara around your dates" description={`Let us know your preferred travel month and who will be joining your trip. You can submit your details using the panel on this page or email us directly at  ${SITE.email}. Our team will review your preferences and help tailor your itinerary.`} />
        </div>
        </EnquiryPageGrid>
      </Container>
      <MobileStickyCTA href="#enquiry" label="Enquire about the Mara" />
    </>
  );
}
